import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-matematik-veriye-dayali-arastirma-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    1: [original('kolay',2), /İp atlama satırında 3 kare/, 'İp atlama', 'En küçük sayı 3'],
    2: ['g2-data-tally-sparrows.svg', /iki dik çizgi var/, '7', '5 + 2 = 7'],
    4: [original('kolay',5), /mavi kutu 8, sarı kutu 5/, '13', '8 + 5 = 13'],
    5: ['g2-data-survey-groups.svg', /B’de 7 öğrenci ve 5 yanıt/, 'B', '7 − 5 = 2 yanıt eksik'],
    6: ['g2-data-tally-equal-votes.svg', /dörder dik çizgi/, 'Mor ve mavi', 'oyları da eşittir'],
    7: [original('kolay',8), /Drama satırında beş/, '5', 'beş öğrencidir'],
    9: [original('kolay',10), /Salı satırında 8/, '3', '8 − 5 = 3'],
  },
  orta: {
    1: [original('orta',2), /Kitap satırında 9/, 'Kitap sayısı kalem sayısından fazladır.', '9, 7’den büyük'],
    2: ['g2-data-tally-add-to-match.svg', /B satırında beşlik grup/, 'İkisi de 8 olur.', '6 + 2 = 8'],
    4: [original('orta',5), /yazılı sayı 7/, 'Keman', 'Yanına 7 yazılmış'],
    6: ['g2-data-two-days-make-ten.svg', /Çarşamba 4, Perşembe 5/, 'Salı ve çarşamba', '6 + 4 = 10'],
    7: [original('orta',8), /Bir nokta, iki öğrenci/, '4', '10 − 6 = 4'],
    8: ['g2-data-missing-vote-count.svg', /Mendil Kapmaca boş, Toplam 12/, '4', '12 − 8 = 4'],
    9: [original('orta',10), /B kutusunda 6 kalem ve 4 silgi/, "B kutusu, 10 eşya", "A’da yalnız üç silgi, C’de yalnız beş kalem var"],
  },
  zor: {
    1: [original('zor',2), /Seksek 6 ve 6/, 'Seksek', 'Yalnız Seksek’in oy sayıları eşit'],
    2: ['g2-data-move-tally-mark.svg', /Kedi satırında bir beşlik grup/, 'İkisinde de 6 çizgi olur.', 'toplam 12 kalır'],
    4: [original('zor',5), /Dergi: tablo 10, dört kare/, 'Dergi', 'dört kare 8 eder'],
    6: ['g2-data-two-group-day-total.svg', /salı A grubu 3, B grubu 9/, 'Salı günü iki grubun toplamı daha çoktur.', '12, 10’dan büyük'],
    7: [original('zor',8), /Bir nokta iki öğrenci/, 'Müzik ve satranç', 'dört noktaya çıkar'],
    8: ['g2-data-minimum-none.svg', /Seksek 4, Körebe 2/, 'Hiçbiri', '4 bile 5’in altında'],
    9: [original('zor',10), /Masal altı/, 'Listede en çok öğrenci masalı seçti.', 'Başka sınıfları'],
  },
  'zor-test-2': {
    1: ['g2-data-complete-square-table-zor-test-2.svg', /Bisiklet satırında dört kare ve tablo değeri boş/, '8', '2 + 2 + 2 + 2 = 8'],
    2: ['g2-data-move-one-symbol-zor-test-2.svg', /Ceviz satırında altı kare/, 'Fındık', 'Fındık’a eklenince 6 olur'],
    4: ['g2-data-combine-classes-zor-test-2.svg', /Armut için A 4, B 5/, 'Armut', '4 + 5 = 9'],
    5: ['g2-data-leading-not-everyone-zor-test-2.svg', /Park altı kare/, 'Park birinci ama başka seçimler de var.', 'Kütüphane ve müze satırlarında da kareler var'],
    7: ['g2-data-compare-group-tally-zor-test-2.svg', /beşlik çetele grubu ve üç ayrı çizgi/, 'Birinci grup ikinci gruptan iki fazla gözlem yaptı.', '8 − 6 = 2'],
    8: ['g2-data-no-person-names-zor-test-2.svg', /Kişilerin adları yazılmamış/, 'Masal seçenlerin adları', 'masalı kimin seçtiği bulunamaz'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-matematik-veriye-dayali-arastirma-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} data displays are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-data-missing-vote-count.svg','g2-data-complete-square-table-zor-test-2.svg'].includes(name)) {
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

  test(`${level} printed worksheet preserves the same data representation`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=2&ders=matematik&konu=veriye-dayali-arastirma&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
