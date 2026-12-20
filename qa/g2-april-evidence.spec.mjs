import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-april-choir-schedule.svg",
      "Çocuk korosu. Gün: 23 Nisan Yer: Okul salonu.",
      "23 Nisan’da okul salonunda.",
      "Afişte çocuk korosu için gün 23 Nisan, yer okul salonu"
    ],
    "1": [
      "g2-april-two-bayram-texts.svg",
      "İki metin kapağı. A · Bahçedeki Saksı: saksıda bir bitki. B · 23 Nisan Panosu: üstünde 23 Nisan yazan sınıf panosu.",
      "B; 23 Nisan başlığı ve bir sınıf panosu var.",
      "B’de hem 23 Nisan başlıkta geçiyor hem bir pano görülüyor"
    ],
    "3": [
      "g2-april-mixed-festival-prep.svg",
      "Üç karışık hazırlık kartı. A: Kâğıtlara bayramla ilgili yazılar yazdılar. B: Biten yazıları panoya astılar. C: Yazmak için renkli kâğıtlar seçtiler.",
      "C, A, B.",
      "C’de önce kâğıtlar seçiliyor"
    ],
    "4": [
      "g2-april-assembly-opening-evidence.svg",
      "Tarih kartı. 23 Nisan 1920 Türkiye Büyük Millet Meclisi açıldı..",
      "“Bu tarih Türkiye Büyük Millet Meclisinin açılışını gösterir.”",
      "Kartta 23 Nisan 1920 tarihiyle birlikte Türkiye Büyük Millet Meclisinin açıldığı yazıyor"
    ],
    "6": [
      "g2-april-these-stage-positions.svg",
      "Törenden iki görüntü. A: tek çocuk önde duruyor. B: üç çocuk yan yana dizilmiş.",
      "A’da bir çocuk önde tek başına, B’de birkaç çocuk sıralı duruyor.",
      "A’da tek çocuk önde duruyor"
    ],
    "7": [
      "g2-april-finish-thank-you-note.svg",
      "Teşekkür kartı. 1: Sevgili arkadaşlarım, Sergiyi birlikte kurduk. 2: … ",
      "“Hazırlıkta birlikte çalıştığımız için teşekkür ederim.”",
      "Kart bayram hazırlığını anıyor ve alıcısı arkadaşları"
    ],
    "9": [
      "g2-april-name-and-full-stop.svg",
      "Dört tören notu. A: Panoda atatürk’ü andık.  B: Panoda Atatürk’ü andık  C: Panoda Atatürk’ü andık?  D: Panoda Atatürk’ü andık. ",
      "D notu.",
      "D’de Atatürk büyük harfle başlıyor ve cümle noktayla bitiyor"
    ]
  },
  "orta": {
    "0": [
      "g2-april-rain-and-rehearsal.svg",
      "İki hazırlık anısı. A: Şiirimi okulda okudum. Evde bir daha okudum. B: Yağmurda prova durdu. Biraz sonra salonda sürdü.",
      "B; yağmur başlayınca prova salona alınıyor ve daha sonra başlıyor.",
      "B’de yağmur nedeniyle prova erteleniyor ve salonda daha sonra başlıyor"
    ],
    "1": [
      "g2-april-programme-three-parts.svg",
      "Bayram programı. 1: Şiir dinletisi  2: Koro gösterisi  3: Resim sergisi ",
      "1 ve 3.",
      "1"
    ],
    "3": [
      "g2-april-two-practice-cards.svg",
      "İki prova notu. A: Ela bayram şiirini okumaya çalıştı. B: Can bayram korosu için şarkıyı çalıştı.",
      "İkisi de bayram provasına hazırlanıyor.",
      "Ela şiir, Can koro için prova yapıyor"
    ],
    "5": [
      "g2-april-complete-the-invitation.svg",
      "Ailelere bir not. 1: Sevgili aileler, Gösterimiz hazır. 2: … ",
      "“Sizi 23 Nisan gösterimizi izlemeye bekliyoruz.”",
      "Notun başında ailelere sesleniliyor"
    ],
    "6": [
      "g2-april-places-then-poem.svg",
      "Zeynep’in iki notu. A: Sınıfa girdik. Duracağımız yeri bulduk. B: Prova başladı. Şiiri sonuna kadar okuduk.",
      "A kartında; sınıfa girip yerlerini buluyorlar.",
      "A’da çocuklar sınıfa girip nerede duracaklarını belirliyor"
    ],
    "7": [
      "g2-april-missing-photo-year.svg",
      "Örnek sergi kartı. Konu: Eski bir toplantı Sergi yeri: Pano 2 Fotoğraf yılı: ….",
      "Fotoğrafın çekildiği yıl.",
      "Kart toplantıyı konu olarak veriyor ve sergideki pano numarasını söylüyor"
    ],
    "9": [
      "g2-april-cards-table-to-board.svg",
      "İki hazırlık çizimi. A: 23 Nisan yazılı iki kart masada. B: aynı iki kart panoya yerleştirilmiş.",
      "A’da harf kartları masada, B’de kartlar panoda.",
      "A çiziminde harf kartları masanın üstünde"
    ]
  },
  "zor": {
    "0": [
      "g2-april-prepare-three-events.svg",
      "Üç karışık bayram kartı. A: Seçilen şiiri birlikte prova ettiler. B: Program için önerileri dinlediler. C: Öneriler arasından bir şiir seçtiler.",
      "B, C, A.",
      "B’de program için öneriler dinleniyor"
    ],
    "1": [
      "g2-april-show-start-or-wait.svg",
      "Törenin iki anı. A: çocuk sahnede, kürsüde konuşuyor. B: boş sahnenin yanında iki çocuk sırada bekliyor.",
      "B, çünkü sahne boş ve çocuklar sıralarını bekliyor.",
      "B’de çocuklar sahnenin yanında bekliyor; sahne boş"
    ],
    "3": [
      "g2-april-where-exhibit-not-photo.svg",
      "Bir fotoğraf, iki yazı. 1: Afiş: Bayram fotoğrafları okul salonunda sergilenecek. 2: Fotoğraf kartı: Bir grup öğrenci.",
      "Afişe göre fotoğraflar okul salonunda sergilenecektir.",
      "Afişte serginin yeri okul salonu olarak belirtiliyor"
    ],
    "4": [
      "g2-april-different-practice-notes.svg",
      "İki prova notu. A: Ela son dizeyi daha yavaş okudu. B: Mert, koro başlarken doğru anda girmeyi denedi.",
      "Biri şiirini daha yavaş okurken diğeri şarkısına doğru anda başlamayı deniyor.",
      "Ela’nın notunda okuma hızı değişiyor"
    ],
    "6": [
      "g2-april-reason-for-change.svg",
      "Program için üç not. A: Toplanma saati: Saat 10. B: Çocuklar iyi duysun diye gösteri salona alındı. C: Afişin başlığı: Bayram Gösterimiz",
      "B; çocukların daha iyi duyması için gösteri salonda yapılacak.",
      "B notu gösterinin taşınacağı yeri ve değişikliğin nedenini birlikte veriyor"
    ],
    "8": [
      "g2-april-open-closed-contrast.svg",
      "İki hazırlık cümlesi. A: Prova başlamadan önce salon kapısı kapalıydı. B: Gösteri başlarken salon kapısı açıktı.",
      "kapalı–açık",
      "Kapalı ile açık, bir kapının iki karşıt durumunu gösterir"
    ],
    "9": [
      "g2-april-three-festival-photo-clues.svg",
      "Bir fotoğraf, üç not. 1: Bu fotoğraf sergide Pano 3’te. 2: Fotoğraf okulun bahçesinde çekildi. 3: Fotoğraf bayram sabahı çekildi.",
      "2 ve 3. notlar.",
      "İkinci not çekim yerini, üçüncü not çekim zamanını veriyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-april-choir-story-gap-zor-test-2.svg",
      "Bir koro, üç an. 1: Koro salona geldi.  2: Öğretmen koroya duracağı sırayı gösterdi. 3: … ",
      "“Öğrenciler yerlerini bulunca koro birlikte şarkıya başladı.”",
      "İlk kartta koro salona geliyor"
    ],
    "1": [
      "g2-april-locate-school-photo-zor-test-2.svg",
      "Bir törene ait iki kart. 1: Açıklama: Okulda bayram töreni yapıldı. 2: Fotoğraf: Bayram töreni Sergideki yeri: Pano 4",
      "Fotoğrafın sergide hangi panoda bulunduğu.",
      "Açıklama kartı okulda bir tören yapıldığından söz ediyor"
    ],
    "3": [
      "g2-april-bayram-art-cover-zor-test-2.svg",
      "Bayram Panosuna Bir Resim. Kapak: çocuk resim kâğıdı taşıyor, yanında bir pano var.",
      "Bir çocuk yaptığı resmi bayram panosuna ekleyebilir.",
      "Başlık bir bayram panosuna resim eklemekten söz ediyor"
    ],
    "4": [
      "g2-april-specific-date-capitalization-zor-test-2.svg",
      "Üç not. A: 23 nisan’da gösterimiz var. B: 23 Nisan’da gösterimiz var C: 23 Nisan’da gösterimiz var.",
      "C notu.",
      "C’de Nisan büyük harfle yazılmış, cümle de noktayla bitiyor"
    ],
    "6": [
      "g2-april-invitation-without-time-zor-test-2.svg",
      "Şiir dinletisine davet. Yer: Okul salonu Başlama saati: ….",
      "Etkinliğin hangi saatte olduğu.",
      "Kart, şiir dinletisine ve okul salonuna çağırıyor"
    ],
    "7": [
      "g2-april-three-pictures-only-zor-test-2.svg",
      "Okul sergisinden bir çizim. Panoda yan yana üç resim asılı; hiçbirine isim veya tarih yazılmamış.",
      "“Panoda üç resim asılı.”",
      "Çizimde panoda üç resim görülüyor"
    ],
    "9": [
      "g2-april-repeat-to-be-heard-zor-test-2.svg",
      "Duyurunun iki anı. 1: Arka sıradakiler duyuruyu duyamadı. 2: Sunucu duyuruyu yeniden, yavaşça okudu.",
      "Arka sıradakiler ilk duyuruyu duyamadığı için.",
      "İlk kartta arka sıra duyuruyu duyamıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-ataturk-ve-cocuk-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g2-april-two-bayram-texts.svg','g2-april-cards-table-to-board.svg','g2-april-show-start-or-wait.svg','g2-april-three-pictures-only-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=ataturk-ve-cocuk&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
