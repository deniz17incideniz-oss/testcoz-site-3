import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["ben-ve-okulum","kolay",7,"book-rule","Adını ödünç alma listesine yazmalı.","Panoda kitap seçmek ilk adım"],
  ["ben-ve-okulum","orta",4,"meeting-order","Nisa’nın fikrini dinlemeli.","Ada ve Mert konuşmuş, Nisa henüz bekliyor"],
  ["ailem-ve-toplum","kolay",7,"park-board","Yalnızca çizgili yolda.","Levha çim alanı piknik için, çizgili yolu ise bisiklet için ayırıyor"],
  ["ailem-ve-toplum","orta",4,"task-rotation","Sofra: İpek; kedi: Alp.","Son dolu satır olan salıya bak: Alp sofrayı kurdu, İpek kediyi besledi"],
  ["yasadigim-yer-ve-ulkem","kolay",7,"museum-label","Kumaş dokumak için.","Etikette “Malzeme” nesnenin neyden yapıldığını, “Kullanım” ne işe yaradığını söyler"],
  ["yasadigim-yer-ve-ulkem","orta",4,"visit-program","Dokuma araçları, 11.00.","Önce 10.30’dan önce başlayan 10.00 gösterimini ele"],
  ["doga-ve-cevre","kolay",7,"paper-trays","Tekrar kullan kutusundaki kâğıdın boş yüzüne yazmak.","İlk kutudaki kâğıdın bir yüzü hâlâ boş"],
  ["doga-ve-cevre","orta",4,"quiet-observation","Gözlem noktasından sessizce bakıp gördüklerini not almak.","Levha yuvaya yaklaşmadan sessizce izlemeyi istiyor"],
  ["bilim-teknoloji-ve-sanat","kolay",7,"exhibit-steps","Seçtiği renkleri denemeli.","İlk kutuda taslak tamamlandı"],
  ["bilim-teknoloji-ve-sanat","orta",4,"bridge-model","Bu denemede katlı karton, düz kartondan daha çok küp taşıdı.","İki karton aynı malzemeden ve aynı uzunlukta; küpler de eşit"],
];

test('Grade 3 stems do not carry another grade label', () => {
  const thirdGrade = tests.filter(t => t.classLevel === 3 && t.subject === 'hayat-bilgisi');
  expect(thirdGrade.length).toBeGreaterThan(0);
  for (const t of thirdGrade) {
    for (const q of t.questions) {
      const labels = [...q.question.matchAll(/(?:^|[:“]\s+)([1-4])\. sınıf/gu)].map(m => Number(m[1]));
      expect(labels.every(level => level === t.classLevel), q.id).toBe(true);
    }
  }
});

for (const [topic, level, number, image, key, evidence] of rows) {
  test(`${topic} ${level}: evidence, readable layout and feedback`, async ({ page }) => {
    const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-${topic}-${level}-test-1`);
    const expectedImage = `images/tests/g3-life-evidence-${image}.svg`;
    await page.route('https://**/*', route => route.abort());
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
    for (const [i, q] of model.questions.entries()) {
      const revised = i + 1 === number;
      if (revised) {
        expect(q.choices[q.correctAnswer]).toBe(key);
        expect(q.imageAlt.length).toBeGreaterThan(40);
        expect(q.explanation).toContain(evidence);
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', expectedImage);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png` });
        }
      }
      await page.locator(`[data-choice="${revised ? (q.correctAnswer + 1) % q.choices.length : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(1);
    await expect(feedback.locator('.val-correct')).toHaveText(key);
    await expect(feedback).toContainText(evidence);
    await expect(feedback.locator('img.question-image')).toHaveAttribute('src', expectedImage);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
