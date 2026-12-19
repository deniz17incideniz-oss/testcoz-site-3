import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-inquiry-plant-questions.svg",
      "İki saksı. İki örnek yan yana: A: Aydınlık yer. B: Az ışık alan yer.",
      "Işık, bitkinin büyümesini etkiler mi?",
      "A daha aydınlık, B az ışık alan yerde"
    ],
    "1": [
      "g1-inquiry-tech-purpose.svg",
      "Araç kartları. Araç, Kullanım yeri. Otobüs, Yolculuk. Telefon, Uzaktan konuşma. Projektör, Görüntüyü büyütme.",
      "Telefon",
      "Kartta Telefon için Uzaktan konuşma yazıyor"
    ],
    "3": [
      "g1-inquiry-painting-shapes.svg",
      "İki resim. İki örnek yan yana: A: Daire ve kare. B: İki daire.",
      "İki resimde hangi şekil ortak?",
      "A’da daire ve kare, B’de iki daire var"
    ],
    "4": [
      "g1-inquiry-ice-notes.svg",
      "Buz gözlemi. Kap, Bulunduğu yer. A, Oda. B, Buzdolabı.",
      "Buz odada mı, buzdolabında mı daha çabuk erir?",
      "Bir kap odada, diğeri buzdolabında"
    ],
    "6": [
      "g1-inquiry-questions-about-bus.svg",
      "Soru kutusu. Ada: Otobüste dur düğmesi ne yapar? Mert: Kelebekler ne yer?.",
      "Önce Ada, sonra Mert",
      "Ada otobüsteki düğmenin ne işe yaradığını soruyor"
    ],
    "7": [
      "g1-inquiry-painting-tools.svg",
      "Resim araçları. İki örnek yan yana: A: Fırça. B: Sünger.",
      "Fırça ve sünger kâğıtta nasıl farklı iz bırakır?",
      "Araçlar farklı izler bırakabilir"
    ],
    "9": [
      "g1-inquiry-art-stations.svg",
      "Atölye programı. Atölye, Çalışma. Tiyatro, Rol ve canlandırma. Müzik, Ses ve ritim. Resim, Çizgi ve renk.",
      "Müzik",
      "Programda ses ve ritim Müzik atölyesinde"
    ]
  },
  "orta": {
    "0": [
      "g1-inquiry-cart-tracks.svg",
      "Oyuncak araba denemesi. Yüzey, Arabanın gittiği yol. Düz tahta, Daha uzun. Halı, Daha kısa.",
      "Yüzey değişince arabanın gittiği yol değişir mi?",
      "Karşılaştırılan şey yüzeydir"
    ],
    "1": [
      "g1-inquiry-wheel-design.svg",
      "Taşıma aracı tasarımı. Model, Özellik. A, Tekerlekli, kulpsuz. B, Tekerlekli, kulplu. C, Tekerleksiz, kulplu.",
      "B",
      "B modelinde tekerlek ve kulp birlikte var"
    ],
    "3": [
      "g1-inquiry-ebru-question.svg",
      "Ebru gösterisi. Boyalar su yüzeyine bırakılıyor. Sonra desen kâğıda aktarılıyor..",
      "Su yüzeyindeki desen kâğıda nasıl geçiyor?",
      "Notta desenin kâğıda aktarıldığı yazıyor"
    ],
    "4": [
      "g1-inquiry-shadow-shift.svg",
      "Gölge gözlemi. Zaman, Gölge. Sabah, Uzun. Öğle, Kısa.",
      "Öğle gölgesi sabahkinden daha kısa mı?",
      "Sabah Uzun, öğle Kısa olarak kaydedilmiş"
    ],
    "5": [
      "g1-inquiry-technology-steps.svg",
      "Araç özelliği. Araç, Özellik. Dokunmatik ekran, Dokunmayı algılar. Hoparlör, Ses verir.",
      "Hoparlör.",
      "Hoparlör ses verir"
    ],
    "7": [
      "g1-inquiry-sound-pair.svg",
      "Müzik denemesi. Deneme, Yapılan. A, Davula yavaş vuruldu. B, Davula hızlı vuruldu.",
      "Vuruşlar hızlanınca ritim nasıl değişiyor?",
      "A’da yavaş, B’de hızlı vuruluyor"
    ],
    "9": [
      "g1-inquiry-research-matching.svg",
      "Öğrenme günlüğü. Konu, İncelenen. Bilim, Buzun erimesi. Teknoloji, Otobüs düğmesi. Sanat, Ebru deseni.",
      "Otobüs düğmesi ve ebru deseni.",
      "Otobüs düğmesi teknoloji, ebru deseni sanat satırında"
    ]
  },
  "zor": {
    "0": [
      "g1-inquiry-water-paper.svg",
      "Kâğıt denemesi. Kâğıt, Sonuç. A, Çoğu damlayı emdi. B, Damlalar üstte kaldı.",
      "Hangi kâğıt suyu daha çok emdi?",
      "A çoğu damlayı emmiş, B’de damlalar üstte kalmış"
    ],
    "1": [
      "g1-inquiry-library-tools.svg",
      "Kütüphane araçları. Araç, Ne yapıyor?. Tarayıcı, Kitap kodunu okuyor. Yazıcı, Fişi kâğıda basıyor.",
      "Tarayıcı kitabın kodunu nasıl okuyor?",
      "Tarayıcı kitap kodunu okur"
    ],
    "3": [
      "g1-inquiry-rhythm-score.svg",
      "İki ritim dizisi. A: vuruş, sessizlik, vuruş, sessizlik. B: vuruş, vuruş, sessizlik, vuruş.",
      "Hangi dizide yan yana iki vuruş var?",
      "B’nin ilk iki işareti V, V; iki vuruş yan yana"
    ],
    "4": [
      "g1-inquiry-museum-sculpture.svg",
      "İki eser kartı. Eser, Yapım yolu. A, Kil biçimlendirildi. B, Kâğıt parçaları yapıştırıldı.",
      "Kil hangi hareketlerle biçimlendirildi?",
      "A kille yapılmış"
    ],
    "6": [
      "g1-inquiry-flat-folded.svg",
      "Kâğıt köprü denemesi. Köprü, Aynı yük konunca. Düz, Eğildi. Katlı, Eğilmedi.",
      "Aynı yük koyulunca hangi köprü eğiliyor?",
      "Yük aynı tutulmuş, kâğıdın biçimi değişmiş"
    ],
    "7": [
      "g1-inquiry-sound-curiosity.svg",
      "İki soruluk kutu. Ece: Titreşim sesi değiştirir mi? Ali: Zil düğmesi ne işe yarar?.",
      "Yalnız Ali’nin.",
      "Ali zil düğmesinin görevini; Ece titreşim ile ses arasındaki ilişkiyi merak ediyor."
    ],
    "9": [
      "g1-inquiry-theater-choices.svg",
      "Bir prova, iki sahne. Sahne, Oyuncunun hareketi. A, Yavaş adımlarla yürüdü. B, Hızlı adımlarla yürüdü.",
      "Adımların hızı A ve B’de nasıl değişti?",
      "A’da yavaş, B’de hızlı yürünmüş"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-inquiry-germination-plan-zor-test-2.svg",
      "Tohum denemesi. Kap, Tohum, Su. A, Fasulye, Var. B, Fasulye, Yok. C, Mercimek, Var.",
      "A ve B.",
      "A ve B’de tohum türü aynı: fasulye"
    ],
    "1": [
      "g1-inquiry-school-communication-zor-test-2.svg",
      "İletişim araçları. Araç, Amacı. Daktilo, Yazı yazmak. Telefon, Uzaktan konuşmak. Radyo, Yayın dinlemek.",
      "Telefon sesi uzaktaki kişiye nasıl ulaştırıyor?",
      "Tabloda uzaktan konuşmak telefonun amacı"
    ],
    "3": [
      "g1-inquiry-stamp-process-zor-test-2.svg",
      "Baskı çalışması. Adım, Yapılan. 1, Kalba boya sürüldü. 2, Kalıp kâğıda bastırıldı. 3, Desen kâğıtta görüldü.",
      "Kalıp kâğıda nasıl bastırıldı?",
      "İkinci adımda kalıp kâğıda bastırılmış"
    ],
    "4": [
      "g1-inquiry-balance-bridge-zor-test-2.svg",
      "İki model denemesi. Model, Gözlenen. A, Boşken dik durdu. B, Yükle dik durdu.",
      "A’nın yük konduğunda nasıl durduğu.",
      "A yalnız boşken, B yükle denenmiş"
    ],
    "6": [
      "g1-inquiry-sound-strings-zor-test-2.svg",
      "Ses etkinliği. Lastik, Duyulan ses. A, Daha ince. B, Daha kalın.",
      "Hangi lastikten daha ince ses duyuldu?",
      "A için Daha ince, B için Daha kalın yazıyor"
    ],
    "7": [
      "g1-inquiry-stage-tools-zor-test-2.svg",
      "Sahne araçları. Araç, Görevi. Mikrofon, Sesi alır. Sahne lambası, Işık verir.",
      "Mikrofon konuşmacının sesini nasıl alıyor?",
      "Tabloda mikrofonun görevi sesi almak"
    ],
    "9": [
      "g1-inquiry-sort-inquiries-zor-test-2.svg",
      "Soru başlıkları. Kart, Merak konusu. A, Yağmur damlaları. B, Asansör düğmesi. C, Heykel yapımı.",
      "B ve C.",
      "Asansör düğmesi teknolojik bir aracın özelliği; heykel yapımı bir sanat çalışması"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} plans, conversations and shared class decisions diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g1-inquiry-plant-questions.svg','g1-inquiry-technology-steps.svg','g1-inquiry-water-paper.svg','g1-inquiry-germination-plan-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=bilim-teknoloji-ve-sanat&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
