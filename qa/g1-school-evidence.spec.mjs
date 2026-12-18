import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-school-first-meeting.svg",
      "Tanışma. Ece: Merhaba, ben Ece. Ali: Merhaba, ben Ali..",
      "Merhaba, ben Ali.",
      "Ali selam verip kendi adını söylüyor"
    ],
    "1": [
      "g1-school-class-door.svg",
      "Okul kapıları. 1-A kapısı mavi. 1-B kapısı yeşil. Kütüphane kapısı sarı. Öğretmenler kapısı mor.",
      "Yeşil kapıya.",
      "1-B yazısı yeşil kapının üstünde"
    ],
    "3": [
      "g1-school-shared-tools.svg",
      "Araç listesi. Araç, Yeri. Kitap, Raf. Cetvel, Kutu. Kalem, Kalemlik.",
      "Kutuya.",
      "Araç çizelgesinde Cetvel satırında Kutu yazıyor"
    ],
    "4": [
      "g1-school-school-bag-card.svg",
      "Çanta için araçlar. A: top. B: kitap. C: kalem. D: cetvel.",
      "C",
      "C kartında yazmak ve çizmek için kullanılan kalem var"
    ],
    "6": [
      "g1-school-door-queue.svg",
      "Kapıdaki sıra. Kapıya en yakından başlayarak sıra: Ada, Ali, Ece.",
      "Ada",
      "Kapı sağda ve Ada kapıya en yakın"
    ],
    "7": [
      "g1-school-class-rule.svg",
      "Sınıf kuralı. Bir kişi konuşur. Diğerleri dinler..",
      "Konuşan kişi bitirince.",
      "Panoda bir kişi konuşur, diğerleri dinler yazıyor"
    ],
    "9": [
      "g1-school-school-workers.svg",
      "Okulda kim ne yapar?. Kişi, Görevi. Öğretmen, Ders anlatır. Görevli, Temizlik yapar. Müdür, Okulu yönetir.",
      "Müdür",
      "Tabloda Müdür satırında Okulu yönetir yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-school-interest-survey.svg",
      "Sevdiğimiz işler. Ad, Sevdiği iş. Elif, Çizim. Ada, Kitap. Can, Çizim.",
      "Can",
      "Elif ve Can satırlarında Çizim yazıyor"
    ],
    "1": [
      "g1-school-find-library.svg",
      "Okulun bölümleri. 1-A kapısı mavi. Kütüphane kapısı yeşil. Yemekhane kapısı sarı. Müdür odası kapısı mor.",
      "Yeşil kapı.",
      "Yeşil kapının üstünde Kütüphane yazıyor"
    ],
    "3": [
      "g1-school-friend-listens.svg",
      "İki arkadaş. Ali: Bugün biraz üzgünüm. Ece: Seni dinlemek isterim..",
      "Üzgün olmasını.",
      "Ali “Bugün biraz üzgünüm” diyor"
    ],
    "4": [
      "g1-school-borrow-and-return.svg",
      "Ortak araçlar. Araç, Kimde?. Cetvel, Ece. Kitap, Ali. Makas, Kutuda.",
      "Ece’den izin isteyip sırasını beklemeli.",
      "Listede cetvelin Ece’de olduğu görülüyor"
    ],
    "5": [
      "g1-school-second-in-line.svg",
      "Bahçeden sınıfa. Kapıya en yakından başlayarak sıra: Can, Ece, Ada.",
      "Ece",
      "Kapıya en yakın Can, onun arkasında Ece var"
    ],
    "7": [
      "g1-school-task-cards.svg",
      "Etkinlik sırası. Sıra, İş. 1, Araçları hazırla. 2, Resim yap. 3, Araçları topla.",
      "Araçları toplamalı.",
      "İkinci adım resim yap, üçüncü adım araçları topla"
    ],
    "9": [
      "g1-school-different-interests.svg",
      "Arkadaşlarımız. Ad, Sevdiği iş. Ada, Resim. Ece, Müzik. Can, Resim.",
      "Ada ve Can.",
      "Ada ve Can için Resim yazıyor"
    ]
  },
  "zor": {
    "0": [
      "g1-school-school-map.svg",
      "Okul krokisi. Koridorun üstünde A Kütüphane ve B 1-A; altında C Yemekhane ve D 1-B.",
      "D",
      "D kutusunda 1-B yazıyor"
    ],
    "1": [
      "g1-school-last-student.svg",
      "Kapı sırası. Kapıya en yakından başlayarak sıra: Ece, Ali, Can, Ada.",
      "Ada",
      "Ok kapıya doğru yön gösteriyor"
    ],
    "3": [
      "g1-school-who-uses-tools.svg",
      "Ortak araç sırası. Sıra, Öğrenci. 1, Can. 2, Ada. 3, Ece.",
      "Ada",
      "Listede Can birinci, Ada ikinci, Ece üçüncü"
    ],
    "5": [
      "g1-school-class-speaker.svg",
      "Söz sırası. Öğretmen: Önce Ali konuşsun. Ece: Sonra ben konuşayım..",
      "Ali",
      "Öğretmen önce Ali’ye söz veriyor, Ece sırayı bekliyor"
    ],
    "7": [
      "g1-school-school-duty-match.svg",
      "Okul çalışanları. Kişi, Görevi. Müdür, Okulu yönetir. Öğretmen, Ders işler. Görevli, Temizlik yapar.",
      "Temizlik görevlisi",
      "Tabloda görevli temizlik yapar yazıyor"
    ],
    "8": [
      "g1-school-new-class-feeling.svg",
      "Yeni sınıf. Ada: Biraz çekiniyorum. Ece: ....",
      "İstersen yanımda oturabilirsin.",
      "Ada yeni sınıfta çekindiğini söylüyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-school-class-turn-list-zor-test-2.svg",
      "Konuşma sırası. Sıra, Ad. 1, Elif. 2, Can. 3, Ada.",
      "Can",
      "Elif birinci, Can ikinci"
    ],
    "1": [
      "g1-school-express-feeling-zor-test-2.svg",
      "Arkadaş konuşması. Can: Bugün çok heyecanlıyım. Ece: Nedenini anlatmak ister misin?.",
      "Heyecanlı",
      "Can “Bugün çok heyecanlıyım” diyor"
    ],
    "3": [
      "g1-school-meal-room-zor-test-2.svg",
      "Okul kapıları. 1-B kapısı mavi. Yemekhane kapısı yeşil. Kütüphane kapısı sarı. 1-A kapısı mor.",
      "Yeşil kapı",
      "Yeşil kapıda Yemekhane yazıyor"
    ],
    "4": [
      "g1-school-ready-to-draw-zor-test-2.svg",
      "Araç kartları. A: kitap ve çanta. B: top ve cetvel. C: kalem ve kitap.",
      "C",
      "C kartında hem kitap hem kalem çizilmiş"
    ],
    "6": [
      "g1-school-return-class-tools-zor-test-2.svg",
      "Araçların yeri. Araç, Yeri. Kitap, Raf. Makas, Kutu. Kalem, Kalemlik.",
      "Kitap rafa, makas kutuya.",
      "Çizelgede kitap için Raf, makas için Kutu yazıyor"
    ],
    "7": [
      "g1-school-respectful-introduction-zor-test-2.svg",
      "Yeni öğrenci. Elif: Merhaba, adın ne? Can: Ben Can. Senin adın ne?.",
      "Adını soruyor.",
      "Can önce adını söylüyor, sonra Elif’e “Senin adın ne?” diye soruyor"
    ],
    "9": [
      "g1-school-club-interest-zor-test-2.svg",
      "Etkinlik seçimi. Öğrenci, Seçim. Ada, Resim. Can, Müzik. Ece, Müzik.",
      "Ece",
      "Can ve Ece Müzik seçmiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-ben-ve-okulum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-school-class-door.svg','g1-school-second-in-line.svg','g1-school-school-map.svg','g1-school-return-class-tools-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=ben-ve-okulum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
