import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-nesnelerin-geometrisi-1-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-geo1-dice-model.svg', /B top gibi/, 'A', 'bu model küptür'],
    1: [original('kolay',2), /İç birleşme çizgisi kesikli/, 'Dikdörtgen', 'Ortak çizgi içte kaldı'],
    3: ['g2-geo1-build-house.svg', /köşesiz bir pencere/, 'Üçgen ve çember', 'pencerenin kapalı'],
    4: [original('kolay',5), /Sonraki kart eğik konumda/, 'Kare olarak kaldı.', 'sadece baktığı yönü'],
    6: ['g2-geo1-count-full-cups.svg', /eş boyda beş dolu bardak/, '5', 'beşini de sayarız'],
    7: [original('kolay',8), /Bütün bardaklar aynı büyüklükte/, "B’de iki bardak fazla", "A’nın suyu üç, B’nin suyu beş özdeş bardağı doldurdu"],
    9: [original('kolay',10), /ölçüm satırı üç/, '2', '5 − 3 = 2'],
  },
  orta: {
    0: ['g2-geo1-tower-body.svg', /eğri yan yüzü var/, 'B', 'yana yatırılırsa yuvarlanabilir'],
    1: [original('orta',2), /C’ninkiler daha uzun/, 'B', 'B de bu yapıda ve aynı boyda'],
    4: [original('orta',5), /Dış çizgi üst, sağ, alt ve sol/, '4', 'dört dönüş noktası'],
    5: ['g2-geo1-two-units.svg', /B kabıyla ölçümünde üç/, 'A kabı', 'her seferde daha az su alan'],
    7: [original('orta',8), /uzun dikdörtgen yüzlü bir blok/, 'İki silindir ve bir dikdörtgen prizma', 'dikdörtgen prizmadır'],
    8: ['g2-geo1-nearer-estimate.svg', /B’nin tahmin satırında beş/, "B tahmini, bir bardak", "Ölçüm dört bardak"],
    9: [original('orta',10), /eşittir işareti/, '6', '2 + 2 + 2 = 6'],
  },
  zor: {
    1: [original('zor',2), /A küçük, B daha büyük/, 'İkisi de küptür; yalnız büyüklükleri farklı.', 'Boyutun büyümesi'],
    3: ['g2-geo1-unit-relation.svg', /P ile ölçümde dört/, 'R’nin bir dolusu iki P eder.', 'her R için 2 P'],
    4: [original('zor',5), /sağ üst boş/, "C, öteki karelerle eş olduğu için", "Boşluk bir kare kadardır"],
    6: ['g2-geo1-face-stamps.svg', /yuvarlak düz üst uçta/, 'A sonra C', 'çevresi çemberdir'],
    7: [original('zor',8), /ölçüm dört/, 'A, 2 bardak', 'B azaltmaz'],
    9: [original('zor',10), /biri karenin üstünde/, 'İkisinde de bir kare ve iki üçgen kullanılmış.', 'Parçaların yeri değişmiş'],
  },
  'zor-test-2': {
    0: ['g2-geo1-stable-base-zor-test-2.svg', /eğri yüzü altta/, 'B', 'eğri yanıyla değer'],
    2: ['g2-geo1-fill-level-zor-test-2.svg', /B’nin su seviyesi çizginin altında/, 'B', 'su aynı çizgide olmalı'],
    4: ['g2-geo1-outside-sides-zor-test-2.svg', /ortak çizgi kesikli/, '5', '3 + 2 = 5'],
    6: ['g2-geo1-panel-piece-zor-test-2.svg', /C’nin tepesi/, 'A', 'A’nın iki dik kenarı'],
    8: ['g2-geo1-estimate-below-zor-test-2.svg', /ölçüm satırında dört/, 'Yanlış; Ceren 4 yerine 3 bardak düşündü.', 'fazladan değil eksiktir'],
    9: ['g2-geo1-turned-box-zor-test-2.svg', /90 derece döndürülüp/, 'Cismin bütün yüzlerinin sayısı', 'yüz sayısı aynı'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-nesnelerin-geometrisi-1-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} shape, solid and cup diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-geo1-build-house.svg','g2-geo1-nearer-estimate.svg','g2-geo1-fill-level-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=nesnelerin-geometrisi-1&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
