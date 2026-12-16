import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "g3-matter-equal-vessels.svg",
      "İki kabın ölçülen su miktarı. A uzun ve dar, B kısa ve geniş. A: 200 mL, B: 200 mL. A’da su seviyesi daha yüksek çizilmiş.",
      "İki kapta su miktarı eşit.",
      "Her iki ölçüm de 200 mL"
    ],
    "3": [
      "g3-matter-sand-and-stones.svg",
      "Kum ve taş için iki elek. Kum: 1 mm. Taş: 8 mm. Elek A deliği: 10 mm. Elek B deliği: 3 mm.",
      "Elek B",
      "Kum tanesi 1 mm, taş 8 mm"
    ],
    "4": [
      "g3-matter-drain-pasta.svg",
      "Mutfaktaki üç alet. A: Makarnadan küçük delikli süzgeç B: Deliksiz kâse C: Düz tepsi",
      "A",
      "A delikli bir süzgeç"
    ],
    "6": [
      "g3-matter-magnet-choice.svg",
      "Bir karışım için üç deneme. A: Mıknatıs yalnız demiri çekti. B: Elekten iki tür de geçti. C: Süzgeç iki türü de tuttu.",
      "A",
      "A’da mıknatıs demir parçalarını çekmiş ama ahşabı çekmemiş"
    ],
    "8": [
      "g3-matter-label-fix.svg",
      "Maddeleri hâline göre etiketle. A: Buz: katı B: Topun içindeki hava: gaz C: Bardakta içme suyu: katı",
      "C",
      "C’de bardaktaki su katı yazılmış"
    ],
    "9": [
      "g3-matter-filter-result.svg",
      "Bir süzme denemesinin kaydı. Üstteki süzgeç: İri yaprak parçaları kaldı. Alttaki kap: Su birikti.",
      "Yalnız iri yaprak parçaları",
      "Sıvı aşağıdaki kaba geçiyor"
    ]
  },
  "orta": {
    "0": [
      "g3-matter-gravel-mesh.svg",
      "Ayrılacak iki tane boyu. Kum: 2 mm. Çakıl: 7 mm. Elek A deliği: 4 mm. Elek B deliği: 1 mm.",
      "Elek A",
      "Kum 2 mm, çakıl 7 mm"
    ],
    "1": [
      "g3-matter-settling-notes.svg",
      "Aynı kavanozun iki kaydı. Hemen sonra: Kum suyun içinde dağılmış. Bir süre sonra: Kumun çoğu dipte toplanmış.",
      "Kumun çoğu dibe çöktü.",
      "İlk kayıtta kum dağılmış"
    ],
    "3": [
      "g3-matter-dissolved-or-grains.svg",
      "Aynı süzgeçle iki deneme. Kumlu su: İri kum süzgeçte kaldı. Tuzlu su: Çözünmüş tuz suyla geçti.",
      "Süzgeç iri kumu tuttu ama çözünmüş tuzu ayırmadı.",
      "İri kum deliklere sığmaz"
    ],
    "5": [
      "g3-matter-filter-count.svg",
      "Aynı karışımın süzme tablosu. Süzgeç A: Üstte kalan: 8 iri tane Süzgeç B: Üstte kalan: 3 iri tane",
      "Yalnız A daha çok",
      "A 8 tane, B 3 tane tutmuş"
    ],
    "7": [
      "g3-matter-equal-volume-notes.svg",
      "İki kaba aktarılan su. Dar kap: 100 mL; görünüşü daha uzun. Geniş kap: 100 mL; görünüşü daha yayvan.",
      "Sıvının biçimi farklı, ölçülen miktarı aynı.",
      "İki ölçüm de 100 mL"
    ],
    "9": [
      "g3-matter-two-step-tools.svg",
      "Bir karışım için üç araç. A: Elek: kum geçer, iri parçalar kalır. B: Mıknatıs: yalnız demiri çeker. C: Kâse: karışımı birlikte tutar.",
      "Önce A, sonra B",
      "A ile küçük kum alta alınır, iki iri tür kalır"
    ]
  },
  "zor": {
    "1": [
      "g3-matter-fair-sieve.svg",
      "Elek karşılaştırma planı. Deneme, Kum, Delik. A, 40 g, 2 mm. B, 40 g, 4 mm. C, 80 g, 4 mm.",
      "A ve B",
      "A ve B’de 40 g kum kullanılmış; yalnız delik boyu değişmiş"
    ],
    "3": [
      "g3-matter-drop-observation.svg",
      "Bir damlayla yapılan deneme. Kağıt: Damla yayıldı ve emildi. Plastik kart: Damla yüzeyde kaldı. Metal kart: Damla yüzeyde kaldı.",
      "Plastik kart bir damlayı içine çekmedi.",
      "Damlanın yüzeyde kalması bu deneyde doğrudan görüldü"
    ],
    "5": [
      "g3-matter-two-conditions.svg",
      "Üç ayırma aracının sonucu. Araç, Alta geçen, Üstte kalan. A, Su ve parçalar, Yok. B, Su, İri parçalar. C, Yok, Su ve parçalar.",
      "B",
      "Yalnız B kaydında su alta geçmiş ve iri parçalar tutulmuş"
    ],
    "7": [
      "g3-matter-same-size-separation.svg",
      "İki tür parçayla araç denemesi. Elek: Demir ve çakıl alta geçti. Mıknatıs: Yalnız demir çekildi. Kâse: İkisi de birlikte kaldı.",
      "Mıknatısla demiri al, kalan çakılı ayrı kaba koy.",
      "Elekten iki tür de geçiyor"
    ],
    "9": [
      "g3-matter-separate-and-collect.svg",
      "Karışık işlem kartları. A: Üstteki parçaları ayrı kaba al. B: Süzgeci boş kabın üstüne koy. C: Karışımı süzgece dök.",
      "B → C → A",
      "Önce süzgeç boş kabın üzerine yerleştirilir"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-matter-water-and-grains-zor-test-2.svg",
      "Alt kaptaki ölçümler. Araç, Su, Kum sayısı. A, 90 mL, 6. B, 70 mL, 0. C, 85 mL, 1.",
      "C",
      "A ve C en az 80 mL su geçirdi"
    ],
    "3": [
      "g3-matter-gravel-then-iron-zor-test-2.svg",
      "Çakıl, kum ve demir denemesi. A: Elek: Çakılı tutar; kum ve demir geçer. B: Mıknatıs: Kumdaki demiri çeker.",
      "A → B",
      "A çakılı tutarken kumu ve demiri alta geçirir"
    ],
    "4": [
      "g3-matter-settling-counts-zor-test-2.svg",
      "Bekleme ve görülen kum taneleri. 1. dakika: Su içinde 16 tane 3. dakika: Su içinde 7 tane 6. dakika: Su içinde 2 tane",
      "Bu denemede süre uzadıkça su içinde görülen tane sayısı azaldı.",
      "Sayım sırasıyla 16, 7 ve 2: her kontrolde sayı azalmış"
    ],
    "6": [
      "g3-matter-three-grain-sizes-zor-test-2.svg",
      "Karışımdaki tane boyları. Kum, İri kum, Taş. 1 mm, 3 mm, 8 mm.",
      "5 mm",
      "2 mm delikten 3 mm’lik tane geçmez"
    ],
    "8": [
      "g3-matter-compare-leaf-results-zor-test-2.svg",
      "Yaprakları ayırma denemeleri. Kayıt / araç, Başlangıç, Tutulan. 1 / A, 10 yaprak, 5 yaprak. 2 / A, 6 yaprak, 4 yaprak. 3 / B, 10 yaprak, 8 yaprak.",
      "1 ve 3",
      "1 ve 3 aynı sayıda yaprakla başlıyor"
    ],
    "9": [
      "g3-matter-repeat-filter-zor-test-2.svg",
      "Aynı karışımla üç kayıt. Kayıt, Süzgeç, Tutulan. 1, A, 9 parça. 2, A, 9 parça. 3, B, 6 parça.",
      "1 ve 2",
      "1 ve 2’de aynı A süzgeci aynı karışımla 9 parçayı tutmuş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-maddeyi-taniyalim-karistirip-ayiralim-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} matter and separation evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-matter-equal-vessels.svg','g3-matter-dissolved-or-grains.svg','g3-matter-two-conditions.svg','g3-matter-water-and-grains-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=maddeyi-taniyalim-karistirip-ayiralim&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
