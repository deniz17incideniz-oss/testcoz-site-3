import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-data-game-frequency.svg",
      "Sınıfın oyun seçimleri. Başlıklar: Oyun, Öğrenci. Seksek: 7. Mendil kapmaca: 5. İp atlama: 3.",
      "Seksek",
      "Seksek 7, mendil kapmaca 5, ip atlama 3 kez seçilmiş"
    ],
    "2": [
      "g3-data-color-tally.svg",
      "Kitap ayracı rengi. Mavi: 1 beşlik grup, 2 tek çizgi. Yeşil: 4 tek çizgi. Sarı: 1 beşlik grup, 1 tek çizgi.",
      "7",
      "Mavi satırında üstü çizili dört çizgi bir beşlik grup, yanında iki çizgi daha var"
    ],
    "4": [
      "g3-data-pencil-dotplot.svg",
      "Öğrencilerin getirdiği kalemler. Her nokta bir öğrenci. Yatay eksen: Kalem sayısı. 0 değerinin üstünde 1 nokta var. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 4 nokta var. 3 değerinin üstünde 1 nokta var. 4 değerinin üstünde 0 nokta var.",
      "4",
      "Yatay sırada 2 kalemin hizasını bul"
    ],
    "6": [
      "g3-data-reading-choices.svg",
      "Okuma saati tercihleri. Başlıklar: Tür, Öğrenci. Bilim: 8. Masal: 6. Şiir: 3.",
      "2",
      "Bilim 8, masal 6 kez seçilmiş"
    ],
    "8": [
      "g3-data-zero-laps.svg",
      "Teneffüste atılan turlar. Her nokta bir öğrenci. Yatay eksen: Tur sayısı. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 3 nokta var. 3 değerinin üstünde 0 nokta var. 4 değerinin üstünde 1 nokta var.",
      "0",
      "3 tur değerinin üzerinde nokta yok"
    ],
    "9": [
      "g3-data-survey-rule.svg",
      "Sınıf anketinin kuralları. Başlıklar: Öğrenci başına bir seçim. Seksek. Körebe. İp atlama.",
      "Her öğrenciye bir kez sorup cevabı ilgili satıra bir işaretle yazmak",
      "Kartta üç oyun arasından her öğrenciden tek seçim isteniyor"
    ]
  },
  "orta": {
    "0": [
      "g3-data-eraser-dotplot.svg",
      "Çantadaki silgi sayısı. Her nokta bir öğrenci. Yatay eksen: Silgi sayısı. 0 değerinin üstünde 3 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 2 nokta var. 3 değerinin üstünde 2 nokta var.",
      "7",
      "‘En az bir’ demek 1, 2 veya 3 silgi demek"
    ],
    "2": [
      "g3-data-tally-mismatch.svg",
      "Etkinlik listesi. Resim: 1 beşlik grup, 1 tek çizgi; sayı sütununda 6 yazıyor. Drama: 1 beşlik grup, 3 tek çizgi; sayı sütununda 7 yazıyor. Müzik: 4 tek çizgi; sayı sütununda 4 yazıyor.",
      "Drama",
      "Drama için bir beşlik grup ve üç çizgi var: 5 + 3 = 8"
    ],
    "3": [
      "g3-data-fair-duration.svg",
      "Üç araştırma formu. Başlıklar: Form, Yürüyüş günleri. A: Bu hafta (Pzt.–Paz.). B: Bu ay. C: Pazartesi–Pazar.",
      "A ve C",
      "A ve C pazartesiden pazara kadar yürüyüş günlerini soruyor"
    ],
    "4": [
      "g3-data-missing-frequency.svg",
      "Atölye seçimi: 18 öğrenci. Başlıklar: Atölye, Sıklık. Resim: 7. Drama: 5. Kukla: ?.",
      "6",
      "Resim ve drama toplamı 7 + 5 = 12"
    ],
    "6": [
      "g3-data-dotplot-to-table.svg",
      "Evde oynanan kutu oyunu. Her nokta bir öğrenci. Yatay eksen: Oyun sayısı. 0 değerinin üstünde 1 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 5 nokta var. 3 değerinin üstünde 1 nokta var.",
      "5",
      "2 oyun değerinin üzerinde beş nokta var"
    ],
    "8": [
      "g3-data-changed-vote.svg",
      "Değişiklikten önce. Başlıklar: İçecek, Sıklık. Elma suyu: 6. Su: 5. Ayran: 4.",
      "Elma suyundan 1 çıkarılıp suya 1 eklenmeli.",
      "Eski seçim silinip yenisi kaydedilir: elma suyu 6’dan 5’e, su 5’ten 6’ya çıkar"
    ]
  },
  "zor": {
    "0": [
      "g3-data-two-tally-groups.svg",
      "Bahçe işlerinin çetelesi. Sulama: 1 beşlik grup, 1 tek çizgi. Ekim: 1 beşlik grup, 3 tek çizgi. Hasat: 4 tek çizgi.",
      "İki beşlik grup olur.",
      "Sulamada önce bir beşlik grup ve bir tek çizgi var: 6"
    ],
    "2": [
      "g3-data-frequent-vs-largest.svg",
      "Hafta sonu okunan sayfalar. Her nokta bir öğrenci. Yatay eksen: Sayfa sayısı. 1 değerinin üstünde 1 nokta var. 2 değerinin üstünde 2 nokta var. 3 değerinin üstünde 5 nokta var. 4 değerinin üstünde 0 nokta var. 5 değerinin üstünde 1 nokta var.",
      "En çok bildirilen 3, en büyük 5.",
      "3’ün üstünde beş nokta var; bu, en çok bildirilen değerin 3 olduğunu gösterir"
    ],
    "4": [
      "g3-data-two-missing.svg",
      "Okuma günü seçimleri. Başlıklar: Tür, Sıklık. Masal: 8. Drama: ?. Şiir: ?.",
      "Drama 9, şiir 6",
      "23 seçimden 8 masal seçimi çıkınca drama ve şiir için 15 seçim kalır"
    ],
    "5": [
      "g3-data-zero-response.svg",
      "Tatilde okunan kitaplar. Her nokta bir öğrenci. Yatay eksen: Kitap sayısı. 0 değerinin üstünde 2 nokta var. 1 değerinin üstünde 2 nokta var. 2 değerinin üstünde 0 nokta var. 3 değerinin üstünde 4 nokta var. 4 değerinin üstünde 1 nokta var.",
      "0 kitap okuyan 2 öğrenci de ankete katılmıştır.",
      "0 kitap, öğrencinin verdiği bir cevaptır"
    ],
    "7": [
      "g3-data-transfer-three.svg",
      "İlk kaydedilen seçimler. Başlıklar: Dal, Öğrenci. Satranç: 7. Tiyatro: 11. Kodlama: 9.",
      "Satranç",
      "Üç kayıt tiyatrodan satranca taşınır"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-data-nearest-gap-zor-test-2.svg",
      "Bugünkü oyun anketi. Başlıklar: Oyun, Öğrenci. Seksek: 7. İp atlama: 8. Körebe: ?.",
      "Hayır, yalnız 1 fazla.",
      "Seksek ve ip atlama toplam 15 seçim almış"
    ],
    "2": [
      "g3-data-two-or-more-zor-test-2.svg",
      "Sınıfa getirilen pullar. Her nokta bir öğrenci. Yatay eksen: Pul sayısı. 0 değerinin üstünde 2 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 4 nokta var. 3 değerinin üstünde 2 nokta var.",
      "Evet, 2 veya 3 pul getiren 6, hiç getirmeyen 2 öğrenci var.",
      "“En az iki” değerleri 2 ve 3’ü içerir"
    ],
    "4": [
      "g3-data-new-tally-votes-zor-test-2.svg",
      "Alet seçimi: ilk çetele. Flüt: 1 beşlik grup, 3 tek çizgi. Davul: 1 beşlik grup, 4 tek çizgi. Tef: 1 beşlik grup, 2 tek çizgi.",
      "Flüt ve davul eşit",
      "Flütün ilk çetelesi 8, davulunki 9’dur"
    ],
    "6": [
      "g3-data-tally-sum-gap-zor-test-2.svg",
      "Etkinlik seçimleri. Türkçe: 1 beşlik grup, 3 tek çizgi. Resim: 1 beşlik grup, 2 tek çizgi. Müzik: 1 beşlik grup, 1 tek çizgi. Beden eğ.: 1 beşlik grup, 2 tek çizgi.",
      "2",
      "Türkçe 8 ve resim 7: 8 + 7 = 15"
    ],
    "8": [
      "g3-data-number-vs-frequency-zor-test-2.svg",
      "Öğrencilerin diktiği fideler. Her nokta bir öğrenci. Yatay eksen: Fide sayısı. 0 değerinin üstünde 2 nokta var. 1 değerinin üstünde 3 nokta var. 2 değerinin üstünde 4 nokta var. 3 değerinin üstünde 1 nokta var. 4 değerinin üstünde 1 nokta var.",
      "18",
      "Bir fide diken 3, iki fide diken 4, üç fide diken 1, dört fide diken 1 öğrenci var"
    ],
    "9": [
      "g3-data-switch-to-tie-zor-test-2.svg",
      "İlk etkinlik tablosu. Başlıklar: Etkinlik, Sıklık. Drama: 7. Dans: 9. Kukla: ?.",
      "Drama ve dans eşit",
      "İlk tabloda drama 7, dans 9’dur; kukla 22 − 16 = 6’dır"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-matematik-veriye-dayali-arastirma-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} data displays diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-data-pencil-dotplot.svg','g3-data-tally-mismatch.svg','g3-data-frequent-vs-largest.svg','g3-data-tally-sum-gap-zor-test-2.svg'].includes(name)) {
          const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(a.violations).toEqual([]);
        }
        if (name === 'g3-data-zero-laps.svg' || name === 'g3-data-eraser-dotplot.svg') {
          const response = await page.request.get('/images/tests/'+name);
          expect(response.ok()).toBe(true);
          expect((await response.text()).match(/<circle /g)).toHaveLength(name.includes('zero-laps') ? 6 : 10);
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=matematik&konu=veriye-dayali-arastirma&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
