import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "g3-earth-two-minerals.svg",
      "Kayaç örneklerinde taneler. Daire mineral A, üçgen mineral B. 1. örnek: 4 daire, 0 üçgen. 2. örnek: 2 daire, 2 üçgen. 3. örnek: 0 daire, 4 üçgen.",
      "Yalnız 2. örnek",
      "İkinci örnekte hem daire hem üçgen var"
    ],
    "3": [
      "g3-earth-layer-trace.svg",
      "Üç kayaç katmanı: üstte A, ortada B, altta C. Kabuk izi yalnız B katmanında işaretli.",
      "Yalnız B katmanında",
      "Kabuk izi ortadaki, B harfiyle gösterilen katmanda çizilmiş"
    ],
    "4": [
      "g3-earth-cover-stage.svg",
      "Kabuktan fosile: model kartları. A: Kabuk tortuyla örtülüyor. B: Kayaçtan örnek sergileniyor. C: Kabuk henüz tabana düşmemiş.",
      "A",
      "A’da kabuğun üstünü tortu kaplıyor"
    ],
    "6": [
      "g3-earth-museum-match.svg",
      "Müzenin örnek etiketleri. A: Granit: kuvars ve başka mineraller B: Kuvars mineral örneği C: Kayaçta korunmuş kabuk izi",
      "A",
      "A, farklı mineralleri olan granit örneğini anlatır"
    ],
    "8": [
      "g3-earth-stone-use.svg",
      "Sınıf sergisi kayıtları. A: Kuvars: mineral örneği B: Mermer: yapı kaplaması örneği C: Kabuk izi: fosil sergisi",
      "B",
      "B satırındaki mermer örneği yapı kaplaması olarak belirtilmiş"
    ],
    "9": [
      "g3-earth-simple-stages.svg",
      "Bir fosilleşme modelinin sırası. A • İlk: Kabuk tabana düşer. B • Sonra: Tortu kabuğu örter. C • Daha sonra: Kayaç içinde kabuğun izi kalır.",
      "B",
      "Kabuk önce tabana ulaşır"
    ]
  },
  "orta": {
    "0": [
      "g3-earth-same-kinds.svg",
      "Mineral işaretlerini karşılaştır. Daire mineral A, üçgen mineral B. Kayaç A: 3 daire, 1 üçgen. Kayaç B: 2 daire, 2 üçgen. Kayaç C: 0 daire, 4 üçgen.",
      "A ve B",
      "A ve B’de iki tür de görülüyor"
    ],
    "2": [
      "g3-earth-shuffled-fossil.svg",
      "Karışık fosil modeli kartları. A: Kayaçta kabuğun izi görülüyor. B: Tortu kabuğu örtüyor. C: Kabuk tabana düşüyor.",
      "C → B → A",
      "Önce kabuk tabana düşer (C), sonra tortu onu örter (B)"
    ],
    "4": [
      "g3-earth-grain-evidence.svg",
      "Kayaçların gözlem kayıtları. A • Çıplak gözle: Açık ve koyu taneler görüldü. B • Çıplak gözle: İri ve ince taneler görüldü.",
      "İkisinde de farklı görünümlü taneler kaydedilmiş.",
      "A’da açık ve koyu; B’de iri ve ince taneler var"
    ],
    "6": [
      "g3-earth-burial-role.svg",
      "Örtülme ve korunma modeli. A: Kabuk deniz tabanına düşer. B: Üstte tortu birikir. C: Tortu zamanla kayaç hâline gelir.",
      "Kabuğun üzeri örtülür ve kalıntı hemen dağılmayabilir.",
      "B’de biriken tortu kabuğu örter"
    ],
    "8": [
      "g3-earth-sample-record.svg",
      "Üç araştırma notu. A: İri taneler görüldü. B: Örneğin kodu K2. C: K2: İri taneler görüldü.",
      "C",
      "C’de hem örneği ayırt eden kod hem gözlenen özellik var"
    ],
    "9": [
      "g3-earth-trace-or-part.svg",
      "Müzedeki fosil örnekleri. A: Kayaçta korunmuş ayak izi B: Korunmuş bir diş parçası C: Korunmuş bir kabuk parçası",
      "A",
      "A bir canlının bastığı yerde kalan ayak izini gösteriyor"
    ]
  },
  "zor": {
    "1": [
      "g3-earth-matching-measures.svg",
      "Üç kayaç inceleme notu. A • Aynı büyüteç: A örneğinde iri taneler B • Aynı büyüteç: B örneğinde küçük taneler C • Gözle: C örneğinde koyu renk",
      "A ve B",
      "A ve B’de aynı büyüteçle tanelerin büyüklüğüne bakılmış"
    ],
    "5": [
      "g3-earth-surface-marks.svg",
      "Üç kayaç yüzeyindeki izler. Yüzey A: ayak izi, ayak izi. Yüzey B: ayak izi, kabuk izi. Yüzey C: kabuk izi, kabuk izi.",
      "Yüzey B",
      "B’de ayak izi ve kabuk izi birlikte işaretli"
    ],
    "9": [
      "g3-earth-missing-compaction.svg",
      "Fosil oluşumunu modellemek. İlk: Kabuk tortuyla örtülür. Aradaki aşama: ? Son: Kayaçta kabuğun izi görülür.",
      "Kabuğun üstündeki tortu tabakaları zamanla sıkışır.",
      "Tortunun zamanla sıkışması, gevşek tortudan kayaç oluşmasına giden süreci anlatır"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-earth-compare-surfaces-zor-test-2.svg",
      "Fosil izleri: üç örnek. Yüzey A: kabuk izi, ayak izi. Yüzey B: kabuk izi, ayak izi, ayak izi. Yüzey C: ayak izi, ayak izi.",
      "A ve B",
      "A ve B’de birer kabuk izi var"
    ],
    "3": [
      "g3-earth-matching-codes-zor-test-2.svg",
      "Fosil örneğinin üç kaydı. A: K7: B katmanında bulundu. B: K7: Korunmuş kabuk parçası. C: K9: Müzenin girişinde sergileniyor.",
      "A ve B",
      "A aynı K7 kodunun buluntu yerini, B ise fosilin türünü belirtir"
    ],
    "5": [
      "g3-earth-three-stage-order-zor-test-2.svg",
      "Fosil modelinin karışık kartları. A: Kabuk tabana ulaşır. B: Kayaç içindeki iz görülür. C: Kabuk tortuyla örtülür.",
      "A → C → B",
      "A’da kabuk tabana ulaşır"
    ],
    "6": [
      "g3-earth-mineral-catalogue-zor-test-2.svg",
      "Kayaçlarda kaydedilen mineraller. A: Kuvars ve feldispat B: Feldispat C: Kuvars ve kalsit",
      "Kuvars",
      "Kuvars A ve C’de yazıyor"
    ],
    "8": [
      "g3-earth-movement-evidence-zor-test-2.svg",
      "Fosil ve kayaç gözlem notları. A: Kayaçta ince taneler B: Korunmuş bir kabuk parçası C: Arka arkaya sıralanan ayak izleri",
      "C",
      "Bir sıra ayak izi canlının yüzeyde ilerlemiş olabileceğini gösterir"
    ],
    "9": [
      "g3-earth-one-and-several-zor-test-2.svg",
      "Öğretmenin iki örnek kaydı. K1: Tek mineralden oluşan örnek K2: İki mineralden oluşan örnek",
      "Tabloda hem tek mineralli hem birden çok mineralli örnek var.",
      "K1 için tek mineral, K2 için iki farklı mineral verilmiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-yer-bilimciler-is-basinda-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} geology evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-earth-layer-trace.svg','g3-earth-same-kinds.svg','g3-earth-surface-marks.svg','g3-earth-compare-surfaces-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=yer-bilimciler-is-basinda&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
