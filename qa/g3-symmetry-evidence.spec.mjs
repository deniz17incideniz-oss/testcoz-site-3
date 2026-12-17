import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-sym-rect-fold.svg",
      "Dikdörtgende üç kat izi. Dikdörtgen. A çizgisi: yatay; merkezden geçiyor. B çizgisi: dikey; merkezden geçiyor. C çizgisi: köşegen; merkezden geçiyor.",
      "Yalnız A ve B",
      "Ortadaki yatay A ile dikey B, dikdörtgenin eş yarılarını üst üste getirir"
    ],
    "1": [
      "g3-sym-vertical-pair.svg",
      "Kareyi karşı tarafa koy. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 2. A: sütun 6, satır 3. B: sütun 6, satır 2. C: sütun 5, satır 2. D: sütun 7, satır 2.",
      "B",
      "Dolu kare çizginin solunda, çizgiye ikinci kare uzaklıktadır"
    ],
    "3": [
      "g3-sym-horizontal-pair.svg",
      "Daireyi karşı tarafa koy. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 2, satır 2. A: sütun 3, satır 5. B: sütun 2, satır 4. C: sütun 2, satır 6. D: sütun 2, satır 5.",
      "D",
      "Daire çizginin üstünde ikinci karede"
    ],
    "4": [
      "g3-sym-square-diagonal.svg",
      "Karenin ortasından geçen izler. Kare. A çizgisi: yatay; merkezden geçiyor. B çizgisi: dikey; merkezden geçiyor. C çizgisi: köşegen; merkezden geçiyor.",
      "A, B ve C",
      "A ve B ortadan geçen kat izleridir"
    ],
    "6": [
      "g3-sym-paired-badge.svg",
      "Eş rozetleri bul. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 1, satır 3. kare: sütun 2, satır 4. kare: sütun 7, satır 4. daire: sütun 8, satır 2.",
      "Yalnız kareler",
      "Kareler aynı satırda ve çizgiye eş uzaklıkta"
    ],
    "7": [
      "g3-sym-circle-chord.svg",
      "Dairede iki olası kat izi. Daire. A çizgisi: kenara yakın dikey; merkezin solunda. B çizgisi: yatay; merkezden geçiyor.",
      "Yalnız B",
      "B dairenin tam ortasından geçer"
    ],
    "9": [
      "g3-sym-one-cell-away.svg",
      "Çizgiye yakın kareler. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 4, satır 3. A: sütun 6, satır 3. B: sütun 5, satır 4. C: sütun 5, satır 3. D: sütun 7, satır 3.",
      "C",
      "Dolu kare çizgiye bitişik"
    ]
  },
  "orta": {
    "0": [
      "g3-sym-pattern-pair.svg",
      "Panoyu iki kareyle tamamla. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 2. kare: sütun 3, satır 4. A: sütun 6, satır 4. B: sütun 7, satır 2. C: sütun 7, satır 4. D: sütun 6, satır 2.",
      "A ve B",
      "Üstteki kare çizginin solunda üçüncü karede, karşısı B’dir"
    ],
    "1": [
      "g3-sym-same-row-not-shift.svg",
      "Yanlış yerleştirilen kare. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 2. kare: sütun 7, satır 3. A: sütun 7, satır 2. B: sütun 6, satır 2. C: sütun 6, satır 3. D: sütun 8, satır 4.",
      "A",
      "Sağdaki kare çizgiye doğru uzaklıkta, ama bir satır aşağıda"
    ],
    "3": [
      "g3-sym-horizontal-two-shapes.svg",
      "Rozetlerin alt yarısı. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 1. daire: sütun 4, satır 2. A: sütun 3, satır 6. B: sütun 4, satır 5. C: sütun 3, satır 5. D: sütun 4, satır 6.",
      "B ve A",
      "Daire çizgiye üstten ikinci kare uzaklıkta, eşi aynı sütundaki B’dir"
    ],
    "4": [
      "g3-sym-find-missing-motif.svg",
      "Bir rozetin eşi eksik. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 4, satır 2. daire: sütun 5, satır 2. kare: sütun 2, satır 4. A: sütun 7, satır 4. B: sütun 7, satır 3. C: sütun 6, satır 4. D: sütun 8, satır 4.",
      "A",
      "Soldaki kare çizginin solunda üçüncü karede"
    ],
    "5": [
      "g3-sym-vertical-command.svg",
      "Çizimin yönlerini karşılaştır. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 4. kare: sütun 3, satır 4. kare: sütun 3, satır 3. daire: sütun 7, satır 4.",
      "1 sola, 1 yukarı",
      "Dikey simetride sağ ve sol değişir; yukarı ve aşağı değişmez"
    ],
    "7": [
      "g3-sym-horizontal-command.svg",
      "Yatay katın öteki yanı. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 1. kare: sütun 2, satır 2. kare: sütun 3, satır 2. daire: sütun 2, satır 6.",
      "1 yukarı, 1 sağa",
      "Yatay simetride yukarı ile aşağı yer değiştirir; sağ ile sol değişmez"
    ],
    "9": [
      "g3-sym-test-a-claim.svg",
      "Deseni simetrik yap. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 1. kare: sütun 7, satır 1. kare: sütun 2, satır 6. kare: sütun 7, satır 5.",
      "Sağ alttaki",
      "Sol çift zaten aynı sütunda ve çizgiye eşit uzaklıkta"
    ]
  },
  "zor": {
    "0": [
      "g3-sym-four-folds.svg",
      "Dikdörtgende dört çizgi. A dikey ve merkezin solundadır. B dikey ve merkezden geçer. C yatay ve merkezden geçer. D sol üst köşeden sağ alt köşeye uzanır. Dikdörtgen kare değildir.",
      "B ve C",
      "B ve C dikdörtgeni ortasından iki yana ayırır ve katlanan kenarlar örtüşür"
    ],
    "1": [
      "g3-sym-double-repair.svg",
      "İki motifi de düzelt. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 2. daire: sütun 3, satır 4. kare: sütun 6, satır 2. daire: sütun 7, satır 4. A: sütun 7, satır 2. B: sütun 6, satır 4. C: sütun 7, satır 3. D: sütun 6, satır 5.",
      "Kare A, daire B",
      "Dikey simetride soldaki kare aynı satırda sağdaki üçüncü kareyle, yani A’yla örtüşür"
    ],
    "2": [
      "g3-sym-two-folds-separately.svg",
      "Yatay ve dikey katlama. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 2. A: sütun 6, satır 2. B: sütun 3, satır 5. C: sütun 6, satır 5. D: sütun 5, satır 3.",
      "A, B",
      "Dikey katlama sağa geçer ve satırı değiştirmez: A"
    ],
    "3": [
      "g3-sym-trace-three-moves.svg",
      "Çizim rotasını yansıt. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 1. kare: sütun 3, satır 2. kare: sütun 4, satır 2. kare: sütun 4, satır 3. daire: sütun 3, satır 6.",
      "1 yukarı, 1 sağa, 1 yukarı",
      "Yatay simetride yukarı ile aşağı yer değiştirir"
    ],
    "5": [
      "g3-sym-wrong-kind.svg",
      "Yalnız konum yetmez. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 1. kare: sütun 3, satır 6. daire: sütun 5, satır 2. kare: sütun 5, satır 5.",
      "Alttaki sağ kareyi daire yapmak",
      "Sağ üstte daire var; onun karşısında sağ altta aynı uzaklıktaki işaret bir kare"
    ],
    "7": [
      "g3-sym-add-vs-move.svg",
      "Bir kare ekleyerek tamamla. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 2. kare: sütun 7, satır 2. kare: sütun 1, satır 4. A: sütun 8, satır 4. B: sütun 7, satır 4. C: sütun 8, satır 3. D: sütun 1, satır 5.",
      "A",
      "Üst sıradaki iki kare zaten eşleşir"
    ],
    "9": [
      "g3-sym-right-start.svg",
      "Başlangıç ve bitişi bul. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 2, satır 5. kare: sütun 3, satır 5. kare: sütun 3, satır 4. kare: sütun 3, satır 3. A: sütun 7, satır 5. B: sütun 6, satır 3. C: sütun 6, satır 5. D: sütun 7, satır 3.",
      "A ve B",
      "Başlangıç dairesinin eşi sağda, aynı satırdaki A’dır"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-sym-corner-fold-comparison-zor-test-2.svg",
      "İki farklı köşegen katı. Solda kare, sağda kare olmayan bir dikdörtgen var. Her ikisinde de sol üst köşeden sağ alt köşeye bir çizgi çizilmiş.",
      "Yalnız karenin",
      "Karede köşegen katı bitişik eş kenarları üst üste getirir"
    ],
    "1": [
      "g3-sym-shift-both-zor-test-2.svg",
      "İki işaretin yerini düzelt. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 1. daire: sütun 4, satır 3. kare: sütun 3, satır 6. daire: sütun 4, satır 5. A: sütun 2, satır 6. B: sütun 4, satır 4. C: sütun 3, satır 4. D: sütun 4, satır 6.",
      "A ve B",
      "Kareyi aynı sütunda alt tarafta çizgiden üç kare uzaklığa, A’ya koyarız"
    ],
    "2": [
      "g3-sym-reflected-destination-zor-test-2.svg",
      "Yatay çizginin iki yanında. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 2, satır 1. kare: sütun 2, satır 2. kare: sütun 3, satır 2. kare: sütun 4, satır 2. kare: sütun 4, satır 3. A: sütun 2, satır 6. B: sütun 4, satır 4. C: sütun 4, satır 6. D: sütun 2, satır 4.",
      "A ve B",
      "Başlangıcın karşılığı aynı sütundaki A"
    ],
    "4": [
      "g3-sym-pair-each-row-zor-test-2.svg",
      "Dört işaretin katlama izi. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 2, satır 2. daire: sütun 7, satır 2. kare: sütun 2, satır 5. kare: sütun 7, satır 5.",
      "Daireler karelerle aynı yere gelir, bu yüzden biçimler örtüşmez.",
      "Yatay ortadan katlanınca üstteki daireler aynı sütunda alttaki karelerin üzerine gelir"
    ],
    "5": [
      "g3-sym-missing-to-both-axes-zor-test-2.svg",
      "İki katlamada da örtüşsün. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 3, satır 2. kare: sütun 6, satır 2. kare: sütun 3, satır 5. A: sütun 6, satır 5. B: sütun 6, satır 4. C: sütun 5, satır 5.",
      "A",
      "A, alt soldaki karenin dikey çizginin öbür yanındaki eşi ve üst sağdaki karenin yatay çizginin öbür yanındaki eşidir"
    ],
    "7": [
      "g3-sym-start-two-steps-zor-test-2.svg",
      "Daireden yola çık. 8 sütun, 6 satırlı kareli alan. Dikey simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. daire: sütun 2, satır 5. kare: sütun 3, satır 5. kare: sütun 4, satır 5. kare: sütun 4, satır 4. A: sütun 7, satır 5. B: sütun 5, satır 4. C: sütun 7, satır 4. D: sütun 6, satır 5.",
      "A, B",
      "Dairenin sağdaki karşılığı A’dır"
    ],
    "9": [
      "g3-sym-move-only-square-zor-test-2.svg",
      "Hangi kare yer değiştirmeli?. 8 sütun, 6 satırlı kareli alan. Yatay simetri doğrusu ortada. Konumlar soldan sütun, üstten satır sırasıyla verilir. kare: sütun 2, satır 2. kare: sütun 2, satır 5. kare: sütun 5, satır 1. kare: sütun 5, satır 5. A: sütun 5, satır 6. B: sütun 6, satır 5. C: sütun 6, satır 6.",
      "A",
      "Sağ üstteki kare çizginin üstünde üçüncü karede"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-nesnelerin-geometrisi-2-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} symmetry diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-sym-vertical-pair.svg','g3-sym-horizontal-command.svg','g3-sym-right-start.svg','g3-sym-missing-to-both-axes-zor-test-2.svg'].includes(name)) {
          const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(a.violations).toEqual([]);
          const file=await page.request.get('/images/tests/'+name);
          expect(file.ok()).toBe(true);
          expect(await file.text()).toContain('stroke-dasharray="7 5"');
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=nesnelerin-geometrisi-2&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
