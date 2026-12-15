import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-community-swap-roles.svg",
      "Bir ev: Kitapları konularına göre ayırır. Başka bir ev: Konu kutuları için etiket yazar.",
      "Kitapları bulmayı ve takas etmeyi kolaylaştırmak",
      "Bir ev kitapları ayırıyor, diğeri kutulara etiket hazırlıyor"
    ],
    "3": [
      "g3-community-book-chain.svg",
      "Soldan sağa: Matbaa kitabı basar, Dağıtım kitabı taşır, Kütüphane kitabı ödünç verir. Oklar bu sırayı gösterir.",
      "Kitabı matbaadan kütüphaneye taşımak",
      "Kitap zaten basılmış"
    ],
    "8": [
      "g3-community-market-trades.svg",
      "Terzi: Kumaş eşyaları diker ve onarır. Manav: Meyve ve sebzeleri tartıp satar.",
      "Terziye; sapı yeniden dikebilir.",
      "Ekin’in sorunu çantanın sapı"
    ]
  },
  "orta": {
    "1": [
      "3-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-2.svg",
      "A Avlu: üstü açık, ev işareti yok. B Küçük oda: ev işareti var, girişte 1 basamak. C Salon: ev işareti var, düz giriş. Ev işareti kapalı yer demek.",
      "C: Salon",
      "Yağmur nedeniyle kapalı yer gerekiyor; ev işareti B ve C’de var"
    ],
    "2": [
      "g3-community-glove-request.svg",
      "İhtiyaç fişi: 4 çift küçük boy gerekiyor. Kutudaki eldivenler: 2 çift küçük, 3 çift büyük.",
      "Duyuruda iki çift küçük eldiven gerektiğini belirtmek",
      "Fişte dört çift küçük eldiven isteniyor"
    ],
    "5": [
      "g3-community-bench-trades.svg",
      "Marangoz: Gevşek tahtayı onarır. Boyacı: Hazır yüzeyi boyar.",
      "Önce marangoz gevşek tahtayı onarsın, sonra boyacı bankı boyasın.",
      "Marangoz tahtayı önce sağlamlaştırır"
    ],
    "8": [
      "g3-community-sign-supplies.svg",
      "Karton: 2 büyük karton Yön işareti: 2 hazır ok",
      "Her ekibe bir karton ve bir ok vermek",
      "Bir ekip iki farklı parça kullanıyor: levha için karton ve yön için ok"
    ],
    "9": [
      "3-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-10.svg",
      "Masalar açılmadan: Kitapları konu etiketleriyle ayır. Etkinlik biter bitmez: Kalan kitapları kutuda topla.",
      "Önce konu etiketi, sonra toplama kutusu",
      "Konu etiketi masalar açılmadan kitapları ayırmak için hazır olmalı"
    ]
  },
  "zor": {
    "1": [
      "3-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-2.svg",
      "Sorun: Sıradakiler yağmurda ıslanıyor. Plan: Öğretmen ve görevli yer seçti. Uygulama: Sıra saçak altına alındı.",
      "Bekleyenler yeni yere geçince kuru kalabiliyor mu?",
      "İlk karttaki sorun sıranın ıslanması"
    ],
    "5": [
      "g3-community-volunteer-slots.svg",
      "Saatler 10.00 ve 11.00. Ece iki saatte de uygun. İpek 10.00’da uygun, 11.00’da dolu. Arda 10.00’da dolu, 11.00’da uygun.",
      "10.00 Ece ve İpek; 11.00 Arda",
      "10.00’da uygun iki kişi Ece ve İpek"
    ],
    "7": [
      "3-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-8.svg",
      "A: Kulplu taşıma kutuları hazırlandı. B: Katılanlar eşyayı bu kutularla daha rahat taşıdıklarını söyledi. C: Koridora iki afiş asıldı.",
      "A ve B",
      "A yapılan işi, yani kulplu taşıma kutularının hazırlandığını kaydediyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-community-seedling-help-zor-test-2.svg",
      "A: Torbalara fide türünü yazdı. B: Torbalara taşıma kulpu taktı. C: Masaya örtü hazırladı.",
      "A ve B",
      "A torbaların türünü gösterir"
    ],
    "2": [
      "g3-community-garden-sign-zor-test-2.svg",
      "Giriş altta. Ortak yolda önce Levha noktası var. Yol sonra sol ve sağ olarak ayrılıyor. A masası solda, fide teslimi; B masası sağda, dikim örneği.",
      "Sağ: B masası, dikim örneği",
      "Levhadan sonra sol kol A masasına gider ve orada fide teslimi var"
    ],
    "4": [
      "g3-community-sign-team-zor-test-2.svg",
      "A: Masanın süsünü hazırlamış. B: Kısa ve anlaşılır metin yazmış. C: Girişi gösteren çizim hazırlamış.",
      "B ve C",
      "B basit sözcüklerle kısa duyuru yazıyor"
    ],
    "6": [
      "g3-community-notice-three-zor-test-2.svg",
      "A • Büyük yazı: Bahçe girişi. Saat yazmıyor. B • Küçük yazı: Bahçe girişi. Saat 11.00. C • Büyük yazı: Bahçe girişi. Saat 11.00.",
      "C kartı",
      "C’de büyük yazı, yer ve saat birlikte var"
    ],
    "7": [
      "g3-community-wait-count-zor-test-2.svg",
      "A etkinliği: Başta 3, sonda 5 kişi bekliyor. B etkinliği: Başta 6, sonda 2 kişi bekliyor.",
      "A 3’ten 5’e çıkmış; B 6’dan 2’ye inmiş.",
      "A için son sayı beş, ilk sayı üç; artmış"
    ],
    "9": [
      "g3-community-pending-arrow-zor-test-2.svg",
      "Masaları aç: Yapıldı. Gelen kutuları ayır: Yapıldı. Girişe yön oku koy: Henüz yapılmadı.",
      "Giriş için yön okunu yerleştirmek",
      "Masaların açıldığı ve kutuların ayrıldığı işaretlenmiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-hayat-bilgisi-ailem-ve-toplum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} community work and participation evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-community-swap-roles.svg','g3-community-book-chain.svg','3-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-2.svg','g3-community-bench-trades.svg','g3-community-garden-sign-zor-test-2.svg','g3-community-volunteer-slots.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=ailem-ve-toplum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
