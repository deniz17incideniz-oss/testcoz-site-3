import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["turn", "Konuşma sırası panosunda 1", "Ali", "Ece’den hemen sonra Ali gelir"]],
    [2, ["duties", "Sergi hazırlığı panosu: Can kartları yazar, Selin resimleri asar, Bora masayı düzenler", "Bora’nın", "masayı düzenlemek"]],
    [4, ["library", "Ödünç panosunda ‘Kitap alırken adını görevliye bildir", "Kitabı cuma günü geri getirmeli.", "sıradaki öğrenci de aynı kitaptan yararlanabilir"]],
  ]),
  orta: new Map([
    [0, ["suggest", "Okul panosunda öneri kutusu süreci oklarla gösteriliyor: 1", "Bahçedeki bank kırık; onarılmasını öneriyorum.", "gözlenen sorun ve çözüm önerisi"]],
    [3, ["accessible", "A girişinde yalnız basamak var", "B girişindeki kutuları uygun bir depoya almak", "mevcut geçişi açar"]],
    [6, ["vote", "Sınıfın oyun günü oylaması: mendil kapmaca 10 oy, seksek 8 oy, ip atlama 6 oy", "Mendil kapmaca seçildi; diğer iki oyun da oy aldı.", "herkes aynı oyunu istedi"]],
  ]),
  zor: new Map([
    [3, ["fair", "İki grup etkinlik planı: A’da konuşmak isteyenler sözlü anlatır; yazılı öneri alınmaz", "B; yazılı ve sözlü görüşler birlikte değerlendirilir.", "iki gruptan da görüş alınır"]],
    [7, ["follow", "Bahçe kulübü izleme panosu: 1", "İkinci hafta birikinti görülen gün sayısı azaldı.", "Yağış bilgisi verilmediği için"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`civic ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-etkin-vatandaslik-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-civic-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-civic-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable civic worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=etkin-vatandaslik&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-civic-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /Şu an/);
  await expect(diagrams.last()).toHaveAttribute('alt', /iade günü cuma/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
