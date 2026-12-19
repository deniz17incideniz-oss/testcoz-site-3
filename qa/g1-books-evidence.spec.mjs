import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-books-two-covers.svg",
      "İki kitap kapağı. A: Bir Tohum; çizim: saksıda büyüyen bitki. B: Deniz Balığı; çizim: balık.",
      "B kapağındaki Deniz Balığı’nı.",
      "B kapağında Deniz Balığı yazıyor ve bir balık çizilmiş"
    ],
    "1": [
      "g1-books-letter-cedilla.svg",
      "Dört harf kartı. Kartlar soldan sağa: A: c, B: ç, C: Ç, D: C.",
      "C kartında.",
      "B’de küçük ç, C’de büyük Ç var"
    ],
    "3": [
      "g1-books-borrowed-book.svg",
      "Kitaplıkta bir gün. 1: Cem rafa baktı. Kapakta bir balık gördü. 2: Kitabı ödünç aldı. Evde kardeşiyle okudu.",
      "Kapakta bir balık vardı.",
      "Birinci kartta Cem kapaktaki balığı görüyor"
    ],
    "4": [
      "g1-books-bag-syllables.svg",
      "İki hece. Kartlar soldan sağa: 1: çan, 2: ta.",
      "çanta",
      "Çan ve ta hecelerini bu sırayla birleştirince çanta olur."
    ],
    "6": [
      "g1-books-reading-corner-sign.svg",
      "Okuma köşesi. Sessizce okuyun. Kitapları sepete bırakın..",
      "Sepete.",
      "Tabelanın ikinci satırı kitapları sepete bırakmayı söylüyor"
    ],
    "7": [
      "g1-books-f-start.svg",
      "Dört sözcük kartı. Kartlar soldan sağa: A: kitap, B: çanta, C: fener, D: ceviz.",
      "C kartındaki fener.",
      "Fener sözcüğünün başlangıcında f sesi duyulur"
    ],
    "9": [
      "g1-books-name-title-slip.svg",
      "Kitap bilgi kartı. Kitabın adı: Yeşil Dal Yazan: Şule Kaya.",
      "Yazan: Şule Kaya yazan satırda.",
      "“Yazan” satırında yazarın adı görülür"
    ]
  },
  "orta": {
    "0": [
      "g1-books-g-breve-search.svg",
      "Dört sözcük. Kartlar soldan sağa: A: göl, B: bağ, C: dal, D: cam.",
      "B kartında.",
      "B’de bağ yazıyor"
    ],
    "1": [
      "g1-books-page-turn.svg",
      "Hikâyenin iki sayfası. 1: Pelin dışarıda oynuyordu. Birden yağmur başladı. 2: Pelin eve döndü. Pencerenin önünde kitap okudu.",
      "Yağmurun başlaması.",
      "Birinci kartta Pelin dışarıda oynarken yağmur başlıyor"
    ],
    "3": [
      "g1-books-cover-clue-match.svg",
      "İki yeni kitap. A: Gökteki Ay; çizim: hilal biçiminde ay. B: Yağmur Günü; çizim: bulut ve damlalar.",
      "B, çünkü adında yağmur var ve damlalar çizilmiş.",
      "B kapağındaki Yağmur Günü adı ve buluttan düşen damlalar hava olayını düşündürür"
    ],
    "4": [
      "g1-books-borrow-slip.svg",
      "Kitaplık fişi. Kitap: Parkta Bir Gün Alış: Pazartesi Geri veriş: Perşembe.",
      "Perşembe.",
      "Fişte Pazartesi alış günü"
    ],
    "6": [
      "g1-books-read-poem.svg",
      "Kitap açılınca. 1: Kitabı açtım, bir orman, Dallar arasında kuşlar. 2: Sayfayı çevirdim usulca, Gözümde canlandı ağaçlar.",
      "Hayalinde.",
      "“Gözümde canlandı ağaçlar” sözü, okurken ağaçları hayal ettiğini anlatır"
    ],
    "7": [
      "g1-books-lost-page.svg",
      "Sayfa işareti. 1: Şule dördüncü sayfada durdu. Araya bir ayraç koydu. 2: Ertesi gün kitabı açtı. Ayraç aynı yerdeydi.",
      "Okumayı bıraktığı sayfayı.",
      "Ayraç Şule durduğunda dördüncü sayfaya kondu"
    ],
    "9": [
      "g1-books-hava-pairs.svg",
      "Büyük ve küçük harfler. Kartlar soldan sağa: A: J → j, B: H → h, C: V → f, D: P → p.",
      "C kartındaki f.",
      "C’de büyük V’nin yanına f konmuş"
    ]
  },
  "zor": {
    "0": [
      "g1-books-title-and-picture.svg",
      "Kapaklardan ipucu bul. A: Rüzgârda Uçan; çizim: havada uçan bir uçurtma. B: Küçük Tren; çizim: raylı araç.",
      "A kapağında.",
      "A kapağında ipi olan bir uçurtma çizilmiş"
    ],
    "1": [
      "g1-books-contents-place.svg",
      "İçindekiler. Yağmur Oyunu — sayfa 4 Kayıp Fener — sayfa 8 Kuşların Bahçesi — sayfa 12.",
      "8. sayfadan.",
      "İçindekilerde Kayıp Fener başlığının karşısında 8 yazıyor"
    ],
    "3": [
      "g1-books-loan-timeline.svg",
      "Üç karışık kart. A: Buse kitabı eve götürdü. Akşam iki sayfa okudu. B: Buse kitaplıktan kitap seçti. Görevli fişi verdi. C: Buse kitabı geri getirdi. Görevli fişe tarih yazdı.",
      "B, A, C.",
      "B’de kitap seçiliyor ve fiş alınıyor"
    ],
    "4": [
      "g1-books-dot-or-tail.svg",
      "Ortadaki harfe dikkat. Kartlar soldan sağa: A: c, B: ç, C: g, D: ş.",
      "A kartında.",
      "Gece sözcüğünü g-e-c-e diye oku"
    ],
    "5": [
      "g1-books-reading-log.svg",
      "İki okuma notu. A: İlk gün: Deniz kitabı açtı. Sayfa 3’e kadar okudu. B: Ertesi gün: Deniz devam etti. Sayfa 5’e kadar okudu.",
      "Önce 3. sayfaya, sonra 5. sayfaya kadar okudu.",
      "İlk gün 3"
    ],
    "7": [
      "g1-books-two-shelves.svg",
      "Kitaplık etiketleri. A: Öyküler B: Hayvanlar hakkında bilgiler.",
      "B, çünkü etikette hayvanlar hakkında bilgi yazıyor.",
      "B rafının etiketi aranan konuyu doğrudan söylüyor"
    ],
    "9": [
      "g1-books-two-short-openings.svg",
      "İki metinden başlangıç. A: Tavşan bir mektup yazdı. Onu kaplumbağaya yolladı. B: Tavşanların kulakları uzundur. Kulaklarıyla sesleri duyarlar.",
      "A, çünkü tavşan mektup yazıp yolluyor.",
      "A’da bir kahraman art arda iki iş yapıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-books-lost-book-tag-zor-test-2.svg",
      "Bulunan kitap için not. Kitap: Mavi Çatı Sınıf: 1-B Raf: Alt raf.",
      "Alt rafa.",
      "Notta sınıf 1-B, kitap Mavi Çatı olarak verilmiş"
    ],
    "1": [
      "g1-books-hard-g-soft-g-zor-test-2.svg",
      "Harfleri karşılaştır. Kartlar soldan sağa: A: göl, B: yağ, C: gül.",
      "B kartında.",
      "B’de yağ yazıyor; son harf ğ"
    ],
    "2": [
      "g1-books-what-cover-cannot-tell-zor-test-2.svg",
      "Bir kitabın iki yüzü. 1: Ön kapak: Kaybolan Anahtar Yazan: Pınar Demir 2: Arka kapak: Küçük bir özet Ela anahtarını aramaya başlar.",
      "Ela anahtarı nerede buluyor?",
      "Ön kapakta yazar yazıyor, arkada Ela’nın neyi aradığı söyleniyor"
    ],
    "4": [
      "g1-books-reading-aloud-poem-zor-test-2.svg",
      "Okuma şiiri. 1: Sen bir dize okudun, Ben bir dize söyledim. 2: Sıra bana gelince Kaldığım yeri buldum.",
      "“Sen bir dize okudun, ben bir dize söyledim.”",
      "İkinci söz önce bir çocuğun, sonra diğerinin bir dize okuduğunu birlikte anlatıyor"
    ],
    "5": [
      "g1-books-change-c-to-cedilla-zor-test-2.svg",
      "Üç harf taşı. Kartlar soldan sağa: 1: c, 2: a, 3: n.",
      "çan",
      "Başta c-a-n var"
    ],
    "7": [
      "g1-books-earlier-due-date-zor-test-2.svg",
      "İki ödünç fişi. A: Minik Bahçe — Salı geri ver B: Martının Sesi — Cuma geri ver.",
      "Minik Bahçe’yi, çünkü salı cumadan önce.",
      "Fişlerde Minik Bahçe için salı, Martının Sesi için cuma yazıyor"
    ],
    "9": [
      "g1-books-wrong-bookmark-zor-test-2.svg",
      "Karışan ayraçlar. 1: Cem mavi ayracı açtı. En son okuduğu yer değildi. 2: Kırmızı ayracı açınca okuduğu son dizeyi gördü.",
      "Kırmızı ayraçta daha önce okuduğu son dizeyi gördü.",
      "Mavi ayracın gösterdiği yer tanıdık değildi"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-yol-arkadasimiz-kitaplar-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} book covers, reading clues and word cards diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g1-books-two-covers.svg','g1-books-read-poem.svg','g1-books-loan-timeline.svg','g1-books-wrong-bookmark-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=yol-arkadasimiz-kitaplar&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
