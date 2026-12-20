import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-reading-read-aloud-notice.svg",
      "Sesli okuma saati. Gün: Cuma Yer: Kütüphane Kendi kitabını getir..",
      "Cuma günü kendi kitabıyla.",
      "Afişte Cuma günü yazıyor ve herkesin kendi kitabını getirmesi isteniyor"
    ],
    "1": [
      "g2-reading-cover-train-or-case.svg",
      "İki kitap kapağı. A · Trenle Gezi: raylar üzerinde bir tren. B · Unutulan Bavul: üstünde etiket olan bir bavul.",
      "A, çünkü tren hem başlıkta geçiyor hem rayların üstünde çizilmiş.",
      "A’nın başlığında tren yolculuğu var"
    ],
    "3": [
      "g2-reading-borrow-order.svg",
      "Karışık kütüphane notları. A: Kitabı seçip görevliye götürdü. B: Ödünç alma kaydını görevli tamamladı. C: İlgisini çeken kitapları rafta inceledi.",
      "C, A, B.",
      "C’de kitapları inceliyor, A’da seçtiği kitabı görevliye götürüyor"
    ],
    "4": [
      "g2-reading-cover-rain-or-castle.svg",
      "İki kitap çizimi. A · Yağmur Günü: kapüşonlu bir yağmurluk. B · Şato Anahtarı: iki kulesi olan bir şato.",
      "B’de kuleli şato çizilmiş; öykü şatoyla ilgili olabilir.",
      "B’nin başlığında şato var ve görselde iki kule görülüyor"
    ],
    "6": [
      "g2-reading-two-shelf-map.svg",
      "Okuma odasının krokisi. Girişten ilerleyince solda şiir rafı, sağda öykü rafı var.",
      "İlerleyip sağdaki öykü rafına dönmeli.",
      "Krokide öykü etiketi girişten ilerledikten sonra açılan sağ kolda"
    ],
    "7": [
      "g2-reading-loans-signed-note.svg",
      "Kitap dönüş kartı. Kitap: Minik Ada Dönüş günü: Salı Dönüş yeri: Sınıf masası.",
      "Salı günü sınıf masasına.",
      "Kartta dönüş günü Salı, dönüş yeri sınıf masası olarak yazıyor"
    ],
    "9": [
      "g2-reading-two-reading-marks.svg",
      "Ela’nın işaretleri. Soru işareti: Anlamını bilmediğim sözcüğün yanına. Yıldız: En sevdiğim cümlenin yanına.",
      "Yıldız.",
      "İşaret listesinde yıldız sevilen cümle için kullanılıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-reading-missing-author-card.svg",
      "İki kitap tanıtım kartı. A: Ay Işığında Okuma Yazar: Sema Aydın B: Çantadaki Mektup Yazar: …",
      "B kitabının yazarı.",
      "B’de “Çantadaki Mektup” başlığı yazıyor, fakat “Yazar” satırı boş"
    ],
    "1": [
      "g2-reading-book-gathering-note.svg",
      "Kitap buluşması. 1: Herkes sevdiği bir bölümü seçsin. 2: Buluşmada o bölümü neden seçtiğini anlatsın.",
      "Sevdiği bölümü belirler, onu seçme nedenini anlatır.",
      "Afiş önce sevilen bir bölümün belirlenmesini, sonra buluşmada seçim nedeninin açıklanmasını istiyor"
    ],
    "3": [
      "g2-reading-punctuation-reading-sign.svg",
      "Kütüphaneden üç not. A: Bu kitabı kim seçti.  B: Bu kitabı kim seçti?  C: bu kitabı kim seçti? ",
      "B notu.",
      "B’de ilk sözcük büyük harfle başlıyor ve soru cümlesinin sonunda soru işareti var"
    ],
    "5": [
      "g2-reading-album-caption-or-title.svg",
      "Kitap için iki parça. A: Bahçeye Gizlenen Kutu  B: Resim altı: Selin kutuyu ağacın dibinde buldu.",
      "B; resim altı yazısı kutunun ağacın dibinde bulunduğunu söylüyor.",
      "A başlığı bahçede bir kutu olduğunu düşündürüyor"
    ],
    "6": [
      "g2-reading-return-exchange-table.svg",
      "Sınıf kitap kutuları. A: Okuduğun ve geri getirdiğin kitaplar. B: Henüz okumadığın ve almak istediğin kitaplar.",
      "A’ya bırakır, B’den alır.",
      "A kutusu geri getirilen kitaplar için"
    ],
    "7": [
      "g2-reading-book-or-bookmark.svg",
      "Arda’nın masasından. A · Kitap: kapalı bir kitap. B · Ayraç: ince bir kâğıt ayraç.",
      "B’deki ayracı kaldığı yere koyar.",
      "Ayraç, kitabın arasında kalıp okunan yeri gösterir"
    ],
    "9": [
      "g2-reading-two-library-plans.svg",
      "İki okuma planı. A: Anlamadığım yeri bir kez daha okurum. B: Anlamadığım yerde hemen başka kitaba geçerim.",
      "A; yeniden okumak önce kaçırılan sözleri fark ettirebilir.",
      "A’daki plan aynı bölüme geri dönüp ipuçlarını yeniden görmeyi sağlar"
    ]
  },
  "zor": {
    "0": [
      "g2-reading-clock-or-path.svg",
      "Kapaklardan iki ayrıntı. A · Saatin Sırrı: iki zili ve akrep yelkovanı olan bir saat. B · Orman Yolu: ağaçların arasından geçen kıvrımlı bir yol.",
      "A; başlık saatten söz ediyor, resimde de bir saat var.",
      "A’daki “Saatin Sırrı” başlığı zamanla ilgili bir gizemi düşündürüyor"
    ],
    "1": [
      "g2-reading-library-table-two-cards.svg",
      "İki kitabın tanıtımı. A · Bir Kış Günü: Karda geçen öykü. Rafta. B · Karlı Tepeler: Kar çizimleri. Ödünçte.",
      "A; karda geçen bir öykü ve rafta.",
      "A hem karda geçen bir öykü hem de rafta"
    ],
    "3": [
      "g2-reading-mixed-story-open.svg",
      "Karışık öykü kartları. A: Battaniyeyi alıp misafire götürdü. B: Misafirin üşüdüğünü fark etti. C: Dolabı açıp bir battaniye buldu.",
      "B, C, A.",
      "Önce B’de misafirin üşüdüğü fark ediliyor"
    ],
    "4": [
      "g2-reading-camp-or-drawer.svg",
      "Gizemli Bir Gece. Çizim A: açık havada bir çadır. Çizim B: iki çekmeceli bir dolap.",
      "A, çünkü ilk cümlede adı geçen yer çizimde görülüyor.",
      "İlk cümle bir çadırdan söz ediyor ve A’da çadır görülüyor"
    ],
    "6": [
      "g2-reading-silent-reading-spots.svg",
      "Okuma salonunun notları. A: Pencere yanı: Sessiz, yalnız bir boş sandalye. B: Duvar yanı: Sessiz, yan yana iki boş sandalye. C: Kapı yanı: Gürültülü, yan yana iki boş sandalye.",
      "B; yan yana iki yer var ve burası sessiz.",
      "A sessiz ama yalnızca bir boş sandalye var"
    ],
    "8": [
      "g2-reading-two-title-details.svg",
      "Bir metin, iki ipucu. Başlık: Son Vapur. Resim altı: Melis iskelede.. Vapur uzaklaşıyor..",
      "Son vapur uzaklaşırken Melis iskelede olduğuna göre vapuru kaçırmış olabilir.",
      "Başlık bunun son vapur olduğunu düşündürüyor"
    ],
    "9": [
      "g2-reading-same-start-two-endings.svg",
      "İki kısa sonuç. A: Arkadaşını buldu. Kitabı birlikte bitirdiler. B: Arkadaşını bulamadı. Kitabı tek başına bitirdi.",
      "A’da birlikte okuma isteği gerçekleşiyor, B’de gerçekleşmiyor.",
      "A’da arkadaşını buluyor ve kitabı birlikte bitiriyorlar"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-reading-library-book-tags-zor-test-2.svg",
      "İki raf etiketi. A · Uçurtmam: Öykü. Raf 2. B · Kıyıda: Şiir. Raf 4.",
      "Kıyıda, raf 4.",
      "B etiketi Kıyıda kitabının şiir olduğunu ve 4 numaralı rafta bulunduğunu gösteriyor"
    ],
    "1": [
      "g2-reading-reading-stops-notes-zor-test-2.svg",
      "Duru’nun üç okuma notu. 1: Kapakta karlı bir dağ var. Dağda geçebilir. 2: Kahraman bir mağaraya girdi. 3: Kahraman dışarı çıkınca arkadaşı onu bekliyordu.",
      "1 numaralı not; kapaktan yola çıkarak öykünün dağda geçebileceğini düşünüyor.",
      "Birinci notta kapaktaki dağdan bir tahmin yapılıyor"
    ],
    "3": [
      "g2-reading-find-reading-detail-zor-test-2.svg",
      "İki okuyucu. A: Yolu kimin tarif ettiğini unuttum. B: İlk sayfada görevli yolu tarif etmişti.",
      "İlk sayfada görevli yolu tarif etmiş.",
      "A’daki çocuk yolu kimin tarif ettiğini hatırlamıyor"
    ],
    "4": [
      "g2-reading-message-two-drafts-zor-test-2.svg",
      "Okuma grubuna mesaj. A: Bu bölümde ne oldu?  B: Bu bölümde ne oldu.  C: bu bölümde ne oldu? ",
      "A mesajı.",
      "“Bu” A’da büyük harfle başlıyor ve cümle soru işaretiyle bitiyor"
    ],
    "6": [
      "g2-reading-reading-hour-when-not-where-zor-test-2.svg",
      "Kitap değişim saati. Gün: Çarşamba Saat: 14.00 Getir: Okuduğun bir kitap.",
      "Buluşmanın nerede yapılacağını.",
      "Afişte Çarşamba günü, saat ve getirilecek kitap yazıyor"
    ],
    "7": [
      "g2-reading-two-speech-fragments-zor-test-2.svg",
      "İki kitap yorumu. A: Can: Olaylar çok hızlıydı. Bu yüzden karıştırdım. B: Ekin: Yer iyi anlatılmış. Köy gözümde canlandı.",
      "Can; olaylar çok hızlı olduğu için karıştırdığını söylüyor.",
      "Can olayların hızından dolayı karıştırdığını belirtiyor"
    ],
    "9": [
      "g2-reading-sequence-from-notes-zor-test-2.svg",
      "İki sayfadan notlar. 1: Mira kapının önünde bir zarf gördü. 2: Zarfı açtı. İçinden bir davet çıktı.",
      "Mira kapının önünde zarfta bir davet buldu; önce zarfı gördü, sonra açtı.",
      "Birinci not zarfın nasıl görüldüğünü, ikinci not açılınca bir davet çıktığını anlatıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-okuma-seruvenimiz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} reading plans and library evidence are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-reading-two-shelf-map.svg','g2-reading-book-or-bookmark.svg','g2-april-show-start-or-wait.svg','g2-april-three-pictures-only-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=okuma-seruvenimiz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
