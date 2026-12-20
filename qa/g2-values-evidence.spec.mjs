import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-values-returned-ruler.svg",
      "Düşen cetvel. 1: Efe’nin cetveli düştü. Ceren yerden aldı. 2: Cetveli Efe’ye uzattı. “Buyur Efe” dedi.",
      "Cetveli aldı ve “Buyur Efe” dedi.",
      "İlk kartta Ceren cetveli yerden alıyor"
    ],
    "1": [
      "g2-values-choose-cooperation-story.svg",
      "İki öykü kapağı. A · Yalnız Gezi: tek çocuk yürüyor. B · Birlikte Onardık: iki çocuk çatlayan maket köprüye uzanıyor.",
      "B; iki kişi kırılan maket köprüyü birlikte onarıyor.",
      "“Birlikte Onardık” başlığı ve iki kişinin köprüye uzanması yardımlaşmayı düşündürüyor"
    ],
    "3": [
      "g2-values-request-with-a-reason.svg",
      "İki kısa rica. A: Pencereyi açar mısın?  B: Sınıf sıcak oldu. Pencereyi açar mısın?",
      "B; pencerenin açılmasını istiyor ve sınıfın sıcak olduğunu belirtiyor.",
      "A’da pencerenin açılması isteniyor ama nedeni yazmıyor"
    ],
    "4": [
      "g2-values-who-helps-on-tuesday.svg",
      "Yardımlaşma çizelgesi. 1: Pazartesi · Mine Tohumları dağıt. 2: Salı · Irmak Kâğıtları dağıt.",
      "Kâğıtları sınıfa dağıtacak.",
      "Salı satırında Irmak’ın görevi Kâğıtları dağıt olarak yazılmış"
    ],
    "6": [
      "g2-values-pencils-within-reach.svg",
      "Ortak kalemlerin yeri. A: kalemler masanın solunda, soldaki çocuğa yakın. B: kalemler iki çocuk arasında, masanın ortasında.",
      "B; kalemler masanın ortasına konmuş.",
      "A’da kalemler bir çocuğa yakın, masanın kenarında"
    ],
    "7": [
      "g2-values-help-with-a-zipper.svg",
      "Çanta fermuarı. 1: Ece: Fermuar sıkıştı. Açmama yardım eder misin? 2: Nil: … ",
      "“Evet, istersen birlikte açalım.”",
      "Ece sıkışan fermuarı açmak için yardım istiyor"
    ],
    "9": [
      "g2-values-punctuate-the-request.svg",
      "Dört not. A: Yardım edermisin?  B: Yardım eder misin?  C: Yardım eder misin.  D: Yardımeder misin? ",
      "B notu.",
      "B’de “eder misin” ayrı ve sonda soru işareti var"
    ]
  },
  "orta": {
    "0": [
      "g2-values-reply-to-broken-model.svg",
      "Bir maket, iki söz. 1: Ege: Maket yere düştü. Bir parçası koptu. 2: Özge: … ",
      "“O zaman kırılan kâğıt maketi birlikte onarabiliriz.”",
      "Önceki kart maketin yere düştüğünü ve bir parçasının koptuğunu anlatıyor"
    ],
    "1": [
      "g2-values-who-carried-books.svg",
      "İki kısa metin. A: Yağmur yağarken bir öğrenci kitapları taşıdı. B: Kitaplar masada kaldı. Özge onları taşıdı.",
      "B; çünkü yardım edenin adı veriliyor.",
      "A’da yardım eden kişi “bir öğrenci” diye geçiyor"
    ],
    "3": [
      "g2-values-empty-or-pencil.svg",
      "Kalem kutusunun iki hâli. Önce: açık, boş kalem kutusu. Sonra: aynı açık kutunun içinde bir kalem.",
      "“İlk çizimde kutu boş, ikincide kutuya bir kalem eklenmiş.”",
      "İlk çizimde kutunun içinde bir şey yok"
    ],
    "5": [
      "g2-values-finish-donation-instruction.svg",
      "Yardım kutusu. Kitapları buraya bırakın. Sonra uygun cümleyi ekleyin..",
      "“Kitapları buraya bırakın. Islak kitapları görevliye gösterin.”",
      "Islak kitap için görevliye danışmak, kitap bırakma yönergesiyle çelişmez ve o durumda ne yapılacağını açıklar."
    ],
    "6": [
      "g2-values-two-ways-to-help.svg",
      "İki arkadaşın notu. 1: Can arkadaşının döktüğü kâğıtları topladı. 2: Duru kâğıdını unutan arkadaşına kâğıt verdi.",
      "İkisi de birinin ihtiyacını fark edip yardım etmiş.",
      "Birinci notta Can dökülen kâğıtları toplamaya yardım ediyor"
    ],
    "7": [
      "g2-values-two-help-duties.svg",
      "Kitap paylaşım listesi. 1: Mina: Yalnız kitap 2. sıra 2: Can: Kitap ve kutu başı 1. sıra 3: Cem: Yalnız kutu başı 3. sıra",
      "Can.",
      "Can’ın satırında Kitap ve Kutu başı birlikte yer alıyor"
    ],
    "9": [
      "g2-values-speak-with-example.svg",
      "Söz alırken. 1: Arkadaşının sözünü bitirmesini bekle. 2: Düşünceni bir örnekle anlat.",
      "Önce arkadaşım sözünü bitirir, sonra düşüncemi bir örnekle anlatırım.",
      "İlk yönerge arkadaşının sözünü bitirmesini beklemeni söylüyor"
    ]
  },
  "zor": {
    "0": [
      "g2-values-return-sequence.svg",
      "Üç karışık kart. A: Sahibi gelince kalemi ona verdi. B: Kalemi alıp “Kimin?” diye sordu. C: Yerde bir kalem olduğunu fark etti.",
      "C, B, A.",
      "Önce bir kalemin yerde olduğunu fark ediyor (C)"
    ],
    "1": [
      "g2-values-reason-for-thanks.svg",
      "Bir kutu, iki an. İlk an: iki çocuk kutunun birer ucunu tutuyor. Sonraki an: çocuk Sağ ol! diyor.",
      "“Biri kutuyu taşımakta zorlanırken öteki bir ucunu tuttu.”",
      "İlk çizimde iki çocuk kutunun birer ucundan tutuyor"
    ],
    "3": [
      "g2-values-quiet-reading-without-book.svg",
      "İki okuma ve oyun köşesi. A: Sessiz okuma. Raftan kitap al. B: Sesli oyun. Kendi kitabını getir.",
      "A’ya; orada kitap var ve sessiz okunuyor.",
      "A’da okuma sessiz ve raftan kitap alınabiliyor"
    ],
    "4": [
      "g2-values-care-with-books.svg",
      "Kısa metin. Sayfaları düzeltti. Kitabı özenle tuttu. Yavaşça kutuya koydu.",
      "Sayfaları düzeltip kitabı yavaşça kutuya koyması.",
      "Sayfaları düzeltmek ve kitabı yavaşça koymak, kitabın zarar görmemesine dikkat edildiğini gösteriyor"
    ],
    "6": [
      "g2-values-say-why-thankful.svg",
      "İki kapanış sözü. A: Teşekkür ederim. Görüşmek üzere. B: Islanan sayfaları birlikte düzelttiğin için sağ ol.",
      "B; çünkü hangi yardım için teşekkür edildiği belirtiliyor.",
      "A yalnız teşekkür ediyor"
    ],
    "8": [
      "g2-values-listen-before-card.svg",
      "Tanışma kartı. 1: Adını söyle. Arkadaşının adını dinle. 2: Sonra bir etkinlik kartı seç.",
      "Önce adını söyler, arkadaşının adını dinler, sonra etkinlik kartı seçer.",
      "Yönerge önce tanışmayı, sonra etkinlik seçmeyi istiyor"
    ],
    "9": [
      "g2-values-loan-help-note.svg",
      "Emanet kutusu. Emanet eden: Bora Geri almak için İpek’e danış..",
      "İpek’ten; geri alma konusunda onunla konuşulacak.",
      "Kartta Emanet eden Bora, Geri almak için İpek’e danış yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-values-drawing-drying-gap-zor-test-2.svg",
      "Eksik cümle. 1: Ece’nin resminin kenarı ıslandı. 2: …  3: Bir süre sonra resim kurudu.",
      "“Ece resmin kuruması için kâğıdı düz bir yere koydu.”",
      "Önce resmin kenarı ıslanıyor, sonunda resim kuruyor"
    ],
    "1": [
      "g2-values-two-thank-you-details-zor-test-2.svg",
      "İki teşekkür notu. 1: Duru: Yırtık sayfamı düzeltmeme yardım ettin. 2: İpek: Teşekkür ederim. Yarın görüşürüz.",
      "Duru; kitabındaki yırtık sayfayı birlikte düzelttiklerini söylemiş.",
      "Duru yırtık sayfayı birlikte düzeltme işini anıyor"
    ],
    "3": [
      "g2-values-lost-glove-cover-zor-test-2.svg",
      "Bulunan Eldiven. Kapak çizimi: yerde bir eldiven ve ona bakan çocuk.",
      "Bir öğrenci düşen eşyayı sahibine verebilir.",
      "Başlık bulunan eşya ile ilgili"
    ],
    "4": [
      "g2-values-comma-in-address-zor-test-2.svg",
      "Üç seslenme kartı. A: Ege, ve Ezgi sizi bekliyoruz. B: Ege ve Ezgi, sizi bekliyoruz. C: Ege ve Ezgi sizi, bekliyoruz.",
      "“Ege ve Ezgi, sizi bekliyoruz.”",
      "Virgül, seslenilen iki adın ardından gelir"
    ],
    "6": [
      "g2-values-delivery-note-limit-zor-test-2.svg",
      "Görev kartı. Paketi teslim eden: Defne Teslim yeri: Sınıf kapısı.",
      "Paketin içinde ne olduğu.",
      "Kartta görevli ve teslim yeri yazılı"
    ],
    "7": [
      "g2-values-room-for-two-pictures-zor-test-2.svg",
      "Pano değişikliği. A: bir resim asılı. B: ilk resim duruyor; yanına bir resim eklenmiş.",
      "“İkinci çizimde iki resme de aynı panoda yer açılmış.”",
      "A’da bir resim asılı"
    ],
    "9": [
      "g2-values-missing-reading-place-zor-test-2.svg",
      "Okuma Saati duyurusu. Gün: Çarşamba. Yer satırı boş bırakılmış.",
      "Okuma nerede yapılacak?",
      "Duyuruda etkinliğin adı ve çarşamba günü yapılacağı söyleniyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-degerlerimizle-variz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g2-values-pencils-within-reach.svg','g2-values-two-help-duties.svg','g2-values-care-with-books.svg','g2-values-room-for-two-pictures-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=degerlerimizle-variz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
