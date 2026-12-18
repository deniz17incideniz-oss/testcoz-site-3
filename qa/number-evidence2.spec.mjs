import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-sayilar-ve-nicelikler-1-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    1: [original('kolay',2), /dört eş onluk çubuk/, '46', '40 ve 6 birleşince 46'],
    3: ['g2-num1-missing-neighbor.svg', /41, soru işareti, 43/, '42', '41 ile 43 arasında'],
    4: [original('kolay',5), /üçüncü çerçevede altı düğme/, '8', '6 + 2 = 8'],
    6: ['g2-num1-estimate-tray.svg', /kesikli çizgiyle ayrılmış iki boncuk grubu/, '20', '10 + 10'],
    7: [original('kolay',8), /16, 14, soru işareti ve 10/, '12', '14’ten 2 çıkarınca 12'],
    8: ['g2-num1-same-tens.svg', /dokuz ayrı birlik küp/, 'Onlar basamağı', 'sayılar 54 ve 59'],
    9: [original('kolay',10), /15 etiketli dört kart/, "4 birlik", "Soldan sağa ilk üç kart 12, 13 ve 14’tür"],
  },
  orta: {
    0: ['g2-num1-compare-tens.svg', /L’de onluk 6 ve birlik 1/, 'L', '61 en büyük'],
    1: [original('orta',2), /altışar küplük iki sıra/, '4 onluk ve 2 birlik', 'Toplam yine 42'],
    4: [original('orta',5), /32, 28, 22 ve 20/, '22', '28’den 4 çıkarınca 24'],
    5: ['g2-num1-estimate-compartments.svg', /8, 7, 8 ve 8/, '32', '8 + 8 + 8 + 8 = 32'],
    7: [original('orta',8), /üçüncü kartta 9 çiçek/, '12', '9 + 3 = 12'],
    8: ['g2-num1-five-back.svg', /60, soru işareti, 50/, '55', '60’tan 5 çıkarınca 55'],
    9: [original('orta',10), /P satırında onluk 4 ve birlik 6/, 'P', 'yazılan sayı 46'],
  },
  zor: {
    1: [original('zor',2), /K satırında onluk 3, birlik 12/, 'K ile L', '40 + 2 = 42'],
    2: ['g2-num1-hundred-jump.svg', /iki yanında 44 ve 46/, '45', '40’tan beş ileri'],
    4: [original('zor',5), /20, 16, 12 ve 8/, '24', '20 + 4 = 24'],
    5: ['g2-num1-estimate-too-low.svg', /D’de dokuz boncuk/, 'Daha küçük', 'gerçek toplam 20’yi aşar'],
    7: [original('zor',8), /üçüncü pencerede on iki/, '20', 'beşincide 20'],
    9: [original('zor',10), /iki onluk çubuk ve üç tek kare/, '3', '5 − 2 = 3'],
  },
  'zor-test-2': {
    0: ['g2-num1-open-bundle-zor-test-2.svg', /on iki tek küp/, 'Çubuk sayısı azalır, toplam küp sayısı değişmez.', '30 + 12 = 42'],
    2: ['g2-num1-wrong-grid-frame-zor-test-2.svg', /21, 22, 24, 27 ve 30/, '22', 'fazladan çerçevelenmiştir'],
    4: ['g2-num1-verify-estimate-zor-test-2.svg', /Dördüncü göz boş/, 'B’nin tahmini', '30 daha yakın'],
    6: ['g2-num1-mixed-order-zor-test-2.svg', /M: 6 onluk, 7 birlik/, 'K', 'en büyük K’dir'],
    7: ['g2-num1-ordinal-from-right-zor-test-2.svg', /ok sola bakıyor/, '16', '16 üçüncü karttır'],
    9: ['g2-num1-two-more-jumps-zor-test-2.svg', /65 ve 70 kutuları/, '70', 'ikinci adım 70’tir'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-sayilar-ve-nicelikler-1-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} place value and counting diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-num1-estimate-tray.svg','g2-num1-compare-tens.svg','g2-num1-open-bundle-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=sayilar-ve-nicelikler-1&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
