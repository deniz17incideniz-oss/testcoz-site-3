import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-quantity2-quarter.svg",
      "Eş bölmeli kâğıt. Bir bütün: 4 eş parça, soldan 1 parça işaretli.",
      "1/4",
      "Kâğıt 4 eş parçaya ayrılmış ve 1 parça işaretli"
    ],
    "1": [
      "g3-quantity2-close-before-ten.svg",
      "Sabah atölyesi. Akrep 8 ile 9 arasında. Yelkovan 3 işaretinde.",
      "08:15",
      "Yelkovan 3’ün üstünde: 3 × 5 = 15 dakika"
    ],
    "3": [
      "g3-quantity2-clock-times.svg",
      "Kısa etkinlik süreleri. Etkinlik, Süre. Zil sesi, 6 saniye. El yıkama, 25 saniye. Oyun, 2 dakika.",
      "Oyun",
      "Oyun 2 dakika, yani 120 saniye sürüyor"
    ],
    "4": [
      "g3-quantity2-whole-and-half.svg",
      "Boyanan şeritler. A şeridi: 2 eş parça, soldan 2 parça işaretli. B şeridi: 2 eş parça, soldan 1 parça işaretli.",
      "Yalnız A",
      "A şeridinin 2 eş parçasının ikisi de boyalı: 2/2 bir bütündür"
    ],
    "5": [
      "g3-quantity2-kit-length.svg",
      "Malzeme kayıt kartı. Malzeme, Uzunluk. İp, 2 m. Şerit, 90 cm.",
      "200 cm",
      "1 metre 100 santimetredir"
    ],
    "7": [
      "g3-quantity2-exchange-coins.svg",
      "Elif’in madenî paraları. 1. sıra, 1 TL, 1 TL, 1 TL. 2. sıra, 1 TL, 1 TL, —.",
      "5 TL",
      "Kartta her biri 1 TL olan 5 madenî para var"
    ],
    "9": [
      "g3-quantity2-first-sixth.svg",
      "Bir bütünü eş aralıklara ayır. 0 ile 1 arası 6 eş aralığa ayrılmış. K noktası 0’dan sonraki 1. çizgide.",
      "1/6",
      "0 ile 1 arasında 6 eş aralık var"
    ]
  },
  "orta": {
    "0": [
      "g3-quantity2-five-eighths.svg",
      "K noktasını oku. 0 ile 1 arası 8 eş aralığa ayrılmış. K noktası 0’dan sonraki 5. çizgide.",
      "5/8",
      "0 ile 1 arasındaki 8 eş aralık paydayı verir"
    ],
    "1": [
      "g3-quantity2-after-lunch.svg",
      "Öğleden sonra prova. Akrep 3 ile 4 arasında. Yelkovan 8 işaretinde.",
      "15:40",
      "Yelkovan 8’de, yani 40 dakikayı gösteriyor"
    ],
    "2": [
      "g3-quantity2-time-estimate.svg",
      "Kâğıt katlama süreleri. Öğrenci, Tahmin, Ölçüm. Ada, 30 sn, 35 sn. Bora, 45 sn, 35 sn. Ceren, 20 sn, 35 sn.",
      "Ada",
      "Ada’nın farkı 5, Bora’nın farkı 10, Ceren’in farkı 15 saniye"
    ],
    "4": [
      "g3-quantity2-mass-labels.svg",
      "Denge oyunu etiketleri. Paket, Kütle. Büyük, 1 kg. Küçük, 250 g.",
      "4",
      "Büyük paket 1 kg, yani 1000 g"
    ],
    "5": [
      "g3-quantity2-denominator-check.svg",
      "Ayraç şeritleri. Deniz’in şeridi: 5 eş parça, soldan 2 parça işaretli. Ece’nin şeridi: 6 eş parça, soldan 2 parça işaretli.",
      "Bütünleri farklı sayıda eş parçaya ayırdılar.",
      "Deniz’in şeridinde 5, Ece’nin şeridinde 6 eş parça var"
    ],
    "7": [
      "g3-quantity2-choose-banknotes.svg",
      "Para değişim masasındaki kartlar. Kutu, Kâğıt paralar. A, 10 TL + 10 TL. B, 10 TL + 5 TL. C, 20 TL + 10 TL. D, 10 TL + 10 TL + 5 TL.",
      "D",
      "Mert’in parası 20 + 5 = 25 TL"
    ],
    "9": [
      "g3-quantity2-two-piece-length.svg",
      "Kurdele kutusunun etiketi. Parça, Uzunluk. Birinci, 1 m. İkinci, 35 cm.",
      "135 cm",
      "1 metre 100 santimetredir"
    ]
  },
  "zor": {
    "0": [
      "g3-quantity2-equal-piece-rule.svg",
      "Eş parçaları bul. A, B, C aynı uzunlukta şeritler; her birinde soldaki parça işaretli. A’nın ilk iki parçası eşit, son parçası daha geniş. B’nin üç parçası eşit. C’nin ilk parçası daha geniş, son iki parçası eşit.",
      "B",
      "B şeridinin 3 parçası da eş büyüklüktedir; işaretli parça 1/3’tür"
    ],
    "1": [
      "g3-quantity2-same-units-first.svg",
      "Ölçülen bekleme süreleri. Kayıt, Süre. A, 1 dakika 10 saniye. B, 65 saniye. C, 1 dakika 5 saniye.",
      "B ve C",
      "1 dakika 60 saniyedir"
    ],
    "2": [
      "g3-quantity2-from-two-to-nine.svg",
      "Şeridi cetvelle ölç. Cetvel 0’dan 10’a kadar. Şeridin sol ucu 2 cm, sağ ucu 9 cm işaretinde.",
      "7 cm",
      "Sol uç 2 cm, sağ uç 9 cm işaretinde"
    ],
    "4": [
      "g3-quantity2-two-kilo-tray.svg",
      "Sepetlere ayrılan kütleler. Kayıt, Kütle. Hedef, 2 kg. İlk paket, 750 g. İkinci paket, 500 g.",
      "750 g",
      "2 kg, 2000 g eder"
    ],
    "6": [
      "g3-quantity2-four-tenths.svg",
      "Bütünün hangi bölümü?. 0 ile 1 arası 10 eş aralığa ayrılmış. K noktası 0’dan sonraki 4. çizgide.",
      "Bütün 10 eş aralık; K’ya 4 aralık var.",
      "0 ve 1 arasındaki 10 eş aralık paydayı, 0’dan K’ya sayılan 4 aralık payı verir"
    ],
    "7": [
      "g3-quantity2-coin-and-note.svg",
      "Kâğıt para ve madenî paralar. Kutu, Kâğıt para, Madenî para. A, 1 tane 5 TL, 3 tane 1 TL. B, 2 tane 5 TL, 1 tane 1 TL. C, Yok, 5 tane 1 TL. D, 2 tane 5 TL, 2 tane 1 TL.",
      "D",
      "Verilen toplam 10 + 1 + 1 = 12 TL"
    ],
    "8": [
      "g3-quantity2-just-before-seven.svg",
      "Sabah gözlemi. Akrep 6 ile 7 arasında. Yelkovan 11 işaretinde.",
      "5 dakika",
      "Yelkovan 11’de olduğu için 55 dakikayı, akrep henüz 7’ye gelmediği için 6’yı okuruz"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-quantity2-same-numerator-zor-test-2.svg",
      "İki eş uzunlukta şerit. Defne’nin şeridi: 8 eş parça, soldan 3 parça işaretli. Ege’nin şeridi: 6 eş parça, soldan 3 parça işaretli.",
      "Defne 3/8; Ege 3/6",
      "İkisinde de üç parça seçildiği için paylar 3"
    ],
    "1": [
      "g3-quantity2-both-under-and-close-zor-test-2.svg",
      "Tahminle ölçümü karşılaştır. Öğrenci, Tahmin, Ölçüm. Aylin, 55 sn, 60 sn. Bora, 61 sn, 60 sn. Eren, 50 sn, 60 sn.",
      "Aylin",
      "Aylin 60 − 55 = 5 saniye eksik tahmin etmiş"
    ],
    "3": [
      "g3-quantity2-exchange-at-least-one-coin-zor-test-2.svg",
      "Para değişim seçenekleri. Kutu, Kâğıt para, Madenî para. A, 2 tane 10 TL, 3 tane 1 TL. B, 1 tane 20 TL, 5 tane 1 TL. C, 20 TL + 5 TL, Yok.",
      "B",
      "Başlangıç değeri 25 TL’dir"
    ],
    "4": [
      "g3-quantity2-evening-digital-zor-test-2.svg",
      "Akşam gösterimi. Akrep 7 ile 8 arasında. Yelkovan 5 işaretinde.",
      "19:25",
      "Yelkovan 5’te, yani 25"
    ],
    "5": [
      "g3-quantity2-compare-measurement-zor-test-2.svg",
      "İkinci cetvel kaydı. Cetvel 0’dan 10’a kadar. Şeridin sol ucu 3 cm, sağ ucu 9 cm işaretinde.",
      "Tahmini 2 cm fazla.",
      "Şerit 3 cm çizgisinde başlayıp 9 cm çizgisinde bitiyor: 9 − 3 = 6 cm"
    ],
    "7": [
      "g3-quantity2-read-leftover-zor-test-2.svg",
      "Yolun bir bölümü. 0 ile 1 arası 8 eş aralığa ayrılmış. K noktası 0’dan sonraki 3. çizgide.",
      "5/8",
      "Bütün 8 eş aralık"
    ],
    "9": [
      "g3-quantity2-bridge-lengths-zor-test-2.svg",
      "Ölçüm kartı. Şerit, Uzunluk. A, 175 cm. B, 1 m 80 cm. C, 2 m.",
      "B",
      "A 175 cm ile alt sınırın altında"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-sayilar-ve-nicelikler-2-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} quantity and measurement evidence are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-quantity2-close-before-ten.svg','g3-quantity2-time-estimate.svg','g3-quantity2-equal-piece-rule.svg','g3-quantity2-exchange-at-least-one-coin-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=sayilar-ve-nicelikler-2&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
