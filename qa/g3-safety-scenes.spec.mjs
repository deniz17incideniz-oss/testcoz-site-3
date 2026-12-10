import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [2, ["glass", "Sınıfın yerinde kırık bir bardak var", "Öğretmene kırıkların yerini söylemek", "kırıkların nerede olduğunu"]],
    [6, ["walk", "Okul kapısından kaldırıma iki yol çizilmiş", "A yolu; araç girişinden geçmez.", "araçlarla aynı geçidi kullanmadan"]],
    [8, ["swing", "Salıncağın ileri geri hareket ettiği bölge bir çerçeveyle belirtilmiş", "B; hareket bölgesinin dışında.", "hareket alanındadır"]],
  ]),
  orta: new Map([
    [0, ["helmet", "Bisiklet hazırlığında A’da kask başta ama çene kayışı açık; B’de kask başta ve kayış kapalı", "Kaskın kayışını kapatmayı", "eksik olan, altındaki açık kayışın kapatılması"]],
    [3, ["corridor", "Koridor krokisinde sınıf ile kütüphane arasında ıslak zemin uyarısı var", "B yolunu yürüyerek kullanıp arkadaşlarına uyarı levhasını göstermeli.", "B yolu kurudur"]],
    [6, ["exit", "Sınıf koridorunda iki kapı var", "Kutular, çıkış olarak işaretlenen kapının önünde.", "Çıkış yolunun açık olması gerekir"]],
  ]),
  zor: new Map([
    [0, ["crossing", "Okul yolunda iki nokta gösteriliyor", "B’yi seçip görevlinin yönlendirmesini ve araçların durmasını beklemeli.", "Geçidin olması tek başına yeterli değildir"]],
    [8, ["meeting", "Park krokisinde çeşme, büyük ağaç, danışma kulübesi ve iki giriş var", "Danışma kulübesine gidip görevliye buluşma planını söylemeli.", "Aile buluşma yerini önceden belirlemiş"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`safety-scene ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-sagligim-ve-guvenligim-${level}-test-1`);
    await page.route('https://**/*', r => r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const row = rows.get(i);
      if (row) {
        const [image, alt, key] = row;
        const pic = page.locator('#questionArea img.question-image');
        expect(q.choices[q.correctAnswer]).toBe(key);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', `images/tests/g3-safety-scene-${image}.svg`);
        expect(q.imageAlt).toContain(alt);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png`});
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(rows.size);
    for (const [i,[image,,key,evidence]] of [...rows.values()].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
      await expect(feedback.nth(i)).toContainText(evidence,{ignoreCase:true});
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g3-safety-scene-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable safety-scene worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=sagligim-ve-guvenligim&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g3-safety-scene-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /kırık bir bardak/);
  await expect(diagrams.last()).toHaveAttribute('alt', /hareket ettiği bölge/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
