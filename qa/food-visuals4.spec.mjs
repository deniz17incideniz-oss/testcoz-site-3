import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["plate", "üç dilim ekmek", "A, çünkü üç farklı yiyecek var.", "Parça sayısı ile yiyecek çeşidi"]],
    [1, ["recipe-trail", "elma, yoğurt ve yulaf", "Yoğurt", "tarifteki üç malzemeyi oku"]],
    [2, ["water", "95, B’de 4", "A örneği", "su miktarı sıfır değildir"]],
    [4, ["date", "Son tüketim tarihi: 12 Mayıs", "12 Mayıs", "satırın başlığını"]],
    [5, ["package-content", "L’nin listesi yulaf ve elma", "K", "M’de üzüm var ama yulaf yok"]],
    [7, ["compare-protein-bars", "L 5 g protein, M 5 g protein", "L ve M", "5 g işaretine ulaşıyor"]],
  ]),
  orta: new Map([
    [0, ["protein", "örnek A 8 g", "A: 8 g protein", "8 > 5 > 3"]],
    [1, ["paired-contents", "L: 4 g protein, 9 g karbonhidrat", "Protein: 4 g ve 4 g; karbonhidrat: 6 g ve 9 g", "Protein satırında her iki örnek"]],
    [3, ["menu", "M’de sade yoğurt, bulgur ve elma", "M", "N’de süt ürünü yoktur"]],
    [4, ["same-sample-size", "K’den 50 g, L’den 50 g", "A", "Başlangıç miktarını eşitlemek"]],
    [6, ["parts", "protein 6 g, yağ 4 g", "Karbonhidrat, protein ve yağın her biri için sıfırdan büyük bir miktar yazıyor.", "Bir içeriğin miktarının küçük olması"]],
    [7, ["food-waste-count", "Salı: 5 parça ekmek, 4 parça elma", "Ekmek 4 parça azaldı.", "9 − 5 = 4"]],
  ]),
  zor: new Map([
    [0, ["two-content-goals", "M: 7 g protein, 13 g karbonhidrat", "M", "yalnız L ve M’de"]],
    [2, ["servings-per-pack", "eşit büyüklükte 3 porsiyon", "12 g", "4 + 4 + 4 = 12 g"]],
    [3, ["serving", "50 g porsiyonda 4 g", "A; 100 g’da 8 g, B’de 6 g protein vardır.", "4 + 4 = 8"]],
    [5, ["counts-and-masses", "6 parça, tartımdaki toplamı 48 g", "B’de daha çok parça var ama toplam kütle A’da 12 g daha fazla.", "60 − 48 = 12 g"]],
    [7, ["drying", "80 g su ve 20 g", "Su 60 g azaldı, diğer kısım aynı kaldı.", "80 − 20 = 60"]],
    [8, ["repeated-class-measurements", "21 g, 22 g, 44 g", "L’nin 44 g kaydı", "tek başına yanlış olduğunu kanıtlamaz"]],
  ]),
  'zor-test-2': new Map([
    [1, ["quarter-portions-zor-test-2", "25 g yiyecekte 3 g protein", "L; 100 g’da 9 g, K’de 12 g.", "25 g’lık dört parça"]],
    [3, ["shared-sample-label-zor-test-2", "7 g yağ, 11 g karbonhidrat, 3 g protein", "Yağ ile karbonhidrat ve protein aynı yiyecekte birlikte bulunabilir.", "aynı 100 g örneğe ait"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`food and nutrients ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-besinlerimiz-${level === "zor-test-2" ? level : level+"-test-1"}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-food-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === "paired-contents") {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-food-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable food worksheets show all diagrams with matching alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=besinlerimiz&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-food-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-food-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
