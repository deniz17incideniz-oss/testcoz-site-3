import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const examples = {
  kolay: new Map([
    [3, ['insert-price-card', /1 TL yazan kart, boş yer/, '5 TL', '1 TL’den büyük ve 10 TL’den küçüktür']],
    [5, ['two-equal-payment-cards', /10 TL.*iki boş kart yeri/i, '5 TL', '5 TL’ye bir 5 TL daha eklenince']],
    [8, ['card-size-not-value', /A kartı daha büyük çizilmiş/, 'B kartı', 'Kartın boyuna değil']],
  ]),
  orta: new Map([
    [0, ['shop-two-picked-items', /Sepette resim kâğıdı ile silgi/, '13 TL', '8 + 5 = 13 TL']],
    [3, ['match-funds-to-tag', /boya 15 TL, defter 14 TL/, 'Boya', 'Boyanın fiyatı 15 TL']],
    [6, ['choose-exact-tray', /iki 1 TL/, 'C', 'yalnız C eşittir']],
  ]),
  zor: new Map([
    [0, ['order-three-price-tags', /kalem 10 TL, silgi 5 TL/, 'Boya, kalem, silgi', '15 en büyük, 5 en küçük']],
    [5, ['swap-three-cards', /10 TL, 5 TL ve 5 TL/, '20 TL kartı', '10 + 10 = 20 TL']],
    [8, ['spot-missed-card', /Ece 11 TL, Deniz 12 TL/, 'Ece', '10 + 1 = 11 TL']],
  ]),
  'zor-test-2': new Map([
    [2, ['one-lira-short-zor-test-2', /Resim kâğıdı 12 TL/, 'B kutusu', 'Yalnız B, 1 TL eksik kalır']],
    [6, ['basket-exact-total-zor-test-2', /5 TL’lik yapıştırıcı ve 6 TL’lik etiket/, 'Evet, tam yeter.', '10 + 1 = 11 TL']],
    [8, ['equal-wallets-zor-test-2', /5 TL, 5 TL ve 1 TL/, 'Ada ve Can', '5 + 5 + 1 = 11 TL']],
    [9, ['price-neighbors-zor-test-2', /kalem 10 TL, ayraç 7 TL/, 'Ayraç ile boya', '7 TL’lik ayraçtan pahalı']],
  ]),
};

for (const [level, rows] of Object.entries(examples)) {
  test(`${level} money diagrams are readable and have worked answers on a 320px screen`, async ({page}) => {
    const model = tests.find(t => t.slug === `1-sinif-matematik-paralarimiz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g1-money-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',alt);
        await expect.poll(() => pic.evaluate(el=>el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(225);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (['shop-two-picked-items','equal-wallets-zor-test-2'].includes(image)) {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g1-money-${image}.svg`);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  });

  test(`${level} worksheet loads the expected money diagrams`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=1&ders=matematik&konu=paralarimiz&zorluk='+(level==='zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const all = page.locator('#questions img.question-image');
    await expect(all).toHaveCount(level === 'zor-test-2' ? rows.size : 4 + rows.size);
    for (const [name,alt] of rows.values()) {
      const pic = all.and(page.locator(`img[src$="/g1-money-${name}.svg"]`));
      await expect(pic).toHaveAttribute('alt',alt);
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(()=>pic.evaluate(el=>el.complete && el.naturalWidth>0)).toBe(true);
    }
    if (level === 'zor') await expect(all.last()).toHaveAttribute('alt', /Soldan sağa 10 TL, 20 TL, 50 TL ve 100 TL/);
    if (level === 'orta') await expect(all.last()).toHaveAttribute('alt',/Soldan sağa 10 TL, 20 TL ve 50 TL/);
  });
}
