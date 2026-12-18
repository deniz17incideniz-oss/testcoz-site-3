import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-number1-zero-ten.svg",
      "Basamak modeli. Bir sayı: yüzler sütununda 3, onlar sütununda 0, birler sütununda 5 pul var.",
      "305",
      "Üç yüzlük 300, hiç onluk 0, beş birlik 5 eder"
    ],
    "1": [
      "g3-number1-round-ten.svg",
      "En yakın onluğu bul. Eş aralıklı çizgiler soldan sağa: 240, 242, 244, 246, 248, 250. K noktası soldan 4. işaretin üzerinde.",
      "250",
      "K, 246 sayısında"
    ],
    "3": [
      "g3-number1-ordered-number-cards.svg",
      "Kartları sıralama. Kart, Sayı. A, 465. B, 456. C, 405.",
      "C → B → A",
      "405 en küçük sayıdır"
    ],
    "4": [
      "g3-number1-odd-even-pair.svg",
      "Noktaları ikili gruplandır. A: 4 ikili grup, dışarıda nokta yok. B: 3 ikili grup ve tek başına bir nokta. C: 3 ikili grup, dışarıda nokta yok.",
      "B grubunda 7",
      "B’de üç ikili grup ve bir eşleşmeyen nokta var"
    ],
    "5": [
      "g3-number1-growing-by-three.svg",
      "Karelerden oluşan örüntü. 1. adımda 3 kare var. 2. adımda 6 kare var. 3. adımda 9 kare var. 4. adım eksik.",
      "12",
      "İlk üç adımda 3, 6, 9 kare var"
    ],
    "7": [
      "g3-number1-skip-six-count.svg",
      "Ritmik sayma panosu. Sıra, Sayı. 1, 18. 2, 24. 3, ?. 4, 36.",
      "30",
      "18’den 24’e 6 artarak gelinmiş"
    ],
    "9": [
      "g3-number1-sample-ten-group.svg",
      "Dört örnek bölge. 1. bölgede 10 nokta. 2. bölgede 9 nokta. 3. bölgede 11 nokta. 4. bölgede 10 nokta.",
      "40",
      "Bir bölgedeki noktalar yaklaşık 10 ve diğerleri de benzer"
    ]
  },
  "orta": {
    "0": [
      "g3-number1-regrouped-place.svg",
      "Farklı basamak modelleri. A modeli: yüzler sütununda 2, onlar sütununda 4, birler sütununda 3 pul var. B modeli: yüzler sütununda 2, onlar sütununda 3, birler sütununda 4 pul var.",
      "A, B’den büyüktür.",
      "A 243, B 234’tür"
    ],
    "1": [
      "g3-number1-two-odds-merge.svg",
      "İki tek sayının modeli. A: 2 ikili grup ve tek başına bir nokta. B: 3 ikili grup ve tek başına bir nokta.",
      "Her nokta eşleşir, toplam çift olur.",
      "A’da 5, B’de 7 nokta vardır"
    ],
    "2": [
      "g3-number1-round-hundred.svg",
      "Yüzlükler arasında. Eş aralıklı çizgiler soldan sağa: 500, 520, 540, 560, 580, 600. K noktası soldan 4. işaretin üzerinde.",
      "600’e 40 birim",
      "Çizgiler yirmişer artıyor"
    ],
    "3": [
      "g3-number1-backward-nine.svg",
      "Geriye ritmik sayma. Sıra, Sayı. 1, 81. 2, 72. 3, ?. 4, 54.",
      "63",
      "81’den 72’ye dokuz eksilerek geçilir"
    ],
    "5": [
      "g3-number1-grow-two.svg",
      "Şekil adımlarında kareler. 1. adımda 4 kare var. 2. adımda 6 kare var. 3. adım eksik. 4. adımda 10 kare var.",
      "8",
      "İlk adımdan ikinciye 2 kare eklenmiş"
    ],
    "7": [
      "g3-number1-compare-hundreds-first.svg",
      "Üç sayı kartı. Kart, Sayı. P, 578. R, 587. S, 605.",
      "R ve S",
      "578, 580’den küçüktür"
    ],
    "8": [
      "g3-number1-sample-twenty-group.svg",
      "Benzer noktaların beş bölgesi. 1. bölgede 19 nokta. 2. bölgede 20 nokta. 3. bölgede 21 nokta. 4. bölgede 19 nokta. 5. bölgede 20 nokta.",
      "100",
      "2"
    ]
  },
  "zor": {
    "0": [
      "g3-number1-two-roundings.svg",
      "Yüzlükler arasında işaret. Eş aralıklı çizgiler soldan sağa: 600, 620, 640, 660, 680, 700. K noktası soldan 3. işaretin üzerinde.",
      "640 ve 600",
      "K 640 sayısındadır"
    ],
    "1": [
      "g3-number1-odd-plus-even.svg",
      "Birleştirilecek gruplar. A: 4 ikili grup ve tek başına bir nokta. B: 3 ikili grup, dışarıda nokta yok.",
      "Bir nokta tek başına kalır.",
      "A’da 4 çift ve 1 tek nokta, B’de 3 çift var"
    ],
    "2": [
      "g3-number1-value-same-digit.svg",
      "Sayı kartları. Kart, Sayı. A, 475. B, 547. C, 754.",
      "C",
      "475’te 7, onlar basamağında ve değeri 70"
    ],
    "4": [
      "g3-number1-sample-six-regions.svg",
      "Altı kutuda noktalar. 1. bölgede 15 nokta. 2. bölgede 14 nokta. 3. bölgede 16 nokta. 4. bölgede 15 nokta. 5. bölgede 14 nokta. 6. bölgede 15 nokta.",
      "90",
      "Örnek kutuda yaklaşık 15 nokta bulunur"
    ],
    "5": [
      "g3-number1-backward-six.svg",
      "Geriye doğru sayı yolu. Soldan sağa, oklarla bağlı kutular: 54, 48, ?, 36, 30.",
      "42",
      "54’ten 48’e 6 azalmış"
    ],
    "6": [
      "g3-number1-growing-difference.svg",
      "Büyüyen kare örüntüsü. 1. adımda 2 kare var. 2. adımda 4 kare var. 3. adımda 7 kare var. 4. adımda 11 kare var.",
      "16",
      "1’den 2’ye iki, 2’den 3’e üç, 3’ten 4’e dört kare eklenmiş"
    ],
    "8": [
      "g3-number1-three-rounding-cards.svg",
      "Üç sayı kartı. Kart, Sayı. K, 349. L, 351. M, 354.",
      "L ve M",
      "349, 300’e daha yakındır"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-number1-two-number-constraints-zor-test-2.svg",
      "Aday sayı kartları. Kart, Sayı. A, 348. B, 351. C, 355.",
      "B",
      "348 en yakın yüzlüğe 300 olur"
    ],
    "1": [
      "g3-number1-count-eight-back-zor-test-2.svg",
      "Geriye sekizer say. Soldan sağa, oklarla bağlı kutular: 72, 64, 56, ?, 40.",
      "48",
      "72’den 64’e, 64’ten 56’ya sekizer azalmış"
    ],
    "2": [
      "3-sinif-matematik-sayilar-ve-nicelikler-1-zor-test-2-soru-3.svg",
      "Üç basamaklı sayı. Başlangıç: yüzler sütununda 4, onlar sütununda 0, birler sütununda 7 pul var.",
      "907",
      "Başlangıçta 407 görülür"
    ],
    "3": [
      "3-sinif-matematik-sayilar-ve-nicelikler-1-zor-test-2-soru-4.svg",
      "Kütüphane kayıt kartı. Raf, Kitap sayısı. K, Sekiz yüz on iki. L, 8 yüzlük + 2 onluk. M, 800 + 4.",
      "L, K, M",
      "K: 812, L: 8 yüzlük ve 2 onluk yani 820, M: 804"
    ],
    "5": [
      "g3-number1-infer-next-shape-zor-test-2.svg",
      "Kare örüntüsü. 1. adımda 4 kare var. 2. adımda 8 kare var. 3. adımda 12 kare var. 4. adım eksik.",
      "16",
      "Sırasıyla 4, 8, 12 kare var"
    ],
    "7": [
      "g3-number1-one-digit-rule-zor-test-2.svg",
      "Üç sayı adayı. Kart, Sayı. A, 443. B, 453. C, 463.",
      "A",
      "Üç kartta yüzler 4, birler 3"
    ],
    "9": [
      "g3-number1-sample-five-areas-zor-test-2.svg",
      "Benzer beş noktacık alanı. 1. bölgede 14 nokta. 2. bölgede 16 nokta. 3. bölgede 15 nokta. 4. bölgede 14 nokta. 5. bölgede 15 nokta.",
      "75",
      "Her bölge yaklaşık 15 nokta içeriyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-sayilar-ve-nicelikler-1-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} number representation diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-number1-zero-ten.svg','g3-solid-shifted-tape.svg','g3-number1-growing-difference.svg','3-sinif-matematik-sayilar-ve-nicelikler-1-zor-test-2-soru-3.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=sayilar-ve-nicelikler-1&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
