import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const examples = {
  kolay: new Map([
    [0, ['closed-triangle', /B’de uçları birleşen üç düz çizgi/, 'B', 'arada boşluk kalmaz']],
    [2, ['wide-window-outline', /yatayda uzun, dikeyde kısa/, 'Dikdörtgen', 'yatay kenar']],
    [8, ['count-corners-card', /C’de dört köşeli uzun şekil/, 'C', 'C’nin çevresinde dört köşe']],
  ]),
  orta: new Map([
    [0, ['match-shape-not-color', /C’de daha büyük mavi üçgen/, 'C', 'rengi ve büyüklüğü değişse de']],
    [6, ['compare-shape-counts', /üç kare, iki üçgen ve bir çember/, 'Üçgen', 'üç kareden az ve bir çemberden çoktur']],
    [8, ['rotated-square-card', /bir köşesi yukarı bakan kare/, 'B', 'Döndürmek kenar uzunluklarını veya köşeleri değiştirmez']],
  ]),
  zor: new Map([
    [0, ['two-clues-pair', /B’de çember ve kare/, 'B', 'İki koşulu da yalnız B karşılar']],
    [5, ['long-sides-card', /dikeyde uzun bir dikdörtgen/, 'B', 'Kartın yönü değişse de dört köşesi kalır']],
    [6, ['two-tiles-outline', /dikeyde bir kare uzunluğundadır/, 'Kare olmayan bir dikdörtgen', 'Ortadaki çizgi dış sınırda değildir']],
  ]),
  'zor-test-2': new Map([
    [0, ['fill-house-outline-zor-test-2', /çatısı kadar bir üçgen/, 'B', 'A’da çatı, C’de kare gövde eksiktir']],
    [5, ['border-or-fill-zor-test-2', /içi maviyle boyanmış/, 'B', 'içiyle birlikte bu şekle daire denir']],
    [7, ['find-middle-pattern-zor-test-2', /yıldızla işaretli boş yer/, 'Üçgen', 'yıldız kareden sonra ve çemberden önce']],
    [9, ['square-clues-two-zor-test-2', /üst ve alt kenar, yan kenarlardan uzun/, 'Yalnız A', 'bu koşulu yalnız A sağlar']],
  ]),
};

for (const [level, rows] of Object.entries(examples)) {
  test(`${level} shape diagrams are readable and have worked answers on a 320px screen`, async ({page}) => {
    const model = tests.find(t => t.slug === `1-sinif-matematik-geometrik-sekiller-${level === 'zor-test-2' ? level : level+'-test-1'}`);
    await page.route('https://**/*', r=>r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link', {name:'Teste Başla', exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const row = rows.get(i);
      if (row) {
        const [image,alt,key] = row;
        const pic = page.locator('#questionArea img.question-image');
        expect(q.choices[q.correctAnswer]).toBe(key);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', `images/tests/g1-shape-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',alt);
        await expect.poll(() => pic.evaluate(el=>el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(225);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (['rotated-square-card','fill-house-outline-zor-test-2'].includes(image)) {
          const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(audit.violations).toEqual([]);
        }
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png`});
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%q.choices.length : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(rows.size);
    for (const [i,[image,,key,evidence]] of [...rows.values()].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
      await expect(feedback.nth(i)).toContainText(evidence, {ignoreCase:true});
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g1-shape-${image}.svg`);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  });

  test(`${level} worksheet loads the expected shape diagrams`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=1&ders=matematik&konu=geometrik-sekiller&zorluk='+(level==='zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const all = page.locator('#questions img.question-image');
    await expect(all).toHaveCount((level === 'zor-test-2' ? 1 : 4) + rows.size);
    for (const [name,alt] of rows.values()) {
      const pic = all.and(page.locator(`img[src$="/g1-shape-${name}.svg"]`));
      await expect(pic).toHaveAttribute('alt',alt);
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(()=>pic.evaluate(el=>el.complete && el.naturalWidth>0)).toBe(true);
    }
    if (level === 'orta') {
      await expect(all.nth(1)).toHaveAttribute('alt', /iki üçgen, bir kare ve bir çember/);
      await expect(all.nth(2)).toHaveAttribute('alt', /A dört köşeli kare, B üç köşeli üçgen/);
      await expect(all.last()).toHaveAttribute('alt', /iki kolu dikdörtgen/);
    }
  });
}
