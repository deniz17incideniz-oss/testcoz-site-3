import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-school-find-growth.svg",
      "Çizim: Resim, konuyu anlatıyor. Sesli okuma: Uzun kelimelerde duraksadım.",
      "Uzun kelimeleri duraksamadan okumayı denemek",
      "Notta resmin anlaşılır olduğu yazıyor"
    ],
    "3": [
      "g3-school-lab-return.svg",
      "Gözlem tepsisi: Çalışırken kullan. Ortak malzeme kutusu: İşin bitince buraya koy.",
      "Büyüteci ortak malzeme kutusuna geri koymak",
      "Gözlem tepsisi çalışırken kullanılıyor"
    ],
    "8": [
      "g3-school-play-right.svg",
      "Solda teneffüste ip atlayan bir çocuk; sağda bankta dinlenen bir çocuk var.",
      "Her çocuk dinlenebilir ve oyun oynayabilir.",
      "İlk çizim oyunu, ikinci çizim dinlenmeyi anlatıyor"
    ]
  },
  "orta": {
    "0": [
      "g3-school-read-compare.svg",
      "Salı: 4 kez durup yeniden başladı. Çarşamba: 2 kez durup yeniden başladı.",
      "Çarşamba günü daha az yerde durup yeniden başladı.",
      "Salı dört, çarşamba iki durup yeniden başlama kaydı var"
    ],
    "1": [
      "3-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-2.svg",
      "A önerisi: Üç yapım çizimi göster. B önerisi: Üç adımı sesli açıkla.",
      "Çizimleri gösterip her adımı sözlü olarak da açıklamak",
      "Amaç iki yolla anlatmak"
    ],
    "6": [
      "g3-school-rights-project.svg",
      "Malzemeler: Kâğıt ve boyalar hazır. Afişin örneği: Henüz seçilmedi. Sergi: Cuma, sınıf panosu",
      "Eğitim hakkını anlatan günlük bir örnek belirlemek",
      "Planda malzemeler hazır"
    ],
    "8": [
      "g3-school-poster-feedback.svg",
      "A kaydı: Öğrenciler mesajı kendi sözleriyle anlattı. B kaydı: Koridora iki afiş asıldı.",
      "A kaydı; çocuklar afişten ne anladığını söylüyor.",
      "A kaydı çocukların afişi okuduktan sonra mesajı kendi sözleriyle anlatmasına dayanıyor"
    ],
    "9": [
      "3-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-10.svg",
      "Üst rafta ödünç kitaplar, alt rafta duyuru kartları var. Bazı öğrenciler yalnız alt rafa yetişiyor.",
      "Ödünç kitapları herkesin ulaşabildiği alt rafa almak",
      "Ödünç kitaplar üst rafta ve bazı öğrenciler oraya yetişemiyor"
    ]
  },
  "zor": {
    "1": [
      "3-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-2.svg",
      "İlk deneme: Arkadaş başlangıcı bulamadı. Değişiklik: Krokiye başlangıç oku eklendi. Son deneme: Henüz yapılmadı.",
      "Arkadaşına rotayı söylemeden aynı başlangıcı bulmasını istemeli.",
      "İlk denemede arkadaş başlangıcı kendi başına aradı"
    ],
    "5": [
      "g3-school-notice-access.svg",
      "A: Panoya büyük yazıyla as. B: Aynı metnin ses kaydını hazırla. C: Küçük kâğıtlara yaz.",
      "A ve B; büyük yazı ve dinlenebilir kayıt birlikte kullanılır.",
      "A büyük yazıyla okunabilirliği sağlıyor"
    ],
    "7": [
      "3-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-8.svg",
      "A: İki küçük sınıf afişe baktı. B: Çocuklar mesajı kendi sözleriyle anlattı. C: Üç kâğıt kullanıldı.",
      "A ve B",
      "A, hedeflenen sınıflarda afişe bakıldığını kaydediyor"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-school-written-voice-zor-test-2.svg",
      "A grubu: Karar ver, sonra notları oku. B grubu: Notları oku, sözlü fikirleri karardan önce dinle.",
      "Yalnız B grubunda",
      "A yazılı fikirleri alıyor ama karardan sonra okuyor"
    ],
    "3": [
      "g3-school-shared-use-zor-test-2.svg",
      "A: Etiket koy. Kutuyu kilitle. B: Etiket koy. Kullanım sırası aç. C: Sıra aç. Kutuların yeri belirsiz.",
      "B planı",
      "B, malzemelerin yerini etiketle belli ediyor ve kullanmak isteyenlere sıra açıyor"
    ],
    "6": [
      "3-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-2-soru-7.svg",
      "Soldaki girişten üst yol üç basamakla A masasına (Ses köşesi) gider. Alt yol düz geçişle B masasına (Kitap masası) gider. İki etkinlik aynı saatte.",
      "B masası, alttaki düz geçiş",
      "Alttaki yol düz ve Kitap masası olarak etiketli B’ye gidiyor"
    ],
    "7": [
      "g3-school-shelf-evidence-zor-test-2.svg",
      "Üst raf kullanılırken: 3 öğrenci kitabını kendi aldı. Alt raf kullanılırken: 6 öğrenci kitabını kendi aldı.",
      "Bu iki arada daha çok öğrenci kitabı kendi başına alabildi; başka günler de gözlenebilir.",
      "İki ara eşit süreli; sayı 3’ten 6’ya çıkmış"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-hayat-bilgisi-ben-ve-okulum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} school growth and rights evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-school-find-growth.svg','g3-school-play-right.svg','g3-school-read-compare.svg','g3-school-rights-project.svg','g3-school-notice-access.svg','3-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-2-soru-7.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=ben-ve-okulum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
