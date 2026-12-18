import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-nesnelerin-geometrisi-2-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-geo2-first-direction.svg', /iki noktaya sağa/, 'Sağa', 'önce sayfanın sağına'],
    1: [original('kolay',2), /iki aralık aşağı/, 'Aşağı', 'dik bölüm aşağı'],
    3: ['g2-geo2-count-gaps.svg', /sağa üç aralık/, '5', '3 + 2 = 5'],
    4: [original('kolay',5), /B’de aynı sırada/, 'B', 'çizgiye eşit uzaklıktadır'],
    6: ['g2-geo2-square-match.svg', /D orta sıranın ikinci/, 'D', 'yani D’dedir'],
    7: [original('kolay',8), /B kesik çizgisi 2 aşağı/, 'A yolu', '5 adım 9 adımdan azdır'],
    9: [original('kolay',10), /ikisi de bir nokta uzakta/, 'C', 'yönüyle örtüşür'],
  },
  orta: {
    1: [original('orta',2), /B kesik çizgisi 1 yukarı/, 'A yolu', 'üç kez döner'],
    2: ['g2-geo2-blocked-point.svg', /X bu sırada/, 'B yolu', 'X’e uğramadan'],
    4: [original('orta',5), /B’de kare üst ikinci/, 'A', 'iki şeklin yerleri değişmiş'],
    6: ['g2-geo2-repair-fold.svg', /sağ kare iki nokta uzakta/, 'Sağdaki kareyi çizgiye bir nokta yaklaştırmak', 'iki uzaklık eşit olur'],
    7: [original('orta',8), /A yolu 2 aşağı/, 'B yolu', '8 adım ve altı dönüş'],
    8: ['g2-geo2-fold-location.svg', /L üst sıranın ikinci/, 'L', 'Orası L'],
    9: [original('orta',10), /P aynı sırada B’nin iki sağında/, "Yukarı bir, sağa iki gidip P’ye ulaşırım.", "Son hareket aşağı olduğundan önce bir aralık yukarı döneriz"],
  },
  zor: {
    0: ['g2-geo2-required-stop.svg', /K üst sırada/, 'B yolunu', 'K’den geçer'],
    1: [original('zor',2), /2 sağa, 2 aşağı, 2 sağa/, '2 sola, 2 yukarı', '2 yukarı olur'],
    3: ['g2-geo2-next-commands.svg', /3 sağa ve 1 yukarı/, '3 sağa, 1 yukarı', 'H’ye varır'],
    4: [original('zor',5), /iki nokta uzakta yukarı bakan/, 'K, aşağı', 'yukarı bakan ok aşağı döner'],
    6: ['g2-geo2-swap-marks.svg', /ikinci noktasında daire/, 'Kare ile dairenin yerini değiştirmek', 'her şekil kendi eşiyle örtüşür'],
    7: [original('zor',8), /P, B’nin tam bir aralık yukarısında/, 'Bir yukarı', 'iki sol adım birbirini götürür'],
    9: [original('zor',10), /alt sıranın birinci noktasında yıldız/, 'L ile M', 'sırasıyla L ve M’dir'],
  },
  'zor-test-2': {
    0: ['g2-geo2-open-route-zor-test-2.svg', /X, B ile H’nin aynı sırasında/, 'A yolunu', 'X’e basmadan'],
    2: ['g2-geo2-reflect-up-arrow-zor-test-2.svg', /L ilk sütunun ikinci/, 'K’de aşağı bakan ok çizmek', 'yukarı oku aşağı döner'],
    4: ['g2-geo2-visit-k-zor-test-2.svg', /B ile aynı sırada 2 adım sağda K/, 'A yolu', 'K’ye uğramaz'],
    6: ['g2-geo2-add-single-square-zor-test-2.svg', /M alt sıranın ikinci/, 'M', 'o da eşleşir'],
    8: ['g2-geo2-change-first-step-zor-test-2.svg', /Kesik yol B’den 2 yukarı/, 'İki adım yukarı', 'doğrudan iki aralık yukarı'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-nesnelerin-geometrisi-2-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} route and symmetry diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
    await page.route('https://**/*', r=>r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla', exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const clue=selected[i];
      if (clue) {
        const [name,alt,key]=clue;
        expect(q.choices[q.correctAnswer]).toBe(key);
        const pic=page.locator('#questionArea img.question-image');
        await expect(pic).toHaveAttribute('src','images/tests/'+name);
        await expect(pic).toHaveAttribute('alt',alt);
        await expect.poll(()=>pic.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
        const box=await pic.boundingBox();
        expect(box.width).toBeGreaterThan(225);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (['g2-geo2-square-match.svg','g2-geo2-blocked-point.svg','g2-geo2-reflect-up-arrow-zor-test-2.svg'].includes(name)) {
          const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(a.violations).toEqual([]);
        }
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${name}.png`});
        }
      }
      await page.locator(`[data-choice="${clue ? (q.correctAnswer+1)%q.choices.length : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    await expect(page.locator('.wrong-item')).toHaveCount(rows.length);
    for (const [idx,[name,,key,reason]] of rows.entries()) {
      const item=page.locator('.wrong-item').nth(idx);
      await expect(item.locator('.val-correct')).toHaveText(key);
      await expect(item).toContainText(reason,{ignoreCase:true});
      await expect(item.locator('img.question-image')).toHaveAttribute('src','images/tests/'+name);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  });

  test(`${level} printed worksheet preserves the same diagram`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=nesnelerin-geometrisi-2&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const all=page.locator('#questions img.question-image');
    await expect(all).toHaveCount(model.questions.filter(q=>q.image).length);
    for (const [name,alt] of rows) {
      const pic=all.and(page.locator(`img[src$="/${name}"]`));
      await expect(pic).toHaveAttribute('alt',alt);
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(()=>pic.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
    }
  });
}
