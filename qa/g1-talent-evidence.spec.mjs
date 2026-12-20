import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-talent-photo-bird-boat.svg",
      "İki fotoğrafın çizimi. A: dalda bir kuş. B: suda bir yelkenli.",
      "A kartı.",
      "A kartında bir dalın üstünde kuş var"
    ],
    "1": [
      "g1-talent-art-room.svg",
      "Okul şenliği. Maske Boyama Yer: Resim odası Gün: Salı.",
      "Resim odasına.",
      "Duyuruda Maske Boyama yazısının altında Yer: Resim odası yazıyor"
    ],
    "3": [
      "g1-talent-paper-bird.svg",
      "Kâğıttan kuş. 1: Arda kâğıdı katladı. Ortada bir iz oluştu. 2: Kâğıdı açtı. İzin üstünden çizgi çizdi.",
      "Kâğıdı katladı.",
      "İlk kartta Arda kâğıdı katlayıp bir iz oluşturuyor"
    ],
    "4": [
      "g1-talent-painted-shapes.svg",
      "İki baskı örneği. A: sarı yıldız baskısı. B: sarı yuvarlak baskı.",
      "A, yıldız.",
      "A’daki yıldızın uçlarında ve girintilerinde köşeler var"
    ],
    "6": [
      "g1-talent-label-text.svg",
      "Sergi etiketi. Eser: Renkli Ev Yapan: Ela Malzeme: Kâğıt.",
      "Renkli Ev.",
      "Eser satırında Renkli Ev yazıyor"
    ],
    "7": [
      "g1-talent-scrap-paper-moon.svg",
      "İki çizim alanı. Resim: bir hilal. Boş yer: hilalin yanındaki boş dikdörtgen kutu.",
      "Bir yıldız.",
      "İlk kartta ince bir ay biçimi var"
    ],
    "9": [
      "g1-talent-try-again.svg",
      "Selin’in çizimi. 1: Selin bir çizgi çizdi. Çizgi kısa kaldı. 2: Bir daha denedi. Bu kez çizgi uzadı.",
      "Çizgiyi daha uzun çizdi.",
      "İlk kartta çizgi kısa kalıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-talent-frame-kite-moon.svg",
      "Çizim seçkisi. A: ipi olan bir uçurtma. B: hilal.",
      "A’ya, çünkü ipli uçurtma rüzgârla yükselir.",
      "A’da ipi görünen bir uçurtma var"
    ],
    "1": [
      "g1-talent-mask-notes.svg",
      "Maske çalışması. 1: Maskeye ip taktı. Ama ip kısa kaldı. 2: Daha uzun ip taktı. Maske başına uydu.",
      "Maskenin başa uymamasına.",
      "İkinci kart, daha uzun ip takılınca maskenin başa uyduğunu söylüyor"
    ],
    "3": [
      "g1-talent-festival-announcement.svg",
      "Şenliğe gel!. Önce okul korosu, sonra kukla oyunu. Yer: Okul salonu.",
      "Korodan sonra.",
      "Duyuruda önce okul korosu, sonra kukla oyunu yazıyor"
    ],
    "4": [
      "g1-talent-patch-comparison.svg",
      "Kâğıt kapak denemesi. Önce: sağında yuvarlak delik olan dikdörtgen kapak. Sonra: aynı yuvarlak yer bir kâğıt parçasıyla kapanmış.",
      "Kapağın sağındaki delik kapanmış.",
      "Önce kartında sağda beyaz bir açıklık var"
    ],
    "6": [
      "g1-talent-leaf-poem.svg",
      "İki kısa dize. 1: Bir yaprak bastım kâğıda, Yeşil izi kaldı orada. 2: Yanına bir sap çizince, Bir dala döndü resmim.",
      "Bir dala.",
      "Son dizede Bir dala döndü resmim deniyor"
    ],
    "7": [
      "g1-talent-two-workshop-signs.svg",
      "İki atölye kartı. A: Koro | Salı | Salon B: Dokuma | Salı | Sınıf.",
      "A kartı, çünkü salonda koro var.",
      "A kartında Koro, Salı ve Salon bilgileri birlikte var"
    ],
    "9": [
      "g1-talent-leaf-and-star.svg",
      "Sergiden iki baskı. A: damarı görünen yaprak biçimi. B: beş uçlu yıldız biçimi.",
      "A; biçimi ve damar çizgisi yaprağı andırıyor.",
      "A’da bir yaprağı andıran dış çizgi ve içindeki damar görülüyor"
    ]
  },
  "zor": {
    "0": [
      "g1-talent-travel-between-events.svg",
      "Şenlik sırası. 1. Koro: Sınıf 2. Kukla: Salon.",
      "Önce sınıfa, sonra salona gitmesi.",
      "Koro sınıfta, kukla salonda"
    ],
    "1": [
      "g1-talent-paint-words.svg",
      "Kuş ve dal çizimleri. A: mavi kuş, sarı dal. B: sarı kuş, mavi dal.",
      "Yalnız B.",
      "A’da kuş mavi, dal sarı; B’de kuş sarı ve dal mavi"
    ],
    "3": [
      "g1-talent-weaving-notes.svg",
      "Mert’in dokuma notları. 1: İlk denemede şeritler gevşek kaldı. 2: Şeritleri yeniden geçirdim. Bu kez sıklaştılar.",
      "Deneyip düzeltince yaptığı iş gelişti.",
      "İlk notta şeritler gevşek; sonraki notta yeniden geçirince sıklaştığı yazıyor"
    ],
    "4": [
      "g1-talent-materials-to-bring.svg",
      "Gölge oyunu atölyesi. Getir: Boş kâğıt Bizden: Renkli ip, fırça.",
      "Boş kâğıt.",
      "Boş kâğıt getirilecekler bölümünde"
    ],
    "6": [
      "g1-talent-visible-not-guessed.svg",
      "Sergide bir el işi. Bir mavi ip, bir kırmızı ipin üstünden geçiyor.",
      "Mavi ip kırmızı ipin üstünden geçiyor.",
      "Görselde iki ipin yolu ve renkleri seçiliyor"
    ],
    "8": [
      "g1-talent-rhythm-or-draw.svg",
      "İki başlangıç. A: Asya ve Melis aynı anda el çırptı. B: Mert tek başına defterine çizgi çizdi.",
      "A; iki öğrenci birlikte vuruş yapıyor.",
      "A kartındaki iki öğrenci aynı anda vuruş yapıyor"
    ],
    "9": [
      "g1-talent-missing-maker.svg",
      "İki sergi etiketi. A: Uçurtma · Can Malzeme: Kâğıt B: Kukla Malzeme: Kumaş",
      "Yapan kişinin adı.",
      "B etiketinde eserin adı ve malzeme yazılmış"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-talent-practice-journal-zor-test-2.svg",
      "Üç prova günü. 1: Pazartesi: Şiiri okudum. Sözleri hızlı söyledim. 2: Salı: Ece “Yavaş oku” dedi. Öneriyi not ettim. 3: Çarşamba: Şiiri daha yavaş okudum.",
      "Çarşamba.",
      "Salı günü öneriyi duydu"
    ],
    "1": [
      "g1-talent-two-event-notices-zor-test-2.svg",
      "Aynı oyunun duyuruları. 1: Minik Kuklalar Oyunu. Gün: Cuma. 2: Minik Kuklalar Oyunu. Gün: Cuma. Oyun yeri: Salon.",
      "Oyunun yerini.",
      "1 numaralı duyuruda oyunun adı ve günü var"
    ],
    "3": [
      "g1-talent-vapur-added-bird-zor-test-2.svg",
      "Vapur çiziminin iki hâli. A: yalnız vapur. B: vapur ve sağında uçan kuş.",
      "İkinci çizimde vapurun yanına bir kuş eklenmiş.",
      "Vapur iki kartta da görünür"
    ],
    "4": [
      "g1-talent-fold-or-location-zor-test-2.svg",
      "İki atölye yazısı. A: Önce kâğıdı katla. Sonra kenarını boya. B: Atölye işleri salonda sergilenecek.",
      "A, çünkü önce ve sonra yapılacakları söylüyor.",
      "A’da kâğıdı önce katlama, sonra kenarını boyama var"
    ],
    "6": [
      "g1-talent-workshop-material-evidence-zor-test-2.svg",
      "Etkinlik kartları. 1: Desen Boyama Kâğıdı boya. 2: İpli Kart İpi kâğıda yapıştır. 3: Ritim Saati Tahta çubukla ritim tut.",
      "İpli Kart.",
      "İpli Kart satırında ip ve kâğıt birlikte yazıyor; ipin kâğıda yapıştırılacağı da belirtilmiş."
    ],
    "7": [
      "g1-talent-print-missing-step-zor-test-2.svg",
      "Baskıdaki boş adım. 1: Kalıpta boya var. Kâğıt boş. 2: Aradaki adım ? 3: Kâğıtta desen görünüyor.",
      "Ece boyalı kalıbı boş kâğıda bastırıyor.",
      "Başta kalıp boyalı, kâğıt boş"
    ],
    "9": [
      "g1-talent-exhibit-guidelines-zor-test-2.svg",
      "Sergi girişinde. Çizimlere dokunmadan bakın. Anlatanı sessizce dinleyin..",
      "Çizimlere dokunmadan bakıp sessizce dinleyen.",
      "Tabelada çizimlere dokunmadan bakın ve anlatanı sessizce dinleyin yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-yeteneklerimizi-kesfediyoruz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (name === 'g1-talent-two-event-notices-zor-test-2.svg') {
          expect(q.id).toBe('T2-G1-TÜRK-YETENE-02');
          expect(q.choices).toEqual(['Oyunun adını.','Oyunun yerini.','Oyunun gününü.']);
          expect(q.correctAnswer).toBe(1);
          const art = await (await page.request.get('/images/tests/'+name)).text();
          const labels = [...art.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map(match=>match[1]);
          expect(labels).toEqual(['Aynı oyunun duyuruları','1','Minik Kuklalar Oyunu','Gün: Cuma','2','Minik Kuklalar Oyunu','Gün: Cuma · Oyun yeri: Salon']);
        }

        const pic=page.locator('#questionArea img.question-image');
        await expect(pic).toHaveAttribute('src','images/tests/'+name);
        await expect(pic).toHaveAttribute('alt',alt);
        await expect.poll(()=>pic.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true);
        const box=await pic.boundingBox();
        expect(box.width).toBeGreaterThan(225);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (['g1-talent-photo-bird-boat.svg','g1-talent-two-workshop-signs.svg','g1-talent-paint-words.svg','g1-talent-print-missing-step-zor-test-2.svg','g1-talent-two-event-notices-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=yeteneklerimizi-kesfediyoruz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
