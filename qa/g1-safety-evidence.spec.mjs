import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-safety-handwash-items.svg",
      "Temizlik araçları. A: tarak. B: sabun. C: diş fırçası. D: kitap.",
      "B",
      "B kartında sabun var"
    ],
    "1": [
      "g1-safety-red-pedestrian.svg",
      "Yaya ışığı. Yaya ışığında kırmızı yanıyor, diğer ışık sönük. Yanan ışığın yanında YANIK yazıyor.",
      "Kırmızı, beklemeliyiz.",
      "Kırmızı yaya ışığı yanıyor"
    ],
    "3": [
      "g1-safety-daily-habits.svg",
      "Akşam planı. Sıra, İş. 1, Akşam yemeği. 2, Dişleri fırçala. 3, Uyu.",
      "Dişleri fırçalamak.",
      "Çizelgede ikinci iş dişleri fırçalamak"
    ],
    "4": [
      "g1-safety-personal-boundary.svg",
      "Kişisel alan. Ada: Sarılmak istemiyorum. Ece: Tamam, saygı duyarım..",
      "Kararına saygı duyuyor.",
      "Ece “Tamam, saygı duyarım” diyor"
    ],
    "6": [
      "g1-safety-seat-belt.svg",
      "Araçta güvenlik. A: top. B: çanta. C: kitap. D: emniyet kemeri.",
      "D",
      "D kartında emniyet kemeri var"
    ],
    "7": [
      "g1-safety-help-adult.svg",
      "Yardım iste. Ali: Yerde kırık cam var. Ece: Öğretmene haber verelim..",
      "Öğretmene haber vermeyi.",
      "Ece öğretmene haber vermeyi öneriyor"
    ],
    "9": [
      "g1-safety-morning-routine.svg",
      "Sabah işleri. İş, Yapıldı mı?. Kahvaltı, Evet. Diş fırçalama, Hayır. Çanta hazırlama, Evet.",
      "Diş fırçalama.",
      "Diş fırçalama satırında Hayır yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-safety-crossing-a.svg",
      "Karşıya geçiş. Üstte ve altta kaldırım var. Beyaz çizgili yaya geçidi A; B ve C yol üzerindeki çizgisiz yerler.",
      "A",
      "A’da beyaz yaya geçidi çizgileri görülüyor"
    ],
    "2": [
      "g1-safety-personal-space.svg",
      "İzin isteme. Can: Elini tutabilir miyim? Lina: Şimdi istemiyorum..",
      "Lina’nın kararına saygı duymalı.",
      "Lina “Şimdi istemiyorum” diyor"
    ],
    "3": [
      "g1-safety-care-items.svg",
      "Kişisel eşyalar. Kişi, Diş fırçası. Ada, Mavi. Can, Yeşil. Ece, Turuncu.",
      "Mavi",
      "Ada’nın satırında Mavi yazıyor"
    ],
    "4": [
      "g1-safety-green-pedestrian.svg",
      "Geçiş ışığı. Yaya ışığında yeşil yanıyor, diğer ışık sönük. Yanan ışığın yanında YANIK yazıyor.",
      "Yetişkinle kaldırımda güvenli geçişi beklemeliyiz.",
      "Yeşil yaya ışığı yansa bile araçların durduğundan emin olmalıyız"
    ],
    "5": [
      "g1-safety-daily-check.svg",
      "Günlük düzen. İş, Ada. Hareket, Evet. Düzenli uyku, Hayır. Temizlik, Evet.",
      "Düzenli uyku.",
      "Düzenli uyku satırında Hayır yazıyor"
    ],
    "7": [
      "g1-safety-toothbrush-card.svg",
      "Bakım araçları. A: sabun. B: tarak. C: diş fırçası. D: elma.",
      "C",
      "C’de diş fırçası çizilmiş"
    ],
    "9": [
      "g1-safety-emergency-help.svg",
      "Bir acil durum. Dumanı fark ettim. Güvenli yere çıktım. Yetişkine haber verdim..",
      "Güvenli yere çıktı.",
      "Notta dumanı fark ettikten sonra güvenli yere çıktığı yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-safety-approaching-car-zor-test-2.svg",
      "Yaya geçidi. Yaya geçidinin solunda sağa doğru yaklaşan araç var. İki yanda kaldırım, ortada beyaz yaya geçidi.",
      "Kaldırımda güvenli geçişi beklemeliyim.",
      "Araç geçide doğru yaklaşıyor"
    ],
    "1": [
      "g1-safety-respect-the-answer-zor-test-2.svg",
      "Kişisel alan. Ali: Sarılabilir miyim? Can: Hayır, istemiyorum..",
      "Can’ın kararına saygı duymalı.",
      "Can “Hayır, istemiyorum” diyor"
    ],
    "3": [
      "g1-safety-personal-cleaning-zor-test-2.svg",
      "Bakım sırası. Sıra, Yapılacak iş. 1, Ellerini ıslat. 2, Sabunla yıka. 3, Durula. 4, Kurula.",
      "Suyla durulamalı.",
      "Listede sabunla yıkamak ikinci, durulamak üçüncü adım"
    ],
    "4": [
      "g1-safety-emergency-number-zor-test-2.svg",
      "Yardım kartı. Kartta 112 Acil çağrı ve Gerçek acil durumlar için yazıyor.",
      "112",
      "Kartta 112 yazıyor"
    ],
    "6": [
      "g1-safety-personal-care-pictures-zor-test-2.svg",
      "Kişisel bakım. A: kitap. B: diş fırçası. C: top.",
      "B",
      "B kartında diş fırçası var"
    ],
    "7": [
      "g1-safety-daily-routines-zor-test-2.svg",
      "Günlük alışkanlık. Öğrenci, Uyku, Hareket. Ada, Düzenli, Var. Ece, Düzensiz, Var. Can, Düzenli, Yok.",
      "Ada",
      "Ada’nın Uyku sütununda Düzenli, Hareket sütununda Var yazıyor"
    ],
    "9": [
      "g1-safety-safe-help-zor-test-2.svg",
      "Güvenli yardım. Ada: Yerde kırık cam var. Can: Yaklaşmadan öğretmene söyleyelim..",
      "Kırık cama yaklaşmadan öğretmene haber vermeyi.",
      "Can yaklaşmadan öğretmene söylemeyi öneriyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-sagligim-ve-guvenligim-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-safety-red-pedestrian.svg','g1-safety-crossing-a.svg','g1-safety-approaching-car-zor-test-2.svg','g1-safety-emergency-number-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=sagligim-ve-guvenligim&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
