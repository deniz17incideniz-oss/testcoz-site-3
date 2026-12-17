import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-habitat-pond-map.svg",
      "Gölet ve taşlık alan. P solda, gölet kıyısındaki nokta. R sağda, kuru taşlık alandaki nokta.",
      "Yalnız P",
      "P gölet kıyısında, R ise kuru taşlıkta"
    ],
    "2": [
      "g3-habitat-garden-count.svg",
      "Bahçedeki sayım. 4 karınca, 2 uğur böceği, 1 papatya gözlenmiş.",
      "3",
      "Karınca, uğur böceği ve papatya olmak üzere üç çeşit görülmüş"
    ],
    "4": [
      "g3-habitat-reeds-notes.svg",
      "Üç gözlem notu. 1. not: Karıncalar kuru taşların arasında yürüdü. 2. not: Su kenarında, sazların arasında bir kuş görüldü. 3. not: Sazlığın kenarında iki yassı taş görüldü.",
      "2. not",
      "2"
    ],
    "6": [
      "g3-habitat-observation-symbols.svg",
      "İki alandaki gözlem işaretleri. Dolu daire karıncayı, çiçek simgesi papatyayı gösterir. A’da yalnız dolu daire var. B’de hem daire hem çiçek var.",
      "B alanında",
      "İşaretleri açıklayan anahtarda papatya bir çiçekle gösteriliyor"
    ],
    "8": [
      "g3-habitat-nest-routes.svg",
      "Yuvadan uzakta gözlem. Giriş ile gözlem noktası arasında iki yol var. Düz Yol 1 yuvanın işaretli bölgesinden geçiyor. Kesikli Yol 2 bu bölgenin dışından dolaşıp gözlem noktasına ulaşıyor.",
      "Yol 2",
      "Yol 1, yuvanın olduğu bölümden geçiyor"
    ],
    "9": [
      "g3-habitat-animal-and-location.svg",
      "İki kısa gözlem kaydı. A: Çiçeklerin üzerinde bir kelebek görüldü. B: Patika kenarında iki kuru taş görüldü.",
      "Yalnız A",
      "A’da kelebeğin çiçeklerin üzerinde görüldüğü yazıyor; canlı ve yer birlikte verilmiş"
    ]
  },
  "orta": {
    "0": [
      "g3-habitat-total-vs-variety.svg",
      "Eşit alan ve eşit süreyle sayım. K: 8 karınca. L: 3 karınca, 2 papatya ve 1 uğur böceği. Her satır bir canlı çeşididir.",
      "K alanında",
      "K’de 8 birey ama bir çeşit, L’de 6 birey ama üç çeşit kaydedilmiş"
    ],
    "2": [
      "g3-habitat-two-clues.svg",
      "Yaşam alanı gözlem kaydı. A: karınca görüldü, kelebek görülmedi. B: karınca görülmedi, kelebek görüldü. C: ikisi de görüldü.",
      "C",
      "A’da yalnız yerde karınca, B’de yalnız çiçekte kelebek kaydı var"
    ],
    "4": [
      "g3-habitat-two-visits.svg",
      "Eşit süreyle kelebek gözlemi. X bölümünde birinci gözlemde 2, ikincide 0 kelebek; Y bölümünde birincide 2, ikincide 3 kelebek görüldü.",
      "İki gözlemde de Y bölümünde kelebek görülmüş.",
      "Y’de önce 2, sonra 3 kelebek görülmüş"
    ],
    "6": [
      "g3-habitat-common-animals.svg",
      "Görülen canlı çeşitleri. A alanında karınca, papatya ve kelebek görüldü. B alanında salyangoz, karınca ve yonca görüldü.",
      "Karınca",
      "İki çizelgede de karınca var"
    ],
    "7": [
      "g3-habitat-protect-paths.svg",
      "Benzer iki bahçe yolu. A: Patikada kal levhası var. Yol yanında çiçekler var.. B: Patikada kal levhası yok. Yol yanında çiçekler var..",
      "Patika levhası olan ve olmayan benzer iki yerde aynı sürede ezilen çiçekleri kaydetmek",
      "Görselde iki yerde de yol kenarında çiçek var, ama yalnız A’da levha var"
    ],
    "8": [
      "g3-habitat-pond-four-records.svg",
      "Gölet çevresindeki dört not. 1: Su yüzeyinde su bitkisi görüldü. 2: Su kıyısındaki düz taşlar görüldü. 3: Kıyıdaki sazlarda bir kuş görüldü. 4: Kuru patikada karınca görüldü.",
      "1. kayıt",
      "Kayıt 1’de su yüzeyinde görülen su bitkisi var"
    ]
  },
  "zor": {
    "1": [
      "g3-habitat-two-day-union.svg",
      "İki günlük canlı listesi. Pazartesi, Salı. Karınca, Karınca. Papatya, Papatya. Kelebek, Uğur böceği.",
      "4",
      "Karınca ve papatya iki günde de var, her birini bir kez sayarız"
    ],
    "4": [
      "g3-habitat-food-and-shelter.svg",
      "Bir kuşun üç yerdeki kaydı. K: Böcek yiyor . L: Taşta kısa süre duruyor . M: Böcek yiyor ve yuvasına dönüyor.",
      "M",
      "M’de kuş hem böcek yerken hem dallar arasındaki yuvasına dönerken görülmüş"
    ],
    "6": [
      "g3-habitat-two-site-conditions.svg",
      "Doğa gezisindeki üç nokta. Nokta, Patikada, Bölgenin dışında. A, Evet, Hayır. B, Evet, Evet. C, Hayır, Evet.",
      "B",
      "A patikada ama işaretli bölgenin içinde"
    ],
    "9": [
      "g3-habitat-match-protection.svg",
      "Üç alanda görülen sorun. A: Su kıyısında çöp var . B: Patika dışındaki çiçekler ezilmiş. C: Çit kapısı açık kalmış .",
      "Ziyaretçileri işaretli yola yönlendirmek",
      "B’de patika dışına basılan yerde çiçeklerin ezildiği kaydedilmiş"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-habitat-more-and-more-types-zor-test-2.svg",
      "İki alandaki gözlem. Canlı çeşidi, A alanı, B alanı. Uğur böceği, 6, 3. Karınca, 3, 2. Kelebek, 0, 1.",
      "A’da daha çok birey, B’de daha çok çeşit görülmüş.",
      "A’da 6 + 3 = 9 birey ve iki çeşit, B’de 3 + 2 + 1 = 6 birey ve üç çeşit görülmüş"
    ],
    "2": [
      "g3-habitat-three-trails-zor-test-2.svg",
      "Gölet için üç gözlem yolu. Başlangıçtan gözlem noktasına üç yol gider. Üstteki Yol 1 çiçekliğe girer. Ortadaki Yol 2 yuva bölgesine girer. Alttaki Yol 3 iki bölgeye de girmez.",
      "Yol 3",
      "Yol 1 çiçekliğe, Yol 2 yuva bölgesine giriyor"
    ],
    "4": [
      "g3-habitat-two-day-overlap-zor-test-2.svg",
      "İki güne ait gözlem kartı. 1. gün, 2. gün. Karınca, Salyangoz. Kelebek, Papatya. Serçe, Karınca. Papatya, Uğur böceği.",
      "Karınca ve papatya",
      "İki sütunda da karınca ve papatya var"
    ],
    "6": [
      "g3-habitat-evidence-two-needs-zor-test-2.svg",
      "Aynı kıyı şeridinden üç not. 1: Ördekler kıyıda besin aradı. 2: Balıklar kıyı bitkilerine saklandı. 3: Kıyı yolu 10 metre uzunlukta.",
      "1 ve 2",
      "1’de ördeklerin kıyıda besin aradığı, 2’de küçük balıkların sudaki kıyı bitkileri arasında saklandığı görülmüş"
    ],
    "7": [
      "g3-habitat-same-variety-more-zor-test-2.svg",
      "Bahçede üç günlük sayım. Gün, Birey sayısı, Çeşit sayısı. 1, 4, 2. 2, 7, 2. 3, 8, 3.",
      "2. günde, 1. güne göre",
      "1"
    ],
    "9": [
      "g3-habitat-variety-and-frogs-zor-test-2.svg",
      "Kurbağa ve çeşitlilik kayıtları. A: 4 çeşit, kurbağa ilk gözlemde var, sonda yok. B: 4 çeşit, kurbağa iki gözlemde de var. C: 2 çeşit, kurbağa iki gözlemde de var.",
      "B",
      "A’da dört çeşit var ama ikinci kayıtta kurbağa görülmemiş"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-canlilarin-yasam-alanlarina-yolculuk-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} habitat and biodiversity evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-habitat-nest-routes.svg','g3-habitat-total-vs-variety.svg','g3-habitat-two-day-union.svg','g3-habitat-three-trails-zor-test-2.svg'].includes(name)) {
          const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(a.violations).toEqual([]);
        }
        if (name === 'g3-habitat-evidence-two-needs-zor-test-2.svg') {
          const response = await page.request.get('/images/tests/'+name);
          expect(response.ok()).toBe(true);
          const svg = await response.text();
          expect(svg).toContain('Ördekler kıyıda besin');
          expect(svg).toContain('Balıklar kıyı bitkilerine');
          expect(svg).toContain('Kıyı yolu 10 metre');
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=canlilarin-yasam-alanlarina-yolculuk&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
