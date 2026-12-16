import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-2.svg",
      "A • İzlemeden önce: Rüzgâr birazdan başlayabilir. B • Ağaca bakarken: Yapraklar sağa sola hareket etti. C • Kişisel düşünce: Bu ağaç bahçenin en güzeli.",
      "B notu",
      "B’de yaprakların hareket ettiği görülmüş"
    ],
    "2": [
      "g3-discovery-sparrow-bars.svg",
      "Eşit süreli gözlemlerde pazartesi 3, salı 5, çarşamba 4 serçe görüldü. Her kutu bir serçeyi gösteriyor.",
      "Salı",
      "Görselde pazartesi 3, salı 5, çarşamba 4 serçe var"
    ],
    "4": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-5.svg",
      "A: Aynı yere şimdi ve bir saat sonra bakıp genişliği ölçmek B: Şimdi iki farklı birikintiye bakmak C: Yalnız bir saat sonra bakmak",
      "A planı",
      "A aynı birikintiyi iki farklı zamanda izler"
    ],
    "6": [
      "g3-discovery-researcher-notes.svg",
      "Deniz kıyısını inceleyen: Gördüğü canlıları tarih atıp yazıyor. Gökyüzünü inceleyen: Bulutları tarih atıp çiziyor.",
      "İkisi de gözlemlerini tarih yazarak kaydediyor.",
      "Biri deniz kıyısını, diğeri gökyüzünü inceliyor"
    ],
    "7": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-8.svg",
      "Yaprağın sap ucu cetvelde 0’a, öteki ucu 6’ya hizalı. Cetvel santimetre (cm) gösteriyor.",
      "6 cm",
      "Sap ucu sıfırda, öteki uç altıda"
    ],
    "8": [
      "g3-discovery-stone-temperature.svg",
      "A: Güneşteki taş: 23 derece B: Gölgedeki taş: 8 cm uzunluk C: Gölgedeki taş: 17 derece",
      "A ve C",
      "A ve C aynı anda alınan sıcaklık ölçümleridir"
    ],
    "9": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-kolay-test-1-soru-10.svg",
      "A: 7 santimetre. B: Masadaki tüy 7 santimetre. C: Masadaki tüyü ölçtüm.",
      "B kartı",
      "B hem neyin ölçüldüğünü hem sayıyı ve birimi veriyor"
    ]
  },
  "orta": {
    "0": [
      "g3-discovery-wind-sample.svg",
      "A • Oyun alanı: Şerit doğuya döndü: → B • Bahçe girişi: Şerit batıya döndü: ←",
      "A şeridi doğuya, B şeridi batıya döndü.",
      "A’da yön oku doğuyu, B’de batıyı gösteriyor"
    ],
    "1": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-2.svg",
      "A • Soru: Hangi kumaş suyu daha hızlı emer? B • Beklenti: Çizgili kumaş daha hızlı olabilir. C • Kronometre kaydı: Çizgili 8 sn, düz 5 sn.",
      "C kartı",
      "A soruyu, B deneyden önceki tahmini verir"
    ],
    "2": [
      "g3-discovery-paper-bridges.svg",
      "Düz kâğıt köprü 2 küp, katlı kâğıt köprü 4 küp taşıdı. İki köprü de eşit aralıklı desteklerin üzerinde.",
      "Katlı kâğıt, bu denemede 2 küp daha çok taşıdı.",
      "Katlı kâğıt 4, düz kâğıt 2 küp taşıdı"
    ],
    "3": [
      "g3-discovery-missing-entry.svg",
      "1. gün • 09.00: 17 °C 2. gün • 09.00: … 3. gün • 09.00: 19 °C",
      "Ölçüm kaydı yok.",
      "İkinci günün değeri tabloda yok"
    ],
    "4": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-5.svg",
      "A: Düz kanal, 1 bardak su B: Düz kanal, 2 bardak su C: Eğimli kanal, 2 bardak su",
      "A ve B",
      "A ve B’de kanal düz; verilen su 1 bardaktan 2 bardağa çıkmış"
    ],
    "7": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-8.svg",
      "Gerçek bahçe: Yağmur miktarı ölçülmedi. Küçük model: Eğim ve akış yönü gösterildi.",
      "Akış yönünü gösterebilir ama gerçek bahçedeki su miktarını söylemez.",
      "Maket, eğimi ve yönü gösteriyor"
    ],
    "9": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-orta-test-1-soru-10.svg",
      "Fidan grubu: Boyu cetvelle yeniden ölçtü. Parkur grubu: Süreyi saatle yeniden ölçtü.",
      "Farklı konularda çalışan kişiler sonuçlarını yeniden kontrol edebilir.",
      "Biri boyu, diğeri zamanı ölçüyor"
    ]
  },
  "zor": {
    "1": [
      "g3-discovery-ramp-pair.svg",
      "A: Mavi araba, düz zemin 10 cm rampa B: Mavi araba, düz zemin 20 cm rampa C: Kırmızı araba, düz zemin 20 cm rampa",
      "A ve B",
      "A ve B’de araba ile zemin aynı"
    ],
    "5": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-zor-test-1-soru-6.svg",
      "1. gözlem: Gölge 2 karoyu kapladı. 2. gözlem: Gölge 2 karoyu kapladı. 3. gözlem: Gölge 4 karoyu kapladı.",
      "Hepsini saklayıp ölçüm sırasında neyin değiştiğini kontrol etmek",
      "İlk iki kayıtta 2, üçüncüde 4 karo var"
    ],
    "9": [
      "3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-zor-test-1-soru-10.svg",
      "İzleri inceleyen araştırmacı: Yeni bir izle çizimini düzeltti. Gölgeyi inceleyen araştırmacı: Yeni ölçümle açıklamasını değiştirdi.",
      "İkisi de karşılarına çıkan yeni kanıtla ilk açıklamalarını gözden geçirmiş.",
      "Biri izlerin, diğeri gölgenin değişimini inceliyor"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-discovery-equal-time-zor-test-2.svg",
      "A • Sabah: 5 dakikada 2 ziyaret B • Öğlen: 5 dakikada 4 ziyaret C • Akşam: 10 dakikada 5 ziyaret",
      "A ve B",
      "A ve B aynı yerde yapılan beşer dakikalık gözlemleri gösterir"
    ],
    "4": [
      "g3-discovery-three-readings-zor-test-2.svg",
      "A grubu: 12 cm B grubu: 12 cm C grubu: 15 cm",
      "Ölçümler 12, 12 ve 15 cm; son ölçümün neden farklı olduğu kontrol edilmeli.",
      "A ve B’nin kaydı 12 cm, C’ninki 15 cm"
    ],
    "5": [
      "g3-discovery-model-limits-zor-test-2.svg",
      "Gözlenen: Üflenince kâğıt kanatlar döndü. Modelde olmayan: Elektrik üretimi",
      "Gerçek türbin bir günde ne kadar elektrik üretir?",
      "Modelde kanatların dönmesi izlenebilir"
    ],
    "7": [
      "g3-discovery-shared-method-zor-test-2.svg",
      "Kuşları gözleyen araştırmacı: Sayım yeri ve süresini anlattı. Gölgeyi ölçen araştırmacı: Nereden ve nasıl ölçtüğünü anlattı.",
      "İkisi de kanıtlarını ekip arkadaşlarına nasıl topladıklarını anlatmış.",
      "Biri kuşları saymış, diğeri gölgeyi ölçmüş"
    ],
    "8": [
      "g3-discovery-observation-vs-explanation-zor-test-2.svg",
      "A: Kule iki kez sola devrildi. Zemin eğimli olabilir. B: Bütün kuleler her zaman sola düşer. C: Denemeden önce: Kule devrilmez.",
      "A kartı",
      "A’da görülen olay önce yazılmış"
    ],
    "9": [
      "g3-discovery-repeatable-report-zor-test-2.svg",
      "A: A tünelinden geçti, B’de takıldı. B: Aynı araba, aynı çizgiden bırakıldı. A’dan geçti, B’de takıldı. C: İki tünel ve bir araba kullanıldı.",
      "B kartı",
      "B, aynı arabanın nereden bırakıldığını ve iki tüneldeki sonucu verir"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-bilimsel-kesif-yolculugu-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} scientific inquiry evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-discovery-sparrow-bars.svg','g3-discovery-paper-bridges.svg','g3-discovery-ramp-pair.svg','g3-discovery-observation-vs-explanation-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=bilimsel-kesif-yolculugu&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
