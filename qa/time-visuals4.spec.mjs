import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['read', '8 ile 9 arasında', '08.25', 'beş aralık']],
    [1, ['hour-blocks', '10.00 orta nokta', '120 dakika', '60 + 60 = 120']],
    [3, ['quarter', '12’den saat yönünde 3’e', '15 dakika', '3 × 5 = 15']],
    [5, ['noon-on-day-strip', 'ortada 12.00 öğle', '12 saat', '24 saat, ancak ertesi gün']],
    [6, ['same-weekday-calendar', '5 Mayıs Salı ilk buluşma', '12 Mayıs', '5 + 7 = 12 Mayıs']],
    [8, ['reading-session', '3 ile 4 arasında', '90 dakika', '60 + 30 = 90']],
  ]),
  orta: new Map([
    [0, ['practice-plus-break', 'prova 1 saat 5 dakika, ara 25 dakika', '90 dakika', '65 + 25 = 90']],
    [2, ['museum-clock-start', 'Uzun kol 9’un üzerinde', '11.10', 'Turun kalan 10 dakikasını']],
    [3, ['workshop', '3’ü biraz geçmiş', '1 saat 45 dakika', 'Toplam 105 dakika']],
    [4, ['weekly-club-plan', 'pazartesi, çarşamba ve cuma', '12', '4 × 3 = 12']],
    [7, ['mixed-stopwatches', 'B süreölçeri 125 saniye', 'B, 5 saniye daha kısa.', '130 − 125 = 5']],
    [9, ['schedule', 'baskı 10\\.05–10\\.40', '75 dakika', '40 + 35 = 75']],
  ]),
  zor: new Map([
    [0, ['connection-options', 'B kalkış 09.18, varış 09.43', 'B ile 09.43’te', '09.43, 09.48’den erkendir']],
    [1, ['calendar-month-boundary', 'Hazırlık tamamlandı işareti 28 Mayıs’ta', '2 Haziran', '2 Haziran beşinci gün']],
    [3, ['room-overlap', 'B grubu odayı 10.00–10.35', '15 dakika', '10.00–10.15’tir']],
    [6, ['evening', '8’e daha yakın', '19.45 → 20.30', '15 dakika sonra 20.00']],
    [7, ['two-drifting-clocks', 'A saati her tam günde 2 dakika geri', '15 dakika', '6 + 9 = 15 dakika']],
  ]),
  'zor-test-2': new Map([
    [0, ['last-connections-zor-test-2', 'Y durağı 8 dakika yürüyüş', 'Y, 6 dakika', '6 dakika beklenir']],
    [3, ['station-time-records-zor-test-2', 'L 90 saniye', '35 saniye', 'En büyük 125 ve en küçük 90']],
    [5, ['workshop-active-time-zor-test-2', 'fotoğraf 10.20–10.35', '80 dakika', '35 + 45 = 80']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`time measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-zaman-olcme-${level === "zor-test-2" ? level : level+"-test-1"}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-time-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'museum-clock-start') {
          const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(audit.violations.map(v => v.id)).toEqual([]);
        }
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-time-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable time measurement worksheets show every diagram with its text alternative', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=zaman-olcme&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-time-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-time-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
