import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-nature-yard-notice.svg",
      "Bahçe gözlemi. Gün: Salı Yer: Okul bahçesi Yanına defter al..",
      "Salı günü defteriyle.",
      "Duyuruda gün Salı olarak yazıyor, ayrıca defter getirilmesi isteniyor"
    ],
    "1": [
      "g2-nature-yard-puddle.svg",
      "Bahçe yolunun iki çizimi. A · Sabah: yolun üzerinde su birikintisi yok. B · Öğle: yolun üzerinde su birikintisi var.",
      "Öğle çiziminde bir su birikintisi görülüyor.",
      "A çiziminde taşların üzerinde su görünmüyor"
    ],
    "3": [
      "g2-nature-notebook-order.svg",
      "Karışık gözlem kartları. A: Yaprağın biçimini defterine çizdi. B: Çizimin altına tarihi yazdı. C: Yerdeki yaprağı dikkatle inceledi.",
      "C, A, B.",
      "Çocuk önce yaprağı inceliyor (C), sonra biçimini çiziyor (A), en son hazır çizimin altına tarihi yazıyor (B)."
    ],
    "4": [
      "g2-nature-two-cover-clues.svg",
      "İki kitap kapağı. A · Yaprağın İzleri: üzerinde damarlar görülen bir yaprak. B · Bir Kozalak: pullu, yuvarlakça bir kozalak.",
      "A, çünkü başlığında yaprak var ve resimde yaprağın çizgileri görünüyor.",
      "A kapağının başlığı yaprakla ilgili"
    ],
    "6": [
      "g2-nature-greenhouse-notes.svg",
      "Okul serasına iki not. A: Kapı bugün açık mı  B: İçeride iki saksı var ",
      "Soru işareti, nokta.",
      "A notu kapının açık olup olmadığını soruyor, bu yüzden soru işareti gerekiyor"
    ],
    "7": [
      "g2-nature-tap-reminder.svg",
      "Lavabo başına not. Suyu kullandıktan sonra ….",
      "musluğu kapat.",
      "Suyu kullanmayı bitirince musluğu kapatmak, notun suyu boşa akıtmama amacına doğrudan uyuyor."
    ],
    "9": [
      "g2-nature-park-headings.svg",
      "Park defterinin iki sayfası. A: Islak bank Bankın üstünde damlalar var. B: Kuru taş Taşın üstünde damla yok.",
      "Bir bank ile bir taş.",
      "A sayfası bankı, B sayfası taşı anlatıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-nature-bird-count-limit.svg",
      "Ekin’in pencere notu. 1: Sabah: Çitte iki kuş gördüm. 2: Öğle: Pencereden bakmadım.",
      "Ekin sabah iki kuş gördü.",
      "Sabah notu iki kuş görüldüğünü söylüyor"
    ],
    "1": [
      "g2-nature-notebook-topic.svg",
      "Defterden iki satır. 1: Kaldırım taşları yağmurla ıslandı. 2: Bir araç geçince taşlardan su sıçradı.",
      "Yağmurdan Sonra Kaldırım.",
      "İlk not taşların yağmurla ıslandığını, ikincisi o ıslak taşlardan su sıçradığını anlatıyor"
    ],
    "3": [
      "g2-nature-two-kind-observations.svg",
      "İki öğrencinin kaydı. A: Çizdim: uzun çam iğnesi ve geniş çınar yaprağı. B: Yazdım: çam iğnesi ince, çınar yaprağı geniş.",
      "Gördükleri yaprakların biçim özelliklerini.",
      "A’daki öğrenci biçimi çizmiş, B’deki ince ve geniş sözcükleriyle yazmış"
    ],
    "5": [
      "g2-nature-exhibit-gap.svg",
      "Örnek sergi etiketi. Çizim: Bahçe duvarı Çizen: İpek Çizildiği gün: ….",
      "İpek çizimi hangi gün yaptı?",
      "Etiket bahçe duvarını ve çizen kişinin İpek olduğunu gösteriyor"
    ],
    "6": [
      "g2-nature-place-and-weather.svg",
      "İki bahçe kaydı. A: Salı: Kapı kuru. Kapının önü kuru. B: Çarşamba: Kapı kuru. Kapının önü ıslak.",
      "Kapının önü ikinci gün ıslak, kapı iki günde de kuru.",
      "İki kayıtta da kapı kuru"
    ],
    "7": [
      "g2-nature-reason-or-sequence.svg",
      "İki kısa kayıt. A: Yağmur yağdığı için resmi içeride bitirdik. B: Önce resmi bitirdik. Sonra dışarı çıktık.",
      "A; yağmur, içeride kalmanın nedeni olarak veriliyor.",
      "A’da “yağmur yağdığı için” sözü resmi içeride bitirmenin nedenini açıklıyor"
    ],
    "9": [
      "g2-nature-leaf-and-cone-caption.svg",
      "Bir doğa panosundan iki çizim. A · Yol kenarı: yol kenarında damarları görülen bir yaprak. B · Ağacın altı: ağacın altında pullu bir kozalak.",
      "A’da yol kenarında bir yaprak, B’de ağacın altında bir kozalak görülüyor.",
      "A’nın yer etiketi yol kenarı, çizimi ise yaprak"
    ]
  },
  "zor": {
    "0": [
      "g2-nature-cold-morning-mixed.svg",
      "Karışık günlük parçaları. A: Sonra ipi işaretledi.  B: Gölgenin ucuna bir ip uzattı. C: İlk iş, çubuğu bahçeye yerleştirdi.",
      "C, B, A.",
      "C “ilk iş” diyerek çubuğun yerleştirildiğini söylüyor"
    ],
    "1": [
      "g2-nature-stick-shadow-changes.svg",
      "Aynı çubuğun iki gölgesi. A sabah: çubuğun sağında uzun gölge. B öğle: aynı çubuğun sağında daha kısa gölge.",
      "Öğle çizimindeki gölge sabahkinden kısa.",
      "İki çizimde de çubuk var"
    ],
    "3": [
      "g2-nature-waste-two-notes.svg",
      "Temizlik çalışmasına iki not. A: Sepet dışarı alınsın ki çocuklar kolay bulsun. B: Sepetin yanında iki görevli bekliyor.",
      "A; çocukların sepeti kolay bulması amaçlanıyor.",
      "A’daki “ki çocuklar kolay bulsun” bölümü önerinin amacını açıklıyor"
    ],
    "4": [
      "g2-nature-brook-notes-evidence.svg",
      "Dere kenarında iki anlatım. A: Su taşın çevresinden iki yana akıyordu. B: Su sanki taşa takılıp iki yola ayrılmıştı.",
      "A doğrudan gözlem, B “sanki” ile kurulan benzetme.",
      "A suyun iki yana akışını doğrudan anlatıyor"
    ],
    "6": [
      "g2-nature-three-stop-walk-map.svg",
      "Gözlem yolunun krokisi. Ok kapıdan banka gidiyor; banktan sonra yol kıvrılıp kuş evine ulaşıyor.",
      "Kapıdan başladık. Banka vardık, sonra yolu dönüp kuş evine ulaştık.",
      "Oklar kapıdan banka gidiyor"
    ],
    "8": [
      "g2-nature-two-pots-empty-cup.svg",
      "Sulama notu ve saksı çizimi. Not iki saksının sulandığını söylüyor. Çizimde A ve B saksılarıyla boş bir tas var.",
      "Saksılardan hangisinin daha çok su aldığı.",
      "Not ikisinin de sulandığını ve başta tasın su içerdiğini söylüyor"
    ],
    "9": [
      "g2-nature-two-vantage-points.svg",
      "İki gözlemci. A: Üst kata çıktım. Yolun ucunu gördüm. B: Aşağıda kaldım. Duvar önü kapatıyordu.",
      "Aşağıdaki gözlemcinin görüşünü duvar kapatmış.",
      "B’deki gözlemci aşağıda kaldığını ve duvarın görüşünü kapattığını yazmış"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-nature-drop-spot-example-zor-test-2.svg",
      "Bahçe görev çizelgesi. 1: Pazartesi: Yaprakları resimle göster. 2: Salı: Yaprakları biçimine göre ayır. 3: Çarşamba: Sonucunu bir cümleyle yaz.",
      "Ayrılan yapraklarla ilgili sonuç bir cümleyle yazılmalı.",
      "İlk iki görev Pazartesi ve Salı gününe ait"
    ],
    "1": [
      "g2-nature-pond-two-moments-zor-test-2.svg",
      "Gölet kenarında iki görüntü. Önce gölet kenarında bir ördek, sonra aynı yerde üç ördek görülüyor.",
      "Sonraki çizimde gölet kenarında daha çok ördek görülüyor.",
      "Önceki çizimde bir, sonrakinde üç ördek var"
    ],
    "3": [
      "g2-nature-relay-wind-notes-zor-test-2.svg",
      "Rüzgâr için iki not. A: Şerit önce aşağı doğru sarkıyordu. B: Rüzgâr başlayınca şerit yana uzandı.",
      "Önce şerit aşağı sarkıyordu, rüzgâr başlayınca yana uzandı.",
      "A ilk durumu aşağı sarkma olarak veriyor"
    ],
    "4": [
      "g2-nature-question-particle-sign-zor-test-2.svg",
      "Gezide üç soru notu. A: Gölette su var mı?  B: Gölette su varmı?  C: Gölette su var mı. ",
      "A notunda.",
      "A’da “mı” önceki sözcükten ayrı yazılmış ve cümlenin sonuna soru işareti konmuş"
    ],
    "6": [
      "g2-nature-seedling-talk-details-zor-test-2.svg",
      "Fidan anlatımı. Gün: Perşembe Yer: Kütüphane Yağmur yağsa da yapılacak..",
      "Yağmur yağsa da anlatım yapılacak.",
      "Afişte yağmur yağsa da anlatımın yapılacağı açıkça yazıyor"
    ],
    "7": [
      "g2-nature-use-of-near-and-far-zor-test-2.svg",
      "Sesin duyulduğu iki yer. A: Kapıya yaklaşınca kuş sesini duydum. B: Koridorun sonunda kuş sesi gelmiyordu.",
      "Çocuk sesi kapıya yaklaşınca duymuş, koridorun sonunda duymamış.",
      "A’da kapıya yaklaşınca ses duyuluyor"
    ],
    "9": [
      "g2-nature-review-clues-table-zor-test-2.svg",
      "Gözlem defterinden. A: Dün: Sınıf penceresine iki serçe kondu. B: Bugün: Bir serçe ile bir güvercin kondu.",
      "Sayı aynı kalmış ama bugün hem serçe hem güvercin görülmüş.",
      "Dün iki serçe, bugün bir serçe ve bir güvercin var"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-dogada-neler-oluyor-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} nature records and reading evidence are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-nature-yard-puddle.svg','g2-nature-leaf-and-cone-caption.svg','g2-april-show-start-or-wait.svg','g2-april-three-pictures-only-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=dogada-neler-oluyor&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
