import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["past", "Analog saatte uzun kol 3’ü gösteriyor", "It’s quarter past eight.", "saat 08.15’tir"]],
    [2, ["breakfast", "Pencereden güneşin doğduğu görülüyor", "Having breakfast.", "sabah öğününü"]],
    [4, ["bag", "Bir el açık okul çantasının içine bir kitap koyuyor", "I pack my school bag.", "Kitap açık çantaya giriyor"]],
  ]),
  orta: new Map([
    [0, ["timetable", "Ece’nin sabah programı: 07", "She goes to school.", "sonraki satırda"]],
    [3, ["dialogue", "Arda’nın akşam programı: 18", "I do my homework at quarter past seven.", "7:15 p.m."]],
    [6, ["cards", "07.45 ve okul binası", "I have breakfast.", "İkinci kart C’dir"]],
  ]),
  zor: new Map([
    [3, ["compare", "Günlük programda Deniz: kahvaltı 07", "They go to school at eight o’clock.", "iki kişi için de 08.00"]],
    [7, ["change", "Mert’in pazartesi ve salı çizelgesi", "He has dinner at seven o’clock.", "salı sütununa"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`myday ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-ingilizce-my-day-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-myday-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-myday-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable myday worksheet preserves the three original diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=my-day&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const originalDiagramSelectors = [...revisions.kolay.values()]
    .map(([asset]) => '#questions img[src$="g4-myday-' + asset + '.svg"]');
  const diagrams = page.locator(originalDiagramSelectors.join(', '));
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /uzun kol 3’ü/);
  await expect(diagrams.last()).toHaveAttribute('alt', /okul çantasının içine/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
