import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "g3-motion-fixed-marker.svg",
      "Araba ve sabit direk. Birer saniye aralıklı konumlar: 0. saniyede 0. işaret, 1. saniyede 2. işaret, 2. saniyede 4. işaret, 3. saniyede 6. işaret. Sabit direk 4. işarette.",
      "0. ile 1. ve 1. ile 2. saniye arasında",
      "Direk 4"
    ],
    "3": [
      "g3-motion-start-motion.svg",
      "Üç düğmenin denenmesi. A: Önce duruyor; sonra ilerliyor. B: Önce duruyor; sonra duruyor. C: Önce ilerliyor; sonra duruyor.",
      "A",
      "A’da tren önce duruyor, sonra ilerliyor"
    ],
    "4": [
      "g3-motion-two-directions.svg",
      "İki anda topun gittiği yön. Önce ok sağa, sonra ok sola bakıyor.",
      "Hareketin yönü değişti.",
      "İlk ok sağa, ikinci ok sola bakıyor"
    ],
    "6": [
      "g3-motion-three-position-notes.svg",
      "Zemindeki işaretlere göre konum. A: Kalemlik: Önce 1, sonra 1. B: Kutu: Önce 2, sonra 5. C: Oyun taşı: Önce 4, sonra 4.",
      "B",
      "A ve C’de nesneler önce ve sonra aynı işarette"
    ],
    "8": [
      "g3-motion-read-position.svg",
      "Oyuncak trenin yol kaydı. Birer saniye aralıklı konumlar: 0. saniyede 1. işaret, 1. saniyede 3. işaret, 2. saniyede 5. işaret, 3. saniyede 7. işaret.",
      "1. saniye",
      "3"
    ],
    "9": [
      "g3-motion-toward-or-away.svg",
      "Bir öğrencinin üç hareketi. A: Oyuncak aracı kendinden uzaklaştırır. B: Kurdeleyi kendine doğru alır. C: Kapağı kendinden öteye iter.",
      "B",
      "Vagon öğrenciye doğru hareket ediyor"
    ]
  },
  "orta": {
    "1": [
      "g3-motion-farther-each-second.svg",
      "Birer saniyelik araba kaydı. Birer saniye aralıklı konumlar: 0. saniyede 0. işaret, 1. saniyede 1. işaret, 2. saniyede 3. işaret, 3. saniyede 6. işaret.",
      "2. ve 3. saniye arasında",
      "Sırayla 1, 2 ve 3 birim ilerlemiş"
    ],
    "2": [
      "g3-motion-fair-push.svg",
      "Bir oyuncakla üç deneme. A: Sert zemin; hafif itme. B: Sert zemin; daha güçlü itme. C: Halı; daha güçlü itme.",
      "A ve B",
      "A ve B’de oyuncak ve zemin aynı, itme farklı"
    ],
    "4": [
      "g3-motion-predict-next-mark.svg",
      "Vagonun görüldüğü yerler. Birer saniye aralıklı konumlar: 0. saniyede 1. işaret, 1. saniyede 3. işaret, 2. saniyede 5. işaret.",
      "7. işarette",
      "Vagon her saniyede iki işaret ilerledi"
    ],
    "5": [
      "g3-motion-equal-time-distance.svg",
      "İki oyuncak aracın ölçümü. Araç X: 2 saniyede 24 cm Araç Y: 2 saniyede 16 cm",
      "Y eşit sürede X’ten 8 cm daha az ilerledi.",
      "İki süre de 2 saniye; X 24 cm, Y 16 cm ilerledi"
    ],
    "7": [
      "g3-motion-sponge-clay.svg",
      "İki malzemenin üç görünüşü. Sünger: önce kalın, basıldığında ince, bırakınca tekrar kalın. Kil: önce kalın, basıldığında ince, bırakınca ince kalıyor.",
      "Yalnız sünger",
      "Süngerin önceki ve bırakıldıktan sonraki görünümleri aynı"
    ],
    "8": [
      "g3-motion-same-later-intervals.svg",
      "Arabanın dört zaman işareti. Birer saniye aralıklı konumlar: 0. saniyede 0. işaret, 1. saniyede 3. işaret, 2. saniyede 5. işaret, 3. saniyede 7. işaret.",
      "1–2 ile 2–3. saniye aralıkları",
      "Araba önce 3 birim, sonra 2 ve 2 birim ilerlemiş"
    ]
  },
  "zor": {
    "0": [
      "g3-motion-overtake.svg",
      "İki vagonun konum kayıtları. Konumlar birer saniye arayla: A: 0, 4, 6. B: 0, 3, 7.",
      "Yalnız 2. saniyede",
      "0"
    ],
    "2": [
      "g3-motion-direction-and-distance.svg",
      "Eşit süreli top kayıtları. Top, İlk aralık, Sonraki aralık. A, Sağa 6 birim, Sağa 3 birim. B, Sağa 6 birim, Sola 3 birim. C, Sağa 4 birim, Sola 4 birim.",
      "B",
      "B önce sağa 6, sonra sola 3 birim gitmiş"
    ],
    "3": [
      "g3-motion-after-the-push.svg",
      "Oyun hamurunun üç kaydı. A: Önce: Yüzeyi düz. B: El basarken: Ortası çukur. C: El kalktıktan sonra: Ortası hâlâ çukur.",
      "A ve C",
      "İlk görünüş başlangıçtır"
    ],
    "4": [
      "g3-motion-predict-from-last.svg",
      "Bir vagonun zaman çizelgesi. 2. saniye: 5. yol işareti 3. saniye: 7. yol işareti 4. saniye: ?",
      "9",
      "2"
    ],
    "6": [
      "g3-motion-compare-intervals.svg",
      "A ve B: üç konum. Konumlar birer saniye arayla: A: 1, 4, 7. B: 1, 5, 7.",
      "A’nın aralıkları eşit, B’nin ikinci aralığı daha kısa.",
      "A’nın yolu 3 ve 3 birim"
    ],
    "8": [
      "g3-motion-returning-car.svg",
      "Yol işaretleri soldan sağa artar. Araç, 0, 1 ve 2. sn, Üç konum. A, Sırayla, 0 → 2 → 4. B, Sırayla, 0 → 4 → 3. C, Sırayla, 1 → 2 → 5.",
      "B",
      "B önce 0’dan 4’e, sonra 4’ten 3’e gitmiş; ikinci bölümde daha küçük işarete, yani sola dönmüş"
    ]
  },
  "zor-test-2": {
    "1": [
      "3-sinif-fen-bilimleri-hareketi-kesfediyorum-zor-test-2-soru-2.svg",
      "İki oyuncak vagon düzeneği. A: Ece sağda, vagona bağlı gergin ipi sağa, kendine doğru çekiyor. B: Ece solda, eliyle vagonu sağa, kendinden uzağa itiyor.",
      "Vagon sağa gider ve Ece kendine doğru çeker.",
      "A’da gergin ip vagonu Ece’nin bulunduğu sağ tarafa doğru çeker"
    ],
    "2": [
      "g3-motion-repeat-stopping-zor-test-2.svg",
      "İki zeminde durma uzaklığı. Zemin, İlk ölçüm, İkinci ölçüm. A, 28 cm, 26 cm. B, 17 cm, 20 cm.",
      "A’da araç ikinci denemede de B’den daha uzakta durmuş.",
      "İlk ölçümde A 28, B 17 cm; ikinci ölçümde A 26, B 20 cm"
    ],
    "4": [
      "g3-motion-shape-persistence-zor-test-2.svg",
      "Bastırma ve bırakma kayıtları. Örnek, İlk → baskı, Bırakınca. A, Yuvarlak → yassı, Yassı. B, Yuvarlak → yassı, Yuvarlak. C, Yuvarlak → yuvarlak, Yuvarlak.",
      "B",
      "B’nin ilk ve son görünüşü yuvarlak; baskı sırasında yassı"
    ],
    "6": [
      "g3-motion-shortest-interval-zor-test-2.svg",
      "Bir vagonun dört konumu. Birer saniye aralıklı konumlar: 0. saniyede 0. işaret, 1. saniyede 4. işaret, 2. saniyede 7. işaret, 3. saniyede 8. işaret.",
      "2. ve 3. saniye",
      "Sırasıyla 4, 3 ve 1 birim ilerlemiş"
    ],
    "8": [
      "g3-motion-same-finish-time-zor-test-2.svg",
      "İki yolun bitiş kayıtları. Oyuncak, Süre, Alınan yol. A, 3 saniye, 6 birim. B, 3 saniye, 4 birim.",
      "İkisi de 3 saniyede bitirdi; A 6, B 4 birim gitti.",
      "Tablo iki bitiş süresinin de 3 saniye olduğunu gösteriyor"
    ],
    "9": [
      "g3-motion-two-force-effects-zor-test-2.svg",
      "Yumuşak topla üç deneme. A: Top dönüp ilerliyor; şekli aynı. B: Top duruyor; şekli aynı. C: Top dururken top yassılaşıyor.",
      "C",
      "C’de top duruyor ve minderle temas ettiği sırada yassılaşıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-hareketi-kesfediyorum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} motion and force evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-motion-fixed-marker.svg','g3-motion-sponge-clay.svg','g3-motion-overtake.svg','3-sinif-fen-bilimleri-hareketi-kesfediyorum-zor-test-2-soru-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=hareketi-kesfediyorum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
