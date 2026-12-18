import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-sayilar-ve-nicelikler-2-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-num2-equal-half.svg', /B’de soldaki boyalı bölüm/, 'A', 'parçalar eşit değil'],
    1: [original('kolay',2), /dört eş genişlikte/, '3', 'üç parça boyasız'],
    3: ['g2-num2-one-lira.svg', /B sırasında iki 50 kuruş/, 'Yalnız B', '100 kuruş, yani 1 TL'],
    4: [original('kolay',5), /akrep 8 ile 9 arasında/, 'Saat 8 buçuk', 'Kısa akrep 8 ile 9 arasında'],
    6: ['g2-num2-next-day.svg', /çarşamba 12/, 'Çarşamba', '12 Mayıs'],
    7: [original('kolay',8), /0 çizgisinden 7 çizgisine/, '7 cm', 'yedi tane 1 santimetrelik aralık'],
    9: [original('kolay',10), /Pamuk etiketi 200 g/, 'Pamuk', '200 en küçük sayı'],
  },
  orta: {
    0: ['g2-num2-match-half.svg', /L dört eş parçaya/, '1', 'Yarım, iki çeyreğe eşit'],
    1: [original('orta',2), /bir 50 kuruş ve iki 25 kuruş/, 'İki zarfın para değeri eşit', '50 + 25 + 25 = 100'],
    3: ['g2-num2-quarter-to-quarter.svg', /uzun yelkovan 9’da/, '30 dakika', '45 − 15 = 30'],
    4: [original('orta',5), /11 çizgisine kadar/, '7 cm', '11 − 4 = 7'],
    6: ['g2-num2-days-between.svg', /koyu çerçeveli cuma 21/, '3', 'cumaya 3 gün'],
    7: [original('orta',8), /Cetvel sonucu 17 cm/, 'B’ninki', '1 cm yanıldı'],
    9: [original('orta',10), /Tartının sonucu 600 g/, 'Ece, 50 g', '50 g fazla'],
  },
  zor: {
    1: [original('zor',2), /L dört eş parçalı, ikisi boyalı/, 'K ile L', 'dört çeyrek ederek bütünü'],
    3: ['g2-num2-exact-price.svg', /Mert’te 1 TL ve iki 25 kuruş/, "Mert, toplam 150 kuruşla", "1 TL 100 kuruştur"],
    4: [original('zor',5), /8’e yakın/, '8’e çeyrek var.', 'Saat 7.45'],
    6: ['g2-num2-equal-offset.svg', /B şeridi 5 ile 10/, 'Boyları eşittir.', '10 − 5 = 5 cm'],
    7: [original('zor',8), /Ölçülen uzunluk 24 cm/, 'İki tahmin ölçüme eşit uzaklıktadır.', 'Farklar eşit'],
    9: [original('zor',10), /Tartı sonucu 750 g/, 'C’nin tahmini', '50 g fazla'],
  },
  'zor-test-2': {
    0: ['g2-num2-split-without-loss-zor-test-2.svg', /Boyalı kısımlar aynı hizada bitiyor/, 'K’daki boyalı yarımı L’deki gibi iki boyalı çeyrek yapmak', 'boyalı uzunluk değişmedi'],
    2: ['g2-num2-wallet-remainder-zor-test-2.svg', /bir 50 kuruş ve iki 25 kuruş/, '75 kuruş', '50 + 25 = 75'],
    4: ['g2-num2-quarter-cross-hour-zor-test-2.svg', /kısa akrep tam 11’de/, 'Bir çeyrek saat geçti.', '15 dakika, yani çeyrek saat'],
    6: ['g2-num2-compare-rulers-zor-test-2.svg', /B şeridi 3 ile 9/, 'A, B’den 1 cm uzundur.', '9 − 3 = 6 cm'],
    8: ['g2-num2-nearer-underestimate-zor-test-2.svg', /Tartı 550 g/, 'A', 'Az tahmin edenlerden A daha yakın'],
    9: ['g2-num2-calendar-back-zor-test-2.svg', /Cuma kutusu koyu çerçeveli/, '9 Haziran', '9 Haziran Çarşamba'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-sayilar-ve-nicelikler-2-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} fractions, time and measurement diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-num2-equal-half.svg','g2-num2-quarter-to-quarter.svg','g2-num2-compare-rulers-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=sayilar-ve-nicelikler-2&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
