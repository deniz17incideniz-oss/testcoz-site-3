import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-ataturk-letter-i.svg",
      "Dört harf kartı. Kartlar soldan sağa: A: I, B: i, C: İ, D: l.",
      "C kartında.",
      "Küçük i büyüyünce İ olur; üzerindeki nokta kalır"
    ],
    "1": [
      "g1-ataturk-class-banner.svg",
      "Bayram panosu. 1: Ela harfleri kesti. Harfleri masaya koydu. 2: Ata harfleri dizdi. Panoya “23 Nisan” yazdı.",
      "Harfleri dizdi.",
      "İlk kartta harfleri Ela kesiyor"
    ],
    "3": [
      "g1-ataturk-okul-tiles.svg",
      "İki hece kartı. Kartlar soldan sağa: 1: ku, 2: tu.",
      "Kutu",
      "Birinci kartta ku, ikinci kartta tu yazıyor"
    ],
    "4": [
      "g1-ataturk-april-invitation.svg",
      "Okuldan bir davet. 23 Nisan Gösterisi Yer: Okul bahçesi.",
      "Okul bahçesine.",
      "Davetin Yer satırı gösterinin nerede olacağını söylüyor"
    ],
    "6": [
      "g1-ataturk-word-start-clue.svg",
      "Dört sözcük kartı. Kartlar soldan sağa: A: kutu, B: olta, C: lale, D: etek.",
      "C kartı.",
      "C kartında lale yazıyor"
    ],
    "7": [
      "g1-ataturk-shared-reading.svg",
      "Bir kitap, iki okur. 1: İpek kitabı açtı. Resmine baktı. 2: Ali yanına oturdu. Birlikte kitabı okudular.",
      "Birlikte kitabı okudular.",
      "İkinci kartta Ali oturuyor ve iki çocuk birlikte kitabı okuyor"
    ],
    "9": [
      "g1-ataturk-assembly-date-card.svg",
      "Tarih kartı. 23 Nisan 1920 Türkiye Büyük Millet Meclisi açıldı..",
      "1920",
      "Kartta 23 Nisan 1920 yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-ataturk-sound-filter.svg",
      "Sözcük kartları. Kartlar soldan sağa: A: okul, B: olan, C: kutu, D: lale.",
      "A kartındaki okul.",
      "Okul sözcüğünün ilk harfi o, son harfi l"
    ],
    "1": [
      "g1-ataturk-unlabeled-picture.svg",
      "Panoda bir fotoğraf. 1: Ela fotoğrafın altına baktı. Fotoğrafın altında yazı yoktu. 2: Panoya küçük bir not ekledi. Notta törenin yeri yazıyordu.",
      "Fotoğrafa bakanlar törenin yerini öğrensin diye.",
      "İlk kartta fotoğrafın altında bilgi yok"
    ],
    "3": [
      "g1-ataturk-two-festival-notes.svg",
      "İki duyuru. A: Şiir prova yeri: Sınıf B: Gösteri yeri: Okul bahçesi.",
      "Önce sınıfa, sonra okul bahçesine.",
      "A duyurusuna göre prova sınıfta"
    ],
    "4": [
      "g1-ataturk-bird-syllable-tiles.svg",
      "Hece taşları. Kartlar soldan sağa: 1: ka, 2: nat, 3: le.",
      "1, sonra 2.",
      "Birinci taş ka, ikinci taş nat"
    ],
    "6": [
      "g1-ataturk-festival-poem.svg",
      "Bayram şiiri. 1: Dizildik bahçede yan yana, Şiir okuduk sıra sıra. 2: Alkış geldi arkadaşlardan, Sesler yayıldı dört yana.",
      "Şiir okuduk sıra sıra.",
      "“Şiir okuduk sıra sıra” sözü herkesin sırası gelince okuduğunu anlatır"
    ],
    "7": [
      "g1-ataturk-exhibit-three-steps.svg",
      "Fotoğraf köşesi. 1: İpek bir fotoğraf seçti. Fotoğraf kâğıttaydı. 2: Altına kısa bir not yazdı. Notta çekildiği yer vardı. 3: İkisini panoya astı. Arkadaşları notu okudu.",
      "Altına kısa bir not yazdı.",
      "Birinci adım fotoğraf seçmek, üçüncü adım asmak"
    ],
    "9": [
      "g1-ataturk-letter-pairs.svg",
      "Harf eşleştirmeleri. Kartlar soldan sağa: A: O → o, B: K → k, C: U → l, D: L → l.",
      "C kartında.",
      "C kartında U ile l eşleştirilmiş"
    ]
  },
  "zor": {
    "0": [
      "g1-ataturk-rehearsal-clues.svg",
      "Gösteri hazırlığı. A: İpek şiir kartını açtı. Şiiri yavaşça okudu. B: Ali iki dizeyi duyamadı. İpek’ten tekrar istedi.",
      "Ali iki dizeyi duyamadı.",
      "B kartında Ali’nin iki dizeyi duyamadığı yazıyor"
    ],
    "1": [
      "g1-ataturk-classroom-sign-tiles.svg",
      "Sözcük parçaları. Kartlar soldan sağa: A: ol, B: ok, C: ul, D: ta.",
      "B, sonra C.",
      "B kartında ok, C kartında ul yazıyor"
    ],
    "3": [
      "g1-ataturk-meclis-label.svg",
      "Meclis köşesi. İlk toplantı: 23 Nisan 1920 Kent: Ankara.",
      "İlk toplantıya kimler geldi?",
      "Etiket Ankara’yı ve 23 Nisan 1920’yi veriyor"
    ],
    "4": [
      "g1-ataturk-program-order.svg",
      "Üç gösteri kartı. A: Şiir okundu. Sonra şarkı söylendi. B: Sunucu herkesi selamladı. Şiiri okumak için Ali’yi çağırdı. C: Çocuklar seyirciyi selamladı. Gösteri sona erdi.",
      "B, A, C.",
      "Sunucu önce Ali’yi çağırır (B)"
    ],
    "5": [
      "g1-ataturk-question-box.svg",
      "Sergide soru kutusu. A: Bu fotoğraf nerede çekilmiş? B: Bu şiiri kim okuyacak?.",
      "A sorusunu.",
      "A sorusu fotoğrafın nerede çekildiğini araştırıyor"
    ],
    "7": [
      "g1-ataturk-find-common-middle.svg",
      "Dört sözcük. Kartlar soldan sağa: A: kol, B: kul, C: tel, D: kan.",
      "A ve B.",
      "A’da kol, B’de kul yazıyor"
    ],
    "9": [
      "g1-ataturk-caption-evidence.svg",
      "İki sergi etiketi. A: Bu, eski okulun fotoğrafı. Fotoğrafın yılı yazmıyor. B: Bu, bayram töreninin resmi. Resmi İpek çizdi.",
      "Bayram töreni.",
      "B etiketi hem İpek’in çizdiğini hem de resmin bir bayram törenini gösterdiğini söylüyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-ataturk-rainy-program-zor-test-2.svg",
      "Program değişti. 1: İlk duyuru: Bahçede buluşun. Sonra yağmur başladı. 2: Yeni duyuru: Salona gelin. Şiir orada okunacak.",
      "Yeni duyuruyu, çünkü yer değişmiş.",
      "Önce bahçe denmiş ama yağmurdan sonra yeni duyuru salona çağırıyor"
    ],
    "1": [
      "g1-ataturk-second-letter-change-zor-test-2.svg",
      "Bir harf değişiyor. Kartlar soldan sağa: 1: k, 2: a, 3: l.",
      "kol",
      "K, a, l dizisinde yalnız a değişiyor"
    ],
    "2": [
      "g1-ataturk-class-log-zor-test-2.svg",
      "Sınıfın günlüğü. 1: Ali fotoğrafı panoda gördü. Altında bir tarih vardı. 2: Tarihi defterine yazdı. Fotoğrafı yerinden almadı.",
      "Hayır, çünkü yılın sayısı yazılmamış.",
      "Not Ali’nin tarihi yazdığını söylüyor ama tarihin ne olduğunu vermiyor"
    ],
    "4": [
      "g1-ataturk-museum-sign-zor-test-2.svg",
      "Sergi girişindeki yazı. Fotoğraflara bakabilirsiniz. Sorunuzu çıkışta görevliye sorun..",
      "Çıkışta görevliye sormak.",
      "Girişteki yazı, soruların çıkışta görevliye sorulacağını belirtiyor"
    ],
    "5": [
      "g1-ataturk-matching-name-cards-zor-test-2.svg",
      "Üç başlık kartı. Kartlar soldan sağa: A: ali, B: ALi, C: Ali.",
      "C kartında.",
      "C’de Ali yazıyor: A büyük, l ve i küçük"
    ],
    "7": [
      "g1-ataturk-shared-stage-meaning-zor-test-2.svg",
      "Kısa bir şiir. 1: Birlikte astık resmi, Birlikte okuduk şiiri. 2: Herkes emek verdi, Böyle hazırlandı sergi.",
      "Birçok kişi bir iş yaptı.",
      "“Herkes emek verdi” dizesi, sergiye birden fazla kişinin katkıda bulunduğunu gösteriyor"
    ],
    "9": [
      "g1-ataturk-booklet-evidence-zor-test-2.svg",
      "Kitapçığın sayfaları. 1: Kapak: Meclisin İlk Günü İçinde iki resim var. 2: İlk sayfada bir bilgi notu: Toplantı Ankara’da yapıldı.",
      "Toplantının hangi kentte yapıldığını.",
      "Kapakta kitapçığın konusu var"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-mustafa-kemalden-ataturke-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} letter cards, short reading and event sequence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g1-ataturk-class-banner.svg','g1-ataturk-festival-poem.svg','g1-ataturk-program-order.svg','g1-ataturk-rainy-program-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=mustafa-kemalden-ataturke&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
