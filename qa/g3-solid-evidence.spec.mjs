import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-solid-front-top-edge.svg",
      "Bir ayrıtı seç. Bir dikdörtgen prizması. A ön yüzün ortasında. B ön yüzün üst sınırındaki düz çizginin altında. C ön sol üst köşe noktasına, D sağ arka alt köşe noktasına bağlanmış.",
      "B",
      "B, ön yüzün üst yüzle birleştiği çizginin yanındadır"
    ],
    "1": [
      "g3-solid-triangle-rotated.svg",
      "Üç kenarlı kapalı şekiller. K: 3 düz kenarlı kapalı şekil. L: iki ucu birleşmeyen açık çizgi, 3 düz parça. M: yana dönük 3 düz kenarlı kapalı şekil. N: köşesiz yuvarlak çizgi.",
      "K ve M",
      "K ve M kapalıdır ve üç düz kenarlıdır"
    ],
    "3": [
      "g3-solid-garden-outline.svg",
      "Bahçenin dört kenarı. Dikdörtgen. Üst, sağ, alt ve sol kenarlar sırasıyla 8 m, 3 m, 8 m, 3 m.",
      "22 m",
      "Çevre için üst, sağ, alt ve sol kenarın hepsini toplarız: 8 + 3 + 8 + 3 = 22 metre"
    ],
    "5": [
      "g3-solid-one-waterline.svg",
      "Ölçü kabındaki su. A kabı: 0, 100, 200, 300, 400 mL işaretleri var; su çizgisi 300 mL işaretinde.",
      "300 mL",
      "Su çizgisi 300 mL işaretiyle aynı seviyede"
    ],
    "6": [
      "g3-solid-reference-strip.svg",
      "Aynı büyüklükte kartlar. Kısa şerit üç eş kart, uzun şerit beş eş kart boyunca uzanıyor. Kartların uzunlukları aynı.",
      "2 kart",
      "Kısa şerit 3, uzun şerit 5 kart boyu"
    ],
    "8": [
      "g3-solid-same-four-sides.svg",
      "Kenarlarına göre ayır. A: 4 düz kenarlı uzun kapalı şekil. B: köşesiz yuvarlak çizgi. C: 5 düz kenarlı kapalı şekil. D: 4 düz kenarlı kapalı şekil.",
      "A ve D",
      "A ve D’nin dört düz kenarı var; kenar sayısına göre aynı gruptalar"
    ],
    "9": [
      "g3-solid-three-edges.svg",
      "Üçgen bahçe sınırı. Üçgen. Sol eğik, sağ eğik ve alttaki kenarlar sırasıyla 5 m, 4 m, 6 m.",
      "15 m",
      "Tam çevre için 5 + 4 + 6 metreyi toplarız"
    ]
  },
  "orta": {
    "0": [
      "g3-solid-solid-face-comparison.svg",
      "Küp ve üçgen prizma. Solda bütün düz yüzleri kare olan bir küp; sağda iki ucu birbirine eş üçgen olan bir prizma. Prizmada arkada kalan ayrıtlar kesik çizgili.",
      "Üçgen prizmanın üçgen biçimli yüzleri var, küpün yok.",
      "Üçgen prizmanın iki düz üçgen yüzü vardır"
    ],
    "1": [
      "g3-solid-shifted-tape.svg",
      "Cetvelin ortasından ölçüm. Karton şeridin sol ucu cetvelde 2 cm çizgisinde, sağ ucu 7 cm çizgisindedir.",
      "5 cm",
      "Şerit 2 cm işaretinde başlayıp 7 cm işaretinde bitiyor"
    ],
    "3": [
      "g3-solid-shared-not-perimeter.svg",
      "Birleşen iki kenar. K ve L, kenar uzunlukları 4 cm olan iki kare. K solda, L sağda. Ortak kenar kesik çizgili, birleşik şeklin dış sınırı düz çizgili.",
      "24 cm",
      "Yan yana iki kare, 8 cm ve 4 cm kenarlı dikdörtgen olur"
    ],
    "4": [
      "g3-solid-equal-waterline.svg",
      "İki farklı ölçü kabı. Dar kap: 0, 50, 100, 150 mL işaretleri var; su çizgisi 100 mL işaretinde. Geniş kap: 0, 150, 300, 450 mL işaretleri var; su çizgisi 150 mL işaretinde.",
      "Geniş kapta 50 mL fazla",
      "Dar kabın su çizgisi 100 mL, geniş kabınki 150 mL gösteriyor"
    ],
    "5": [
      "g3-solid-estimation-proof.svg",
      "Tahmin ve ölçümü karşılaştır. Tahminde 6 eş ataş, ölçümde aynı büyüklükte 8 ataş yan yana gösterilmiş.",
      "Tahmin ölçümden 2 ataş boyu küçük.",
      "Tahmin 6 ataş boyu, ölçüm 8 ataş boyu"
    ],
    "7": [
      "g3-solid-garden-gap.svg",
      "Sınırın bir bölümü açık. Dikdörtgen. Üst, sağ, alt ve sol kenarlar sırasıyla 9 m, 4 m, 9 m, 4 m. Üst kenarda ortada kesikli çizgiyle işaretli bir giriş var.",
      "24 m",
      "Önce çevreyi hesaplayalım: 9 + 4 + 9 + 4 = 26 metre"
    ],
    "9": [
      "g3-solid-quarter-vs-half.svg",
      "Kalan suyu miktarla karşılaştır. A kabı: 0, 100, 200, 300, 400 mL işaretleri var; su çizgisi 200 mL işaretinde. B kabı: 0, 50, 100, 150, 200 mL işaretleri var; su çizgisi 150 mL işaretinde.",
      "B kabında, 50 mL fazla",
      "A’da 200 − 50 = 150 mL kalır"
    ]
  },
  "zor": {
    "0": [
      "g3-solid-l-outline.svg",
      "Yalnız dış kenarları say. Bir santimetre kenarlı kareli alan. Boyalı L: üst sırada yan yana 3 kare, onların en solundaki karenin altında aynı sütunda 2 kare daha var.",
      "12 cm",
      "Üst ve sol dış kenarlar üçer birim; kısa dış kenarlar sırasıyla birer ve ikişer birimdir"
    ],
    "1": [
      "g3-solid-different-tick-steps.svg",
      "Her kapta ölçeğe bak. A kabı: 0, 100, 200, 300, 400 mL işaretleri var; su çizgisi 100 mL işaretinde. B kabı: 0, 50, 100, 150, 200 mL işaretleri var; su çizgisi 100 mL işaretinde.",
      "İkisi de 100 mL gösteriyor.",
      "A’da her aralık 100 mL, B’de her aralık 50 mL"
    ],
    "2": [
      "g3-solid-which-not-vertex.svg",
      "Nokta, çizgi ve yüz. Bir dikdörtgen prizması. A ön yüzün ortasında. B ön yüzün üst sınırındaki düz çizginin altında. C ön sol üst köşe noktasına, D sağ arka alt köşe noktasına bağlanmış.",
      "A, C, D",
      "A bir yüzün içindedir"
    ],
    "4": [
      "g3-solid-measure-fair.svg",
      "İki çevre tahmini. Başlıklar: Kayıt, Çevre. Aylin: 33 cm. Kerem: 29 cm. Ölçüm: 30 cm.",
      "Kerem, 1 cm",
      "Aylin’in 33 cm tahmini ölçümden 3 cm fazla"
    ],
    "6": [
      "g3-solid-find-two-groups.svg",
      "Kapalı şekilleri ayır. K: yana dönük 3 düz kenarlı kapalı şekil. L: 4 düz kenarlı uzun kapalı şekil. M: 4 düz kenarlı kapalı şekil. N: iki ucu birleşmeyen açık çizgi, 3 düz parça.",
      "L ve M",
      "L ve M kapalıdır ve dörder düz kenarı vardır"
    ],
    "8": [
      "g3-solid-two-into-one.svg",
      "İki kaptaki su. A kabı: 0, 50, 100, 150, 200 mL işaretleri var; su çizgisi 150 mL işaretinde. B kabı: 0, 100, 200, 300, 400 mL işaretleri var; su çizgisi 200 mL işaretinde.",
      "50 mL sığmaz.",
      "Görselde A 150 mL, B 200 mL gösterir"
    ],
    "9": [
      "g3-solid-perimeter-missing.svg",
      "Bir kenar ölçülmedi. Üçgen. Sol eğik, sağ eğik ve alttaki kenarlar sırasıyla 7 cm, ?, 10 cm.",
      "6 cm",
      "Bilinen kenarlar 7 ve 10 cm: toplam 17 cm"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-solid-four-corners-courtyard-zor-test-2.svg",
      "Bahçenin dış sınırı. Bir santimetre kenarlı kareli alan. İki sırada üçer kare bitişik bir 3’e 2 dikdörtgen oluşturuyor. Bir kare, ikinci sıranın en sağındaki karenin hemen altında.",
      "12 cm",
      "İlk 3’e 2 dikdörtgenin çevresi 10 cm"
    ],
    "1": [
      "g3-solid-more-water-after-topup-zor-test-2.svg",
      "İki kabın miktarları. Dar kap: 0, 50, 100, 150, 200 mL işaretleri var; su çizgisi 150 mL işaretinde. Geniş kap: 0, 100, 200, 300, 400 mL işaretleri var; su çizgisi 200 mL işaretinde.",
      "Dar kapta 50 mL fazla.",
      "Dar kabın 150 mL olan suyu 200 mL’ye çıkar"
    ],
    "2": [
      "g3-solid-rule-check-zor-test-2.svg",
      "Hangi şekil kurala uyar?. A: 5 düz kenarlı kapalı şekil. B: iki ucu birleşmeyen açık çizgi, 3 düz parça. C: yana dönük 3 düz kenarlı kapalı şekil.",
      "C",
      "A kapalı ama beş kenarlı; B üç düz çizgi içeriyor ama açık"
    ],
    "4": [
      "g3-solid-cup-checks-zor-test-2.svg",
      "Üç su tahmini. Başlıklar: Kap, Tahmin, Ölçüm. K: 150 mL: 200 mL. L: 300 mL: 280 mL. M: 400 mL: 460 mL.",
      "Hiçbiri",
      "K küçük tahmin ama fark 50 mL"
    ],
    "6": [
      "g3-solid-different-ruler-start-zor-test-2.svg",
      "İşaretler arası ölçüm. Sol uç 3 cm, sağ uç 9 cm işaretinde.",
      "Tahmin 1 cm fazla.",
      "Bitiş 9, başlangıç 3 cm’dir"
    ],
    "7": [
      "g3-solid-one-side-short-zor-test-2.svg",
      "Bahçedeki çit. Dikdörtgen. Üst, sağ, alt ve sol kenarlar sırasıyla 9 m, 4 m, 9 m, 4 m.",
      "Evet, 3 m artar.",
      "İki kısa kenar 4 + 4, seçilen uzun kenar 9 m"
    ],
    "9": [
      "g3-solid-prism-hidden-edge-zor-test-2.svg",
      "Saydam prizmanın köşeleri. Üst köşeler çevrede A, B, C, D. Alt köşeler aynı sırada E, F, G, H. H’ye ulaşan üç ayrıt kesikli. A’nın tam altında E, B’nin altında F, C’nin altında G, D’nin altında H var.",
      "D, E, G",
      "H’den yukarı çıkınca D’ye ulaşırız"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-nesnelerin-geometrisi-1-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} geometry and measurement diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-solid-one-waterline.svg','g3-solid-shifted-tape.svg','g3-solid-l-outline.svg','g3-solid-more-water-after-topup-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=nesnelerin-geometrisi-1&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
