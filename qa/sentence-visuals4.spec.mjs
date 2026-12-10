import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [2, ["where", "Krokide okul binasının arkasında voleybol sahası, önünde küçük bir bahçe ve sağında spor salonu var", "Okulun arka bahçesinde", "yapılan işin yerini bildirir"]],
    [3, ["who", "Aynı sahnede Bora, masanın yanındaki ablasına su bardağını uzatıyor", "Bora", "“Kim getirdi?”"]],
    [8, ["fruit", "Çizimde armut, portakaldan daha büyük; portakal, erikten daha büyük gösterilmiş", "Portakal erikten daha büyüktür.", "Portakal çizimde erikten büyük"]],
  ]),
  orta: new Map([
    [2, ["when", "Zaman şeridinde 08", "Ders başlamadan önce", "“Ne zaman?”"]],
    [5, ["bench", "Bahçe krokisinde A sırası okul kapısına yakın, B sırası bahçenin uzak tarafında", "A sırası, okul kapısına B sırasından daha yakındır.", "2, B ile kapı arasında 8 adım"]],
    [6, ["negative", "Bugünkü etkinlik kartında kişi Mina, yer okul bahçesi, etkinlik ip atlama ve sonuç “Yapılmadı” olarak işaretli", "Mina bugün okul bahçesinde ip atlamadı.", "“atladı” yerine “atlamadı”"]],
  ]),
  zor: new Map([
    [1, ["roster", "Gezi listesinde Elif ve Baran “Katıldı”, Deniz ve Mina “Katılmadı” sütununda", "Bazı öğrenciler geziye katıldı, bazıları katılmadı.", "iki grubu açıkça ayırır"]],
    [6, ["referent", "İlk karede Enes bir çizimi Elif’e gösteriyor", "Enes’in çizimini", "neyin asıldığını açıkça bildirir"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`sentence ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-turkce-cumle-bilgisi-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-sentence-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-sentence-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable sentence worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=turkce&konu=cumle-bilgisi&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-sentence-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /voleybol sahası/);
  await expect(diagrams.last()).toHaveAttribute('alt', /armut/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
