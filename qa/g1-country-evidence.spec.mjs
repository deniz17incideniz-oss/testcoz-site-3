import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-country-neighborhood-map.svg",
      "Mahalle krokisi. Üst sırada solda Okul, sağda Park; alt sırada solda Müze, sağda Kütüphane. Yollar ortada kesişiyor.",
      "Park",
      "Okul üst sıranın solunda, Park sağında"
    ],
    "1": [
      "g1-country-country-card.svg",
      "Ülkemiz. Bilgi, Adı. Ülke, Türkiye. Başkent, Ankara. Para birimi, Türk lirası.",
      "Ankara",
      "Başkent satırında Ankara yazıyor"
    ],
    "3": [
      "g1-country-flag-symbols.svg",
      "Bayrağımız. Kırmızı dikdörtgen üzerinde beyaz ay ve beş köşeli yıldız.",
      "Ay ve yıldız.",
      "Bayrağımız kırmızı zemin üzerindeki beyaz ay ve yıldızla tanınır"
    ],
    "4": [
      "g1-country-ataturk-family.svg",
      "Atatürk bilgi kartı. Bilgi, Adı. Annesi, Zübeyde Hanım. Babası, Ali Rıza Efendi.",
      "Zübeyde Hanım",
      "Annesi satırında Zübeyde Hanım yazıyor"
    ],
    "6": [
      "g1-country-april-calendar.svg",
      "Bayram takvimi. Gün, Bayram. 23 Nisan, Çocuk Bayramı. 29 Ekim, Cumhuriyet Bayramı.",
      "23 Nisan",
      "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı’dır"
    ],
    "7": [
      "g1-country-anthem-ceremony.svg",
      "Tören programı. Bayrak töreni İstiklâl Marşı Sınıflara dönüş.",
      "İstiklâl Marşı.",
      "Programın ikinci satırı İstiklâl Marşı"
    ],
    "9": [
      "g1-country-holiday-visit.svg",
      "Bayram ziyareti. Ada: Bayramınız kutlu olsun! Nisa: Teşekkür ederim..",
      "Bayram gelmiş, Nisa teşekkür etmiş.",
      "Ada bayram kutlaması yapıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-country-city-features.svg",
      "Tanıtım kartları. Yer, Özelliği. Kapadokya, Peribacaları. Pamukkale, Travertenler.",
      "Kapadokya",
      "Kapadokya satırında Peribacaları yazıyor"
    ],
    "1": [
      "g1-country-ataturk-life.svg",
      "Atatürk’ün yaşamı. Yıl, Olay. 1881, Selanik’te doğdu. 1923, Cumhuriyet ilan edildi. 1938, Hayatını kaybetti.",
      "1923’te Cumhuriyetin ilanı.",
      "1881 doğum, 1923 Cumhuriyetin ilanı, 1938 ölüm yılı"
    ],
    "3": [
      "g1-country-national-days.svg",
      "Millî günler. Tarih, Adı. 19 Mayıs, Gençlik ve Spor Bayramı. 30 Ağustos, Zafer Bayramı. 29 Ekim, Cumhuriyet Bayramı.",
      "29 Ekim",
      "Takvimde 30 Ağustos Zafer Bayramı’ndan sonra 29 Ekim Cumhuriyet Bayramı geliyor."
    ],
    "4": [
      "g1-country-anthem-author.svg",
      "Marş bilgi kartı. Adı: İstiklâl Marşı Şairi: Mehmet Âkif Ersoy.",
      "Mehmet Âkif Ersoy",
      "İstiklâl Marşı’nın şairi Mehmet Âkif Ersoy’dur"
    ],
    "5": [
      "g1-country-sea-coasts.svg",
      "Ülkemizin denizleri. Yön, Deniz. Kuzey, Karadeniz. Batı, Ege Denizi. Güney, Akdeniz.",
      "Akdeniz",
      "Güney satırında Akdeniz yazıyor"
    ],
    "7": [
      "g1-country-different-feelings.svg",
      "Bayram konuşması. Ece: Gösteri için heyecanlıyım. Can: Ben biraz çekiniyorum..",
      "Çekinmesini anlayıp onu dinleyebiliriz.",
      "Can çekindiğini, Ece heyecanlandığını söylüyor"
    ],
    "9": [
      "g1-country-religious-holidays.svg",
      "Bayram panosu. Bayram, Çeşidi. Ramazan, Dinî bayram. Kurban, Dinî bayram. Cumhuriyet, Millî bayram.",
      "Ramazan ve Kurban.",
      "Ramazan ve Kurban bayramları dinî bayram olarak belirtilmiş"
    ]
  },
  "zor": {
    "0": [
      "g1-country-heritage-selection.svg",
      "Gezi kartları. Kart, Yer, Özelliği. A, Müze, Tarihî. B, Göl, Doğal. C, Kale, Tarihî.",
      "A ve C",
      "A kartı müzeyi, C kartı kaleyi tarihî olarak gösteriyor"
    ],
    "1": [
      "g1-country-two-april-events.svg",
      "Nisan programı. Tarih, Etkinlik. 22 Nisan, Gösteri provası. 23 Nisan, Bayram töreni. 24 Nisan, Resim sergisi.",
      "23 ve 24 Nisan.",
      "Tören 23 Nisan, sergi 24 Nisan"
    ],
    "3": [
      "g1-country-keep-heritage.svg",
      "Müze ziyareti. Elif: Bu eski kapı çok güzel! Görevli: Lütfen dokunmayın..",
      "Kapıya dokunmadan gördüklerini anlatmalı.",
      "Görevli kapıya dokunulmamasını istedi"
    ],
    "4": [
      "g1-country-atat-workshops.svg",
      "Müze programı. Saat, Atölye. 10.00, Eski kitaplar. 11.00, Resim. 12.00, Spor.",
      "Eski kitaplar, 10.00.",
      "Atatürk kitap okumayı severdi"
    ],
    "6": [
      "g1-country-match-day.svg",
      "Pano notları. Tarih, Pano başlığı. 15 Temmuz, Demokrasi ve Millî Birlik. 30 Ağustos, Zafer Bayramı. 29 Ekim, Cumhuriyet Bayramı.",
      "15 Temmuz.",
      "15 Temmuz Demokrasi ve Millî Birlik Günü bir millî gündür"
    ],
    "7": [
      "g1-country-different-traditions.svg",
      "Bayram sohbeti. Arda: Biz ziyaret ettik. Elif: Biz telefonda kutladık..",
      "Sevdikleriyle bayramlaşmak.",
      "Arda ziyaret etmiş, Elif telefonla kutlamış"
    ],
    "9": [
      "g1-country-country-and-city.svg",
      "İki tanıtım kartı. Kart, Yer, Bilgi. A, Türkiye, Türk lirası. B, Ankara, Anıtkabir.",
      "Türk lirası ve Anıtkabir.",
      "A kartında para birimi Türk lirası, B kartında Ankara’daki Anıtkabir var"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-country-history-two-dates-zor-test-2.svg",
      "İki tarih, iki olay. Tarih, Olay. 23 Nisan 1920, TBMM açıldı. 29 Ekim 1923, Cumhuriyet ilan edildi.",
      "TBMM’nin açılışı, 23 Nisan 1920.",
      "1920 yılı 1923’ten önce gelir"
    ],
    "1": [
      "g1-country-coast-trip-zor-test-2.svg",
      "Gezi kartları. Kart, Deniz, Yön. A, Akdeniz, Güney. B, Ege Denizi, Batı. C, Karadeniz, Kuzey.",
      "B kartı.",
      "B kartında hem Ege Denizi hem Batı yazıyor"
    ],
    "3": [
      "g1-country-ceremony-note-zor-test-2.svg",
      "Tören notları. Eda: Marşı dikkatle dinledim. Efe: Beklerken arkadaşımı dinledim..",
      "Yalnız Eda.",
      "Eda marşı dikkatle dinlediğini söylüyor"
    ],
    "4": [
      "g1-country-two-symbols-zor-test-2.svg",
      "Sınıfın panosu. Sembol, Tanıtım. Bayrak, Beyaz ay ve yıldız. Marş, Şairi Mehmet Âkif Ersoy.",
      "Bayrakta beyaz ay ve yıldız vardır; marşımızın şairi Mehmet Âkif Ersoy’dur.",
      "Bayrak satırında beyaz ay ve yıldız, marş satırında Mehmet Âkif Ersoy yazıyor"
    ],
    "6": [
      "g1-country-two-holidays-and-day-zor-test-2.svg",
      "Bayram panosu. Kart, Adı, Türü. A, Kurban, Dinî bayram. B, Zafer, Millî bayram. C, Cumhuriyet, Millî bayram.",
      "B ve C.",
      "B kartındaki Zafer ve C kartındaki Cumhuriyet millî bayramdır"
    ],
    "7": [
      "g1-country-library-collection-zor-test-2.svg",
      "Kitaplık kartı. Yer: Anıtkabir’deki müze Koleksiyon: Atatürk’ün kitapları.",
      "Kitap okumaya ilgisini.",
      "Kart, Atatürk’ün kitaplarını gösteriyor"
    ],
    "9": [
      "g1-country-visit-places-zor-test-2.svg",
      "Çevremizi tanıyoruz. Yer, Özellik. Çeşme, Tarihî yapı. Orman, Doğal alan. Kale, Tarihî yapı.",
      "Orman, çeşme.",
      "Ormanın karşısında Doğal alan yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-country-neighborhood-map.svg','g1-country-ataturk-life.svg','g1-country-heritage-selection.svg','g1-country-history-two-dates-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=yasadigim-yer-ve-ulkem&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
