import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["parts", "C oku ampule", "C", "Pil enerji sağlar"]],
    [2, ["switch", "iki uç birbirine değiyor", "Yalnız B", "ampulden geçen kesintisiz bir yol"]],
    [4, ["gap", "B ucu ile P arasında", "P ile B", "pilin eksi ucuna dönebilmesi"]],
  ]),
  orta: new Map([
    [0, ["source", "pil yok", "A’da ampule elektrik enerjisi sağlayan pil bulunduğu için.", "Kapalı yol tek başına yetmez"]],
    [3, ["materials", "kuru plastik şeritle yanmamış", "Alüminyum akımı geçirir, kuru plastik geçirmez.", "o şeritten akım geçmiştir"]],
    [6, ["two-switches", "L anahtarı kapalı", "Yalnız K’yi kapatmak", "hem K’den hem L’den geçer"]],
  ]),
  zor: new Map([
    [3, ["diagnose", "Q pili ve B ampulü", "Q pili bu devre için yeterli enerji veremiyor olabilir.", "yalnızca pil değişiyor"]],
    [7, ["fair", "K: Alüminyum, 4 cm, P", "K ve L", "Yalnız malzeme değiştiği için"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`electric circuits ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-basit-elektrik-devreleri-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-circuit-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-circuit-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable circuits worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=basit-elektrik-devreleri&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-circuit-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /C oku ampule/);
  await expect(diagrams.last()).toHaveAttribute('alt', /B ucu ile P arasında/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
