import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-operations-missing-part.svg",
      "Ödünç alınan ve rafta kalan. Üstte toplam 46. Alttaki iki parçadan soldakinde Rafta: 31, sağdakinde soru işareti var.",
      "15",
      "46 kitabın 31’i rafta kalmış"
    ],
    "1": [
      "g3-operations-three-equal-trays.svg",
      "Kurabiye tepsileri. 3 sıra var. Her sırada 5 nokta.",
      "5 + 5 + 5",
      "3 tepsinin her birinde 5 kurabiye var"
    ],
    "3": [
      "g3-operations-rounded-addends.svg",
      "Kütüphane sayımı. Grup, Kitap sayısı. Öykü, 39. Şiir, 22.",
      "40 + 20",
      "39 en yakın onluğa yuvarlanınca 40, 22 yuvarlanınca 20 olur"
    ],
    "4": [
      "g3-operations-game-rules.svg",
      "Puan değiştirme kartı. Adım, İşlem. 1, 12 puanla başla. 2, 8 puan ekle. 3, 5 puan çıkar.",
      "15",
      "12 ile başla ve 8 ekle: 20"
    ],
    "6": [
      "g3-operations-equal-bags.svg",
      "Boncuk torbaları. 4 sıra var. Her sırada 6 nokta.",
      "24 ÷ 6",
      "Bir torbada 6 nokta var"
    ],
    "7": [
      "g3-operations-equal-sums.svg",
      "İki tarafı karşılaştır. Sol taraf, Sağ taraf. 18 + 7, 20 + ?.",
      "5",
      "Sol taraf 18 + 7 = 25"
    ],
    "9": [
      "g3-operations-check-estimate.svg",
      "Zihinden işlem kontrolü. İşlem, 68 − 29. Tahmin, 70 − 30 = 40. Kesin sonuç, ?.",
      "68’den 30 çıkar, sonra 1 ekle.",
      "29 yerine 30 çıkarırsak 1 fazla çıkarmış oluruz"
    ]
  },
  "orta": {
    "0": [
      "g3-operations-opposite-changes.svg",
      "Toplama kartları. Kart, İşlem. İlk, 47 + 16. Son, 50 + 13.",
      "İkinci sayıdan 3 çıkarılmış.",
      "İlk toplanan 3 arttı"
    ],
    "1": [
      "g3-operations-tray-and-remainder.svg",
      "Kalemlerin kutulara yerleşimi. 4 sıra var. Her sırada 5 nokta. Sıraların dışında 3 nokta var.",
      "23 ÷ 5: bölüm 4, kalan 3",
      "Dört dolu kutuda 4 × 5 = 20 kalem var"
    ],
    "2": [
      "g3-operations-follow-in-order.svg",
      "Atölye yönergesi. Sıra, Yapılacak iş. 1, 4 kutu hazırla. 2, Kutu başına 6 taş. 3, 4 taşı geri al.",
      "20",
      "Dört kutuya altışar taş koymak 4 × 6 = 24 taş eder"
    ],
    "3": [
      "g3-operations-problem-labels.svg",
      "Etkinlik kayıt kartı. Etiket, Sayı. Toplam öğrenci, 48. Eş grup, 6. Her grupta, ?.",
      "48 öğrenci 6 eş gruba ayrılırsa her grupta kaç öğrenci olur?",
      "48 öğrenci biliniyor, 6 grubun her birindeki öğrenci sayısı bilinmiyor"
    ],
    "5": [
      "g3-operations-book-total.svg",
      "Sınıflara giden ve kalan. Üstte toplam 138. Alttaki iki parçadan soldakinde Giden: 59, sağdakinde soru işareti var.",
      "59 + 79 = 138",
      "Bilinmeyen parça 138 − 59 = 79"
    ],
    "6": [
      "g3-operations-distance-from-estimate.svg",
      "Sayım kontrol tablosu. Tahmin, 270. Kesin toplam, 264. Fark, ?.",
      "6 fazla",
      "270, 264’ten büyüktür"
    ],
    "8": [
      "g3-operations-choose-the-record.svg",
      "Paylaştırma defteri. Not, İşlem. A, 5 × 7 + 2. B, 5 × 7 − 2. C, 7 + 5 + 2.",
      "A",
      "Beş tabak 5 × 7 = 35 çörek eder"
    ]
  },
  "zor": {
    "0": [
      "g3-operations-seat-limit.svg",
      "Gezi hazırlığı. Kayıt, Sayı. Öğrenci, 47. Servisteki yer, 8.",
      "6",
      "47 ÷ 8 sonucunda 5 tam servis dolar, 7 öğrenci kalır"
    ],
    "1": [
      "g3-operations-balanced-cards.svg",
      "Eşitlik kartları. Kart, İşlem. Sol, 9 × 6. Sağ, ? + 18.",
      "36",
      "Sol kart 9 × 6 = 54"
    ],
    "2": [
      "g3-operations-shipment-log.svg",
      "Kutu kayıt çizelgesi. Kayıt, Adet. Sabah, 146. Öğlen eklenen, 58. Hasarlı ayrılan, 27.",
      "177",
      "Önce eklenenler sayıyı artırır: 146 + 58 = 204"
    ],
    "4": [
      "g3-operations-seeds-repacked.svg",
      "Dörderli tohum paketleri. 5 sıra var. Her sırada 4 nokta. Sıraların dışında 3 nokta var.",
      "7",
      "Beş dörderli pakette 20, dışında 3 tohum var; toplam 23"
    ],
    "6": [
      "g3-operations-multiply-from-ten.svg",
      "Zihinden işlem kartı. Hedef, 7 × 19. İlk adım, 7 × 20 = 140. Düzeltme, ?.",
      "140’tan 7 çıkar.",
      "20 yerine 19’la çarpıyoruz"
    ],
    "7": [
      "g3-operations-shortest-method.svg",
      "İki çözüm yolu. Yol, İlk işlem. A, 18 × 4. B, 4 × 20.",
      "80’den 8 çıkarır.",
      "B yolu önce dört kutuyu yirmişer sayar: 80"
    ],
    "9": [
      "g3-operations-opposite-from-total.svg",
      "Toplanan kitabın iki kaynağı. Üstte toplam 305. Alttaki iki parçadan soldakinde Evden: 178, sağdakinde soru işareti var.",
      "178 + 127 = 305",
      "Okuldan gelen 305 − 178 = 127 kitaptır"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-operations-complete-or-all-zor-test-2.svg",
      "Eş grup kuralı. Kayıt, Sayı. Nesne, 38. Bir kutuya, 6.",
      "7",
      "38 ÷ 6 sonucunda 6 kutuya 36 nesne sığar"
    ],
    "1": [
      "g3-operations-same-sum-new-card-zor-test-2.svg",
      "Kitap sayısı kartları. Kart, İşlem. A, 74 + 28. B, 70 + ?.",
      "32",
      "A’da 74 + 28 = 102"
    ],
    "3": [
      "g3-operations-follow-steps-zor-test-2.svg",
      "Oyun yönergesi. Adım, İşlem. 1, 18 ile başla. 2, 3 ile çarp. 3, 6 çıkar. 4, 8’e böl.",
      "6",
      "18 × 3 = 54"
    ],
    "4": [
      "g3-operations-remainder-stories-zor-test-2.svg",
      "İşlemi bir öyküyle eşleştir. Toplam, 35 nesne. Her pakete, 6 nesne. Tam paket, 5. Dışarıda, 5 nesne.",
      "35 nesneden 6’şarlı tam paket yapılırsa kaç paket olur ve kaç nesne kalır?",
      "Kayıtta paket sayısı, pakete düşen sayı ve kalan birlikte veriliyor"
    ],
    "5": [
      "g3-operations-rows-and-pieces-zor-test-2.svg",
      "Eş tepsiler ve kalanlar. 6 sıra var. Her sırada 4 nokta. Sıraların dışında 2 nokta var.",
      "6 × 4 + 2",
      "Altı tepsinin her birinde dört kurabiye olduğu için 6 × 4 = 24"
    ],
    "7": [
      "g3-operations-closest-cart-zor-test-2.svg",
      "Taşıma kayıtları. Kayıt, Sayı. Gerçek toplam, 183. Ece’nin tahmini, 180. Arda’nın tahmini, 190.",
      "Ece, 3",
      "Ece’nin tahmini 183 − 180 = 3 eksik"
    ],
    "9": [
      "g3-operations-does-not-change-zor-test-2.svg",
      "İki takımın toplamı: ilk kayıt. Üstte toplam 124. Alttaki iki parçadan soldakinde Mavi: 67, sağdakinde soru işareti var.",
      "63 ve 61",
      "İlk kırmızı takımın sayısı 124 − 67 = 57"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-islemlerden-cebirsel-dusunmeye-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} operation reasoning diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-operations-three-equal-trays.svg','g3-solid-shifted-tape.svg','g3-operations-seat-limit.svg','g3-operations-equal-sums.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=islemlerden-cebirsel-dusunmeye&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
