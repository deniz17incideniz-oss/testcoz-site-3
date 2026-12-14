import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-nature-water-uses.svg",
      "Solda yıkanan sebze ve su damlası; sağda sulanan fidan ve su damlası var.",
      "Sudan",
      "Sebzeyi yıkamak için su kullanılıyor"
    ],
    "3": [
      "g3-nature-school-north.svg",
      "Kuzey oku yukarıyı gösteriyor. Dikey yolun altında Okul, üstünde Kitaplık; kesişen yatay yolun solunda Bahçe, sağında Oyun alanı var.",
      "Kitaplık",
      "Kuzey oku yukarıyı gösteriyor"
    ],
    "5": [
      "g3-nature-drill-route.svg",
      "Solda Okul var. Üstteki kesik çizgili A yolu sağ üstte Oyun alanına, alttaki düz B yolu sağ altta Toplanma alanına gidiyor.",
      "B yolu; toplanma alanına ulaşıyor.",
      "Okuldan çıkan B çizgisi Toplanma alanı kutusunda bitiyor"
    ]
  },
  "orta": {
    "1": [
      "3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1-soru-2.svg",
      "Kuzey oku yukarıyı gösterir. Gölet üst orta kutuda; orta sırada soldan sağa Oyun alanı, Park, Sağlık Ocağı; Pazar alt orta kutudadır.",
      "Park",
      "Gölet’in güneyi krokide aşağıdadır"
    ],
    "2": [
      "g3-nature-drill-stages.svg",
      "A: Buluşma yerini öğren. B: Çök–Kapan–Tutun. C: Sarsıntı durunca öğretmenle toplanma alanına geç.",
      "B kartı",
      "B kartındaki Çök–Kapan–Tutun, sarsıntı sırasında baş ve boynu korumaya yardım eder"
    ],
    "6": [
      "g3-nature-paper-record.svg",
      "Geçen hafta: 8 temiz kâğıt. Bu hafta: 12 temiz kâğıt.",
      "Bu hafta kutuya 8 yerine 12 temiz kâğıt bırakılmış.",
      "Defterde aynı kutu için ilk hafta 8, ikinci hafta 12 kâğıt yazıyor"
    ],
    "9": [
      "3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1-soru-10.svg",
      "A planı: Boş yüzü olan sayfayı kullan. Kutular işaretsiz. B planı: Kutuları etiketle. Tüm eski kâğıtları at.",
      "Boş yüzü olan sayfayı yeniden kullanıp kutulara anlaşılır etiket koymak.",
      "A kullanılabilir sayfanın boş yüzünü değerlendiriyor"
    ]
  },
  "zor": {
    "1": [
      "3-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-2.svg",
      "Solda Okul, sağda Toplanma alanı var. Üstteki A yolu bir kapalı geçit işaretinden geçiyor. Alttaki B yolu kapalı geçide uğramadan aynı alana ulaşıyor.",
      "B; kapalı geçide uğramadan aynı alana varır.",
      "× işareti A üzerindeki geçidin kapalı olduğunu gösteriyor"
    ],
    "7": [
      "3-sinif-hayat-bilgisi-doga-ve-cevre-zor-test-1-soru-8.svg",
      "Afişten önce: 9 şişe. Afişten sonra: 4 şişe.",
      "Şişe sayısı 9’dan 4’e indi; nedenini anlamak için başka kayıt da gerekir.",
      "İki kayıt aynı yerde ve aynı sürede: önce 9, sonra 4"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-nature-moss-evidence-zor-test-2.svg",
      "İki kutuda da kuzey oku yukarıyı gösteriyor. Yosunu gösteren noktalı yay A ağacının üst tarafında, B ağacının alt tarafında.",
      "A’nın yosunu kuzeyde, B’ninki güneyde işaretli.",
      "Kuzey iki kutuda da yukarı"
    ],
    "2": [
      "g3-nature-crossing-map-zor-test-2.svg",
      "Kuzey oku yukarı. Giriş sol altta, Çınar sol üstte. Çınar hizasındaki yatay yol doğuya giderken dereyi Köprü işaretinde geçiyor. Bank derenin doğusunda.",
      "Köprüde",
      "Kuzey yukarı, doğu sağ taraftır"
    ],
    "4": [
      "g3-nature-sort-drill-zor-test-2.svg",
      "A: Okul krokisini önceden incele. B: Çök–Kapan–Tutun. C: Öğretmenle belirlenen toplanma yerine geç.",
      "C kartı",
      "C öğretmenle belirlenen toplanma yerine geçmeyi anlatıyor"
    ],
    "5": [
      "g3-nature-soil-movement-zor-test-2.svg",
      "A’da su oku yamacın yüzünden aşağı ilerliyor ve ayrı küçük toprak taneleri gösterilmiş. B’de büyük bir toprak parçasının yamaçtan birlikte kaydığı çizilmiş.",
      "A’da taneler akışla taşınıyor; B’de bir toprak kütlesi yamaçtan kayıyor.",
      "A’da su akışı ayrı küçük taneleri taşıyor; bu su erozyonuna örnek"
    ],
    "7": [
      "g3-nature-maintenance-notes-zor-test-2.svg",
      "A • Bakım notu: Bahçe musluğu kapalıyken damlıyor. B • Onarım fişi: Aynı musluğun contası değişti. C • Okul panosu: Teneffüs 10.30’da.",
      "A ve B",
      "A’da musluk kapalı olmasına rağmen damlama var"
    ],
    "9": [
      "g3-nature-litter-inference-zor-test-2.svg",
      "A • Gözlenen kıyı: 2 plastik parça. B • Gözlenen kıyı: 6 plastik parça.",
      "B’de görülen plastik parça daha fazla; bunun nedenini sayımlar tek başına göstermiyor.",
      "İki yerde aynı süre gözlem yapılmış ve B’de 6, A’da 2 parça görülmüş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-hayat-bilgisi-doga-ve-cevre-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} directions, care for resources and drill evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-nature-water-uses.svg','g3-nature-drill-route.svg','g3-nature-drill-stages.svg','g3-nature-moss-evidence-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=doga-ve-cevre&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
