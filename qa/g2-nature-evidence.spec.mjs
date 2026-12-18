import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const original = (level, n) => `2-sinif-hayat-bilgisi-doga-ve-cevre-${level}-test-1-soru-${n}.svg`;
const sets = {
  kolay: {
    0: ['g2-nature-rain-symbol.svg', /salı kartında altında damlalar/, 'Salı', 'bulutun altından damlalar'],
    1: [original('kolay',2), /Güneş sağda B tarafında/, 'B tarafı', 'yaklaşık olarak bulmamıza'],
    3: ['g2-nature-close-tap.svg', /Nehir fırçalarken musluk kapalı/, 'Nehir', 'ihtiyaç olmayan sürede su harcamamayı'],
    4: [original('kolay',5), /kollu üç küçük işaret/, 'Kar', 'tek başına mevsimi kesin olarak göstermez'],
    6: ['g2-nature-symbol-key.svg', /B: buluttan inen damlalar.*C: buluttan inen yıldız biçimli işaretler/, 'B yağmurlu, C kar yağışlı.', 'damla yerine kollu kar taneleri'],
    7: [original('kolay',8), /Bank etiketinin tarafında/, 'Bank', 'bank bu çizimde batı tarafındadır'],
    9: [original('kolay',10), /beş.*üç eş damla/, 'B grubu', 'üç ölçü kullanan B'],
  },
  orta: {
    0: ['g2-nature-two-season-days.svg', /Sonbahar.*damlaları.*Kış.*kar taneleri/, 'Kaydedilen iki günde farklı hava olayları görülmüş.', 'her sonbahar veya kış gününün'],
    1: [original('orta',2), /solda A tarafında.*sağda B/, 'Doğu', 'Batının karşısı doğu'],
    3: ['g2-nature-verify-source.svg', /AFAD eğitim kılavuzu.*yazarı ve tarihi bilinmiyor/, 'A, çünkü yayımlayan kurum ve tarih belli.', 'güncel olduğunu kontrol etmek'],
    4: [original('orta',5), /perşembe Kayıt yok/, 'Perşembenin havası bu defterden anlaşılamaz.', 'yalnızca bilgi yazılmamış'],
    6: ['g2-nature-empty-room.svg', /A’nın lambaları açık.*B’nin lambaları kapalı/, 'Yalnız A', 'gereksiz tüketimi önler'],
    7: [original('orta',8), /Güneş’i ve Fidanlık çizimin solunda/, "Soldaki fidanlıktan", "Sabah Güneş’i çizimin solunda"],
    9: [original('orta',10), /beş damla.*üç damla/, '2', '5 − 3 = 2'],
  },
  "zor": {
    1: ["2-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-2.svg", "Pazartesi ve çarşamba kartlarında damlasız bulut, salı kartında ışınlı Güneş var.", "Pazartesi ve çarşamba", "Pazartesi ve çarşamba bulutlu"],
    3: ["g2-nature-walk-opposite.svg", "Solda A ve sabah Güneş’i, sağda B, aşağıda C var. A ile B ortadaki noktadan geçen aynı düz yolun uçlarında.", "B", "A sabah Güneş’inin görüldüğü, yaklaşık doğu tarafıdır"],
    4: ["2-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-5.svg", "A masasında kâğıtların bir yüzü dolu, diğer yüzü temiz ve boş. B masasında iki yüzü de dolu.", "A’nın tek yüzü dolu temiz kâğıtlarını ayırmak", "A’nın kâğıtlarında yazılabilecek temiz boş yüzler var"],
    6: ["g2-nature-family-plan.svg", "Aile toplantısı ve hazırlık çantası konuşuldu diye yazıyor. Nasıl haberleşiriz sorusu yanıtsız.", "Güvenilen bir yetişkinle haberleşme planını konuşup yazmak", "Eksik olan bilgi haberleşme planı"],
    7: ["2-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-8.svg", "Kışta 17 Ocak yağmur, 18 Ocak kar. İlkbaharda 17 Nisan bulutlu, 18 Nisan yağmur.", "Yağmur bu iki kayıtta da gözlenmiş.", "Her kartın bir satırında yağmur var"],
    9: ["2-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-10.svg", "Deneme A satırında altı, Deneme B satırında dört eş damla var. Bir damla bir ölçü su.", "Deneme B, 2 ölçü az", "A’da 6, B’de 4 eş ölçü var"],
  },
  "zor-test-2": {
    0: ["g2-nature-far-stop-zor-test-2.svg", "Akşam Güneş’i sol kenarda, Bank onun altında, Çeşme sağ kenarda, Fidan ortanın altında.", "Çeşme", "Gün batımı solda, bankın yakınında"],
    1: ["g2-nature-two-observers-zor-test-2.svg", "A pazartesi yağmur, salı açık, çarşamba bulutlu yazmış. B pazartesi bulutlu, salı açık, çarşamba bulutlu yazmış.", "Pazartesi", "Pazartesi A ‘Yağmur’, B ‘Bulutlu’ yazmış"],
    3: ["g2-nature-three-rooms-zor-test-2.svg", "A dolu ve ışık açık. B boş ve ışık kapalı. C boş ve ışık açık.", "C odası", "A’da ışık yanıyor ama oda kullanılıyor"],
    5: ["g2-nature-check-label-zor-test-2.svg", "Pazartesi Güneş simgesi ve Güneşli yazısı; salı damlasız bulut ve Yağmurlu yazısı; çarşamba bulut altında kar taneleri ve Karlı yazısı var.", "Salı", "Salı satırında damlasız bulut çizilmiş ama ‘Yağmurlu’ yazılmış"],
    7: ["g2-nature-missing-date-zor-test-2.svg", "A okulun hazırlık notu ve tarihi 10 Ekim. B başka bir hazırlık notu ve tarihi belirtilmemiş.", "Kartlardan anlaşılamaz.", "A’nın tarihi biliniyor, B’nin tarihi yazmıyor"],
    9: ["g2-nature-week-count-zor-test-2.svg", "Birinci hafta satırında bir; ikinci hafta satırında üç damla işareti var.", "İkinci haftada, iki kayıt arttı.", "Birinci haftada bir yağmur simgesi, ikinci haftada üç yağmur simgesi var"],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-doga-ve-cevre-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} weather, direction, sources and resources diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if ([original('kolay',2),'g2-nature-rain-symbol.svg','g2-nature-verify-source.svg','g2-nature-walk-opposite.svg','g2-nature-three-rooms-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=doga-ve-cevre&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
