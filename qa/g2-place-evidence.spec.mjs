import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-place-bridge-falls.svg",
      "Solda suyun üstünde kemerli Taş Köprü; sağda kayalardan suyun aktığı Şelale çizilmiş.",
      "Önce köprü, sonra şelale",
      "Köprü taşlardan yapılmış ve suyun üstünden geçmeyi sağlıyor"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-kolay-test-1-soru-2.svg",
      "Sergi salonu levhasında Eserlere dokunmadan bakın ve Gördüklerinizi not edebilirsiniz yazıyor.",
      "Vitrinin önünden bakıp not almak",
      "Levha esere dokunmadan bakmayı istiyor"
    ],
    "3": [
      "g2-place-research-cards.svg",
      "A kartında mutfak defterinden mercimek çorbası tarifi, B kartında belediyenin resmî sitesindeki hizmetler sayfası var.",
      "B kartı",
      "B, belediyenin resmî hizmetler sayfası"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-kolay-test-1-soru-5.svg",
      "Şemsi Efendi Okulu Selanik, Manastır Askerî İdadisi Manastır, Harp Okulu İstanbul ile eşleştirilmiş.",
      "Şemsi Efendi Okulu",
      "Şemsi Efendi Okulu satırında Selanik yazıyor"
    ],
    "6": [
      "g2-place-children-program.svg",
      "Program kartında 23 Nisan tarihi, çocuk korosu ve sınıfların hazırladığı gösteriler yazıyor.",
      "Ulusal Egemenlik ve Çocuk Bayramı",
      "Kartta 23 Nisan ve çocukların okul gösterisi yazıyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-kolay-test-1-soru-8.svg",
      "Ekin komşusuna uğrayıp iyi bayramlar diliyor. Defne uzaktaki dedesini arayıp iyi bayramlar diliyor.",
      "Bayram dileklerini paylaşmaları",
      "Bir kartta evde, diğerinde telefonda bayram dileği var"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-kolay-test-1-soru-10.svg",
      "Solda Çiçekli alan, sağda dik çizgilerle işaretli Çizgili alan var. Alttaki yazı gözlem için çizgili alanda durulmasını istiyor.",
      "Çizgili gözlem alanında",
      "Levha, çizgili kısmın gözlem alanı olduğunu gösteriyor"
    ]
  },
  "orta": {
    "0": [
      "g2-place-castle-cave.svg",
      "Solda taş duvar ve kuleleri olan Eski Kale, sağda kayalığın içinde Mağara var.",
      "Kale sonra Mağara",
      "Kaleyi insanlar inşa etmiş; mağara kayalıkta doğal olarak oluşmuş"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-2.svg",
      "A’da Duyurular sitede yazıyor ve kaynak belirtilmemiş. B’de Duyurular belediye sitesinde yazıyor ve kaynak belediyenin kendi sayfası.",
      "B",
      "B hem ‘duyurular belediye sitesinde’ bilgisini hem de belediyenin kendi sayfasını kaynak olarak belirtmiş"
    ],
    "3": [
      "g2-place-school-sequence.svg",
      "Açık kartlarda 1 Şemsi Efendi Okulu ve 3 Manastır Askerî İdadisi. Karışan kartlarda 2 Selanik Askerî Rüştiyesi ve sıra numarası olmayan İstanbul Harp Okulu.",
      "Selanik Askerî Rüştiyesi",
      "Verilen sıra kartlarında Şemsi Efendi Okulu 1, Selanik Askerî Rüştiyesi 2, Manastır Askerî İdadisi 3 numaralıdır"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-5.svg",
      "Panoda 29 Ekim, Cumhuriyet Bayramı ve Cumhuriyetin ilanını anıyoruz yazıyor.",
      "Cumhuriyetin ilanını anlatan canlandırma yapmak",
      "Panoda 29 Ekim Cumhuriyet Bayramı olduğu ve Cumhuriyetin ilanının anıldığı yazıyor"
    ],
    "6": [
      "g2-place-check-holiday-posters.svg",
      "A afişinde Cumhuriyet Bayramı başlığı ve 23 Nisan tarihi, B’de Zafer Bayramı başlığı ve 30 Ağustos tarihi var.",
      "B afişi",
      "A’nın başlığı Cumhuriyet Bayramı ama tarihi 23 Nisan"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-8.svg",
      "Gezi günü suyun kayanın üzerinden aşağı döküldüğü yazıyor. Su miktarı ölçülmemiş, geçmişi araştırılmamış.",
      "Su kayaların üzerinden aşağıya dökülüyor.",
      "Görsel not, yalnız gezide görülen suyun kayalardan aşağı döküldüğünü gösteriyor"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-10.svg",
      "19 Mayıs kartında okulca anma töreni ve spor gösterisi, 23 Nisan kartında okulca bayram kutlaması ve çocuk korosu var.",
      "İkisinde de özel bir gün birlikte anılıyor veya kutlanıyor.",
      "19 Mayıs kartında spor gösterisi, 23 Nisan kartında çocuk korosu var"
    ]
  },
  "zor": {
    "1": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-2.svg",
      "Doğal gölet, koruluk ve tarihî Eski Köprü açık. Tarih müzesi kapalı.",
      "Gölet ile Eski Köprü",
      "Gölet doğal bir yer; açık olan Eski Köprü tarihî bir yapı"
    ],
    "3": [
      "g2-place-visit-conflict.svg",
      "Broşürde pazar açık ve basım tarihi yok; sohbet mesajında pazar kapalı ve gönderim tarihi yok.",
      "Güncel resmî ziyaret bilgisini bir yetişkinle kontrol etmeli.",
      "Kartlar pazar günü için farklı bilgi veriyor, ikisinin de tarihi yok"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-5.svg",
      "Kapı çiziminde yarım daire biçiminde dizilmiş taşlar; onarım kaydında yenileme zamanı belirtilmemiş yazıyor.",
      "Yalnız taş kemer gördüğünü",
      "Çizim kapının üstündeki taş kemeri gösteriyor"
    ],
    "6": [
      "g2-place-bayram-shared.svg",
      "A ailesi yakınlarını evde ziyaret edip bayramlaştı. B ailesi uzaktaki yakınına sesli mesajla iyi bayramlar diledi.",
      "Birbirini hatırlayıp bağlarını canlı tutmak",
      "Bir aile evde ziyaret ediyor, diğeri uzaktaki yakınına sesli dilek iletiyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-8.svg",
      "Selanik kartı Askerî Rüştiye, Manastır kartı Askerî İdadi adlarını veriyor.",
      "Öğreniminde birden fazla şehir",
      "Seçilen öğrenim kayıtlarında hem Selanik hem Manastır var"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-10.svg",
      "A girişte sıra bekleniyor, B eski yapının taş suru var, C bilet alınıyor, D su kayalardan dökülüyor.",
      "B ve D",
      "B eski bir taş yapının parçasını, D ise kaya üzerinden doğal olarak akan suyu anlatıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-place-protect-forest-zor-test-2.svg",
      "A eski saat kulesinin taş kapısını, B müzenin saat dokuzda açıldığını, C ormandaki ağaçları seyredip patikadan ayrılmamayı yazıyor.",
      "C",
      "C hem doğal ormanı tanıtıyor hem ziyaretçiyi patikada kalmaya yönlendiriyor"
    ],
    "2": [
      "g2-place-compare-venue-zor-test-2.svg",
      "Resmî duyuruda yer Belediye salonu. Ekin Okul bahçesi, Ada Belediye salonu kaydetmiş.",
      "Ekin’in kaydında",
      "Duyuruda sergi belediye salonunda"
    ],
    "3": [
      "g2-place-student-scope-zor-test-2.svg",
      "A Selanik'te rüştiye öğrencisi, B Manastır’da idadi öğrencisi ve C Cumhurbaşkanlığı görevi.",
      "C",
      "C, Atatürk’ün öğrenciliğinden sonraki bir görevini anlatır"
    ],
    "5": [
      "g2-place-pair-events-zor-test-2.svg",
      "A 29 Ekim Cumhuriyet şiirleri, B 23 Nisan çocuk gösterisi, C 29 Ekim Cumhuriyet resimleri.",
      "Yalnız A ve C",
      "A ve C’nin tarihi 29 Ekim; ikisi Cumhuriyet Bayramı için farklı etkinlikler"
    ],
    "7": [
      "g2-place-organizer-time-zor-test-2.svg",
      "Düzenleyen Belediye, buluşma yeri Okul bahçesi, başlangıç 10.00, bitiş 14.00.",
      "Belediye • 10.00",
      "İlanda geziyi düzenleyen belediye, başlangıç ise 10.00"
    ],
    "9": [
      "g2-place-found-versus-made-zor-test-2.svg",
      "A taş kâse, yapım yeri Bu ilçe. B kil kandil, bulunduğu yer Bu ilçe, yapım yeri Belirtilmemiş.",
      "Yapım yeri yalnız A’da belirtilmiş.",
      "A’da yapım yeri ‘Bu ilçe’"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} local places, records and commemorations diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-place-bridge-falls.svg','g2-place-school-sequence.svg','g2-place-check-holiday-posters.svg','g2-place-visit-conflict.svg','g2-place-found-versus-made-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=yasadigim-yer-ve-ulkem&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
