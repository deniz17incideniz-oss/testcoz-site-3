import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-nature-living-things.svg",
      "Bahçe gözlemi. Soldan sağa üç çizim: Bitki, Taş, Kuş.",
      "Taş",
      "Taş cansızdır"
    ],
    "1": [
      "g1-nature-known-materials.svg",
      "Kutuların etiketleri. Kutu, Malzeme. A, Kâğıt. B, Plastik. C, Metal.",
      "A kutusu.",
      "A kutusunun etiketinde Kâğıt yazıyor"
    ],
    "3": [
      "g1-nature-sun-largest.svg",
      "Gök cisimleri modeli. Soldan sağa Dünya, Güneş, Ay. Büyüklük sırası: Güneş en büyük, Dünya ortada, Ay en küçük. Model ölçeksizdir.",
      "Güneş",
      "En büyük top Güneş diye etiketlenmiş"
    ],
    "4": [
      "g1-nature-flood-clues.svg",
      "Doğa olayları. Afet, Belirti. Sel, Suyun çevreye yayılması. Deprem, Yerin sarsılması.",
      "Sel",
      "Tabloda suyun çevreye yayılması Sel satırında"
    ],
    "6": [
      "g1-nature-sort-paper.svg",
      "Ayrı toplanacak atıklar. Soldan sağa üç çizim: Kâğıt, Plastik şişe, Metal kutu.",
      "Plastik şişe.",
      "Kâğıt ve metal kutu ayrılınca resimde plastik şişe kalır"
    ],
    "7": [
      "g1-nature-garden-record.svg",
      "Bahçede görülenler. Yer, Gözlem. Ağaç, Kuş. Çiçek, Kelebek. Toprak, Karınca.",
      "Kelebek",
      "Çiçek satırında Kelebek yazıyor"
    ],
    "9": [
      "g1-nature-earth-model.svg",
      "Model etiketi. Dünya: Yaşadığımız gezegen Ay: Dünya’nın doğal uydusu.",
      "Ay",
      "Kartta Ay, Dünya’nın doğal uydusu olarak tanıtılıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-nature-two-parks.svg",
      "İki yerde gözlem. Yer, Kaydedilenler. Bahçe, Kuş ve karınca. Park, Kuş ve kelebek.",
      "Kuş",
      "Kuş iki yerde de yazılmış"
    ],
    "1": [
      "g1-nature-moon-smaller.svg",
      "Üç model topu. Soldan sağa Güneş, Ay, Dünya. Büyüklük sırası: Güneş en büyük, Dünya ortada, Ay en küçük. Model ölçeksizdir.",
      "Ay",
      "Ay topu Dünya topundan küçük"
    ],
    "3": [
      "g1-nature-sorting-check.svg",
      "Atık kutuları. Kutu, Etiket, İçindekiler. A, Kâğıt, Defter. B, Metal, Kutu. C, Plastik, Cam şişe.",
      "C’den cam şişeyi",
      "C kutusuna cam şişe konmuş ama etiketi Plastik"
    ],
    "4": [
      "g1-nature-hazard-comparison.svg",
      "Olay kayıtları. Kayıt, Görülen olay. A, Yer sarsıldı. B, Dere taştı. C, Yamaç toprağı kaydı.",
      "C",
      "C kaydında yamaç toprağının kaydığı yazıyor"
    ],
    "5": [
      "g1-nature-two-containers.svg",
      "Boş ambalajlar. Soldan sağa üç çizim: Cam şişe, Metal kutu, Karton.",
      "Cam şişe ile metal kutu.",
      "Cam şişe camdan, metal kutu metalden yapılmıştır"
    ],
    "7": [
      "g1-nature-school-waste.svg",
      "Sınıfta toplananlar. Malzeme, Sayı. Kâğıt, 4. Plastik, 2. Metal, 3.",
      "Kâğıt ve plastik.",
      "Kâğıt 4 ile en çok, plastik 2 ile en az"
    ],
    "9": [
      "g1-nature-after-rain.svg",
      "Yağmurdan sonra. Gözlem, Nerede?. Salyangoz, Taş yanında. Serçe, Ağaç dalında. Su birikintisi, Yol kenarında.",
      "Kuş dalda, salyangoz taşın yanında.",
      "Serçe canlıdır ve ağaç dalında görülmüştür"
    ]
  },
  "zor": {
    "0": [
      "g1-nature-morning-noon.svg",
      "İki gözlem zamanı. Zaman, Görülen hayvanlar. Sabah, Serçe ve arı. Öğle, Arı ve karınca.",
      "Sabah ve öğle.",
      "Arı hem Sabah hem Öğle satırında var"
    ],
    "1": [
      "g1-nature-light-model.svg",
      "Gök cisimleri. Cisim, Kendi ışığı. Güneş, Var. Dünya, Yok. Ay, Yok.",
      "Dünya ve Ay.",
      "Dünya ve Ay satırlarında Yok yazıyor"
    ],
    "3": [
      "g1-nature-classify-events.svg",
      "İki olay kaydı. Kayıt, Gözlenen olay. A, Toprak yamaçtan kaydı. B, Dere yatağından taştı.",
      "Heyelan, sel.",
      "A’da yamaçtaki toprak kaymış: heyelan"
    ],
    "4": [
      "g1-nature-paper-and-metal.svg",
      "Atık masası. Soldan sağa üç çizim: Karton, Metal kutu, Kâğıt.",
      "Karton ve kâğıt.",
      "Karton ve kâğıt aynı kutuya gidebilir"
    ],
    "6": [
      "g1-nature-what-we-saw.svg",
      "Üç gözlem notu. Not, Gözlenen durum. A, Bir kuş dala kondu. B, İki karınca yürüdü. C, Bir kuş uçtu.",
      "A ve C.",
      "A ve C bir kuşu, B karıncaları anlatıyor"
    ],
    "7": [
      "g1-nature-middle-size.svg",
      "Büyüklük modeli. Soldan sağa Ay, Güneş, Dünya. Büyüklük sırası: Güneş en büyük, Dünya ortada, Ay en küçük. Model ölçeksizdir.",
      "Ay, Dünya, Güneş.",
      "Ay topu en küçük, Dünya topu ortada ve Güneş topu en büyük"
    ],
    "9": [
      "g1-nature-recycle-relabel.svg",
      "Kutu kontrolü. Kutu, İçindeki, Etiket. A, Cam şişe, Plastik. B, Karton, Kâğıt. C, Metal kutu, Metal.",
      "A: Cam.",
      "A’da cam şişe var ama Plastik yazıyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-nature-common-observation-zor-test-2.svg",
      "İki günün notları. Gün, Görülenler. Salı, Kelebek, taş, arı. Çarşamba, Kelebek, kuş, taş.",
      "Kelebek ve taş.",
      "Kelebek canlı, taş cansız"
    ],
    "1": [
      "g1-nature-size-and-light-zor-test-2.svg",
      "Modelden bilgi. Cisim, Büyüklük, Işık yayar mı?. Güneş, En büyük, Evet. Dünya, Ortada, Hayır. Ay, En küçük, Hayır.",
      "Dünya",
      "Dünya’nın satırında Ortada ve Hayır yazıyor"
    ],
    "3": [
      "g1-nature-flood-not-quake-zor-test-2.svg",
      "Haber kartları. Kart, Olay. K, Dere taşıp yolu kapladı. L, Yer kısa süre sarsıldı. M, Yamaçtan toprak kaydı.",
      "L ve M.",
      "L’de yer sarsılıyor: deprem"
    ],
    "4": [
      "g1-nature-which-bin-remains-zor-test-2.svg",
      "Toplama planı. Kutu, Alınacaklar. A, Metal kutular. B, Plastik şişeler. C, Temiz kâğıtlar.",
      "C ve A.",
      "Karton temiz kâğıtlarla C’ye, metal kutu A’ya gider"
    ],
    "6": [
      "g1-nature-two-living-zor-test-2.svg",
      "Bahçe çizimleri. Soldan sağa üç çizim: Serçe, Taş, Fidan.",
      "Taş",
      "Taş cansızdır; serçe ve fidan canlıdır"
    ],
    "7": [
      "g1-nature-compare-fairly-zor-test-2.svg",
      "Model kılavuzu. Turuncu top: Güneş Mavi top: Dünya Gri top: Ay.",
      "Dünya ve Ay.",
      "Kılavuzda mavi Dünya, gri Ay"
    ],
    "9": [
      "g1-nature-clean-materials-zor-test-2.svg",
      "Malzeme kayıtları. Atık, Malzeme. Gazete, Kâğıt. Kavanoz, Cam. Karton kutu, Kâğıt.",
      "Gazete ve karton kutu.",
      "Gazete ve karton kutu kâğıt grubunda"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-doga-ve-cevre-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-nature-living-things.svg','g1-nature-two-containers.svg','g1-nature-morning-noon.svg','g1-nature-size-and-light-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=doga-ve-cevre&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
