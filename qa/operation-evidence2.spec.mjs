import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-islemlerden-cebirsel-dusunmeye-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-ops-plant-totals.svg', /12 fide.*17 fide/, '29', '12 + 17 = 29'],
    1: [original('kolay',2), /bütün 34.*Kullanılan: 11/, '23', '23 + 11 = 34'],
    4: [original('kolay',5), /7 \+ 5.*8 \+ boş kutu/, '4', 'iki taraf da 12'],
    5: ['g2-ops-cookie-plates.svg', /her birinde dört kurabiye/, '4 + 4 + 4', 'Her tabak için bir 4'],
    7: [original('kolay',8), /30’dan soru işaretine.*artı 6/, '36', '30 + 6 = 36'],
    8: ['g2-ops-compensate.svg', /28 eksi 10 eşittir 18/, '18’e 1 eklemeli', 'bir fazla eksiltti'],
    9: [original('kolay',10), /21.*20.*Kullanılan satırında 9/, '32', '41 − 9 = 32'],
  },
  orta: {
    1: [original('orta',2), /Şimdi: 58 kitap.*Yeni gelen: 18/, '40', '40 + 18 = 58'],
    2: ['g2-ops-check-inverse.svg', /Başlangıç 62, Çıkan 19 ve Kalan 43/, '43 + 19 = 62', 'çıkarma işlemini doğrular'],
    4: [original('orta',5), /36 eksi 8.*boş kutu artı 3/, '25', '25 + 3 = 28'],
    5: ['g2-ops-balance-groups.svg', /beş.*dört.*üç jeton/, '1’den 3’e bir jeton taşı.', '4, 4, 4 olur'],
    7: [original('orta',8), /60’tan 68’e.*artı soru işareti/, '8', 'yalnız ikincisi 8’dir'],
    8: ['g2-ops-remove-one-group.svg', /Her kutuda beş taş/, 'Bir kutudaki taşların hepsini alırım.', 'yalnız 3 azaltır'],
    9: [original('orta',10), /12 kalem.*4 kalem.*11 kalem/, '5', '16 − 11 = 5'],
  },
  zor: {
    1: [original('zor',2), /50 yer.*18.*9 resim/, '23', '50 − 27 = 23'],
    3: ['g2-ops-reverse-transfer.svg', /Toplam: 54.*29/, '31', '25 + 6 = 31'],
    4: [original('zor',5), /52 − 17 = 35.*52 − 18/, '34', '35 − 1 = 34'],
    5: ['g2-ops-transpose.svg', /3 yatay sıra.*4 yatay sıra/, 'Sıra ve sıradaki nokta sayısı yer değiştirmiş, toplam aynı kalmıştır.', 'aynı 12 noktayı'],
    7: [original('zor',8), /60’tan soru işaretine.*artı 13/, '73', '60 + 13 = 73'],
    9: [original('zor',10), /36 mavi kart, 14 yeşil kart/, '36 + 14 = 50', '14 yeşilin içindedir'],
  },
  'zor-test-2': {
    0: ['g2-ops-evidence-zor-test-2-1.svg', /4, 4 ve 4.*5, 4 ve 3/, 'Yalnız A', 'kutular eş grup değildir'],
    1: ['g2-ops-evidence-zor-test-2-2.svg', /12 kart.*3 öğrenci.*4 öğrenci/, 'A’da her öğrenci bir kart daha çok alır.', '12 ÷ 3 = 4'],
    2: ['g2-ops-evidence-zor-test-2-3.svg', /4 çarpı 5.*boş kutu artı 4/, '16', '16 + 4 = 20'],
    5: ['g2-ops-evidence-zor-test-2-6.svg', /üç boş kutu.*beş boş kutu/, 'A ve B’de eşit sayıda nesne var.', '5 × 0 = 0'],
    7: ['g2-ops-evidence-zor-test-2-8.svg', /A satırında 3 × 4.*C’de 2 × 5/, 'C', '14 − 3 = 11'],
    8: ['g2-ops-evidence-zor-test-2-9.svg', /iki yatay sıra.*altı taş/, '4 × 3 = 12', 'başlangıçtaki toplamı geri verir'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-islemlerden-cebirsel-dusunmeye-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} equal groups, inverse operations and number line diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-ops-cookie-plates.svg','g2-ops-balance-groups.svg','g2-ops-transpose.svg','g2-ops-evidence-zor-test-2-8.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=islemlerden-cebirsel-dusunmeye&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
