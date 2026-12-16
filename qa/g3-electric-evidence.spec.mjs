import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "g3-electric-work-sources.svg",
      "Üç aracın çalışma kaydı. A: El feneri: Pille ışık verir. B: Çırpıcı: Kolu elle çevrilir. C: Zımba: Üstüne elle bastırılır.",
      "A",
      "A’daki fener pilden elektrik enerjisi alıyor"
    ],
    "2": [
      "g3-electric-desk-lamp-days.svg",
      "Masa lambası ne kadar açıktı?. Aynı lamba, aynı ayar. Perşembe: 12 dakika. Cuma: 4 dakika.",
      "8 dakika",
      "Perşembe 12 dakika, Cuma 4 dakika"
    ],
    "4": [
      "g3-electric-same-job.svg",
      "Karıştırmak için iki araç. A: Kol elle çevrilir; elektrik gerekmez. B: Motor elektrikle döner.",
      "Yalnız A",
      "A’nın kolu elle çevriliyor ve kayıt elektrik gerekmediğini belirtiyor"
    ],
    "6": [
      "g3-electric-evidence-not-color.svg",
      "Araçlarla ilgili üç not. A: Kutusu mavi. B: Yuvarlak bir kapağı var. C: Kılavuzunda pille çalışır yazıyor.",
      "C",
      "C’de cihazın pille çalıştığı yazıyor"
    ],
    "8": [
      "g3-electric-light-is-needed.svg",
      "Okuma lambasının üç kullanımı. A: Masa karanlık; yazı yazılıyor. B: Masa karanlık; kitap okunuyor. C: Masa boş; ışık açık unutulmuş.",
      "C",
      "C’de masada kimse çalışmıyor ve lamba açık unutulmuş"
    ],
    "9": [
      "g3-electric-notice-adult.svg",
      "Sınıftaki üç durum. A: Kapalı cihaz rafta duruyor. B: Açık cihazın yanında su döküldü. C: Öğretmen bir kitabı topluyor.",
      "B",
      "B’de elektrikli cihazın yakınına su dökülmüş"
    ]
  },
  "orta": {
    "1": [
      "g3-electric-reading-log.svg",
      "Okuma lambasının iki günlük kaydı. Gün, Okuma, Lamba açık. Pazartesi, 10 dakika, 16 dakika. Salı, 10 dakika, 12 dakika.",
      "Salı",
      "Pazartesi 16 − 10 = 6 dakika, Salı 12 − 10 = 2 dakika lamba boş yere açık kalmış"
    ],
    "3": [
      "g3-electric-two-electric-sources.svg",
      "İki farklı fener. A: Kılavuzu: kabloyla enerji alır. B: Kılavuzu: pille ışık verir.",
      "B’nin pille ışık vermesi",
      "B’nin pili elektrik enerjisi sağlar"
    ],
    "4": [
      "g3-electric-after-class.svg",
      "Etkinlikten sonra lamba. Gün, Etkinlik, Bittikten sonra. Çarşamba, 15 dak., 9 dak. açık. Perşembe, 15 dak., 3 dak. açık.",
      "Perşembe",
      "Etkinlik bittikten sonraki süre Çarşamba 9, Perşembe 3 dakikadır"
    ],
    "7": [
      "g3-electric-needed-vs-extra.svg",
      "Aynı lambanın kullanım kaydı. Önce: gerekli 8 dakika, boş yere açık 6 dakika. Sonra: gerekli 8 dakika, boş yere açık 2 dakika.",
      "4 dakika",
      "Gerekli kullanım iki kayıtta da 8 dakika"
    ],
    "8": [
      "g3-electric-notice-device-warning.svg",
      "Bir sınıfta üç gözlem. A: Pilli saat zamanı gösteriyor. B: Cihazdan yanık kokusu geliyor. C: Kitaplar masaya yerleştirilmiş.",
      "B",
      "B’de cihazdan yanık kokusu geliyor"
    ],
    "9": [
      "g3-electric-fair-device-test.svg",
      "Üç karşılaştırma planı. A: Aynı lamba ve ayar: 5 ile 10 dak. B: İki farklı lamba: 5 ile 10 dak. C: Aynı lamba, farklı ışık ayarları. Süreler: 5 ile 10 dakika.",
      "A",
      "Yalnız A’da cihaz ve ışık ayarı aynı, süreler farklı"
    ]
  },
  "zor": {
    "1": [
      "g3-electric-same-time-different-use.svg",
      "Öğretmenin lamba ölçümleri. Lamba, Açık süre, Ölçülen enerji. A, 10 dakika, 3 birim. B, 10 dakika, 5 birim.",
      "B bu ölçümde 2 birim daha çok elektrik kullandı.",
      "A için 3, B için 5 birim ölçülmüş"
    ],
    "4": [
      "g3-electric-counterexample-label.svg",
      "Bir oyuncakla ilgili üç not. A: Dışarıdan kablo görünmüyor. B: Kılavuz: şarjlı pille çalışır. C: Oyuncağın gövdesi yeşil.",
      "B",
      "B’de aracın içindeki şarjlı pilden elektrik aldığı yazıyor"
    ],
    "5": [
      "g3-electric-empty-room-week.svg",
      "Sınıf boşken yanan lamba. Dolu kutu bir dakika. Aynı lamba ve ayar. Pzt.: 6 dakika açık. Salı: 8 dakika açık. Çarş.: 3 dakika açık.",
      "5 dakika",
      "Salı 8, çarşamba 3 dakika"
    ],
    "9": [
      "g3-electric-light-minimum.svg",
      "Aynı lamba için üç plan. Plan, Çalışırken, İşten sonra. A, 8 dakika, 4 dakika. B, 6 dakika, 0 dakika. C, 8 dakika, 1 dakika.",
      "C",
      "A, 8 dakika ihtiyacı karşılar ama 4 dakika boşta yanar"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-electric-reading-minimum-zor-test-2.svg",
      "Üç günlük okuma kaydı. Gün, Okuma ışığı, Boş yere açık. Pazartesi, 7 dakika, 4 dakika. Salı, 5 dakika, 0 dakika. Çarşamba, 7 dakika, 1 dakika.",
      "Çarşamba",
      "Pazartesi ve çarşamba gerekli 7 dakikayı karşılıyor"
    ],
    "2": [
      "g3-electric-two-electrical-records-zor-test-2.svg",
      "Araçların etiket kayıtları. 1: A: Pil ile ışık verir. 2: C: Mavi bir gövdesi var. 3: C: Şarjlı pili ile motoru döner.",
      "1 ve 3",
      "1, A’nın pilden; 3, C’nin şarjlı güç kaynağından elektrik aldığını belirtir"
    ],
    "4": [
      "g3-electric-shorter-more-energy-zor-test-2.svg",
      "İki cihazın ölçüm kartı. Cihaz, Çalıştı, Ölçülen enerji. A, 6 dakika, 4 birim. B, 3 dakika, 7 birim.",
      "B, A’dan kısa çalıştığı hâlde daha çok kullanmış.",
      "B 3, A 6 dakika çalışmış; kullanım ölçümleri sırasıyla 7 ve 4 birim"
    ],
    "5": [
      "g3-electric-total-two-days-zor-test-2.svg",
      "Lamba boş yere kaç dk. yandı?. Gün, Önce, Sonra. Pazartesi, 5 dakika, 2 dakika. Salı, 7 dakika, 3 dakika.",
      "7 dakika",
      "Önce toplam 5 + 7 = 12 dakika"
    ],
    "7": [
      "g3-electric-which-needs-adult-zor-test-2.svg",
      "Üç ayrı sınıf notu. A: El gücüyle çalışan zımba rafta. B: Çalışan cihazın yanında su var. C: Pilli saat kuru rafta çalışıyor.",
      "Yalnız B",
      "B’de cihazın yanına su dökülmüş"
    ],
    "9": [
      "g3-electric-simple-savings-plan-zor-test-2.svg",
      "Okuma lambası için üç plan. Plan, Okuma ışığı, Boş yere açık. A, 4 dakika, 2 dakika. B, 6 dakika, 3 dakika. C, 6 dakika, 0 dakika.",
      "A ve C",
      "A toplam 4 + 2 = 6, C ise 6 + 0 = 6 dakika açık"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-yasamimizi-kolaylastiran-elektrik-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} electricity and energy evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-electric-desk-lamp-days.svg','g3-electric-needed-vs-extra.svg','g3-electric-empty-room-week.svg','g3-electric-shorter-more-energy-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=yasamimizi-kolaylastiran-elektrik&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
