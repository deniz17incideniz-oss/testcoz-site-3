import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-soil-stones-both.svg",
      "Eşit toprak, iki tepsi. K’de 4 küçük taş ve 1 kuru yaprak parçası. L’de 1 küçük taş ve 2 kuru yaprak parçası.",
      "K’de 4, L’de 1 taş parçası görülmesi",
      "K’de dört, L’de bir taş parçası sayılmış"
    ],
    "1": [
      "g3-soil-rock-breakup.svg",
      "Kayanın zamanla ufalanması. Önce bütün kaya, sonra çatlaklı kaya, en son birçok küçük kaya parçası.",
      "Küçük taş parçalarının kayanın ufalanmasıyla oluşabileceğini",
      "Çizimde önce bütün kaya, sonra çatlaklar ve en son küçük parçalar var"
    ],
    "2": [
      "g3-soil-soil-cutaway.svg",
      "Bir toprak örneğinin kesiti. Toprağın yüzeyinde kuru yaprak parçaları, daha aşağıda küçük taş parçaları var.",
      "Bu örnekte yaprak ve küçük taş parçaları var.",
      "Şemada iki malzemenin yeri ayrı ayrı gösteriliyor"
    ],
    "4": [
      "g3-soil-seedling-height.svg",
      "Bir filizin boy ölçümleri. 1. gün 2 cm, 3. gün 3 cm, 5. gün 6 cm.",
      "3. ve 5. gün arasında",
      "1"
    ],
    "6": [
      "g3-soil-water-pair.svg",
      "Aynı tür iki fide. A ve B başlangıçta 3 cm. İkisi de günde 6 saat ışık alıyor; A’ya 10 mL, B’ye 5 mL su veriliyor.",
      "Verilen su miktarı",
      "İki fide 3 cm boyunda başlıyor ve eşit süre ışık alıyor"
    ],
    "8": [
      "g3-soil-both-materials.svg",
      "Toprakta görülen parçalar. X’te 3 taş var, kuru yaprak parçası yok. Y’de 1 taş ve 3 kuru yaprak parçası var.",
      "Y örneğinde",
      "Y’de 1 taş ve 3 kuru yaprak parçası var; iki sayı da sıfırdan büyük"
    ]
  },
  "orta": {
    "0": [
      "g3-soil-equal-care.svg",
      "Aynı su ve ışıkla beş gün. A’nın ilk boyu 4, son boyu 6 cm; B’nin ilk boyu 4, son boyu 8 cm.",
      "B fidesi bu beş günde A’dan daha çok uzamış.",
      "A 4’ten 6 cm’ye çıkarak 2 cm, B 4’ten 8 cm’ye çıkarak 4 cm uzamış"
    ],
    "1": [
      "g3-soil-light-pair.svg",
      "Üç fidenin bakım kaydı. K: 4 saat ışık ve 10 mL su. L: 7 saat ışık ve 10 mL su. M: 7 saat ışık ve 15 mL su.",
      "K ve L",
      "K ve L’de su miktarı aynı, ışık saatleri farklı"
    ],
    "2": [
      "g3-soil-runoff.svg",
      "Eşit su dökülen iki tepsi. Bitki örtülü tepsiden 1 kaşık, üstü açık tepsiden 4 kaşık toprak kaplara taşındı.",
      "Bitki örtülü tepsiden daha az toprak taşınmış.",
      "Örtülü tepside 1 kaşık, açık tepside 4 kaşık toprak toplanmış"
    ],
    "4": [
      "g3-soil-water-through.svg",
      "İlk dakikada alt kapta biriken su. Toprak K’nın altındaki kapta 30 mL, toprak L’nin altındaki kapta 15 mL su birikti.",
      "K örneği",
      "Alt kapta K için 30 mL, L için 15 mL su birikmiş"
    ],
    "6": [
      "g3-soil-growth-versus-height.svg",
      "İki fidenin boy kayıtları. Deniz’in fidesi 3 cm’den 7 cm’ye, Efe’nin fidesi 5 cm’den 8 cm’ye ulaşmış.",
      "Deniz’in fidesi",
      "Deniz’in fidesi 3’ten 7 cm’ye, yani 4 cm uzamış"
    ],
    "8": [
      "g3-soil-root-fragments.svg",
      "Büyüteçle görülen parçalar. K’de 3 küçük taş ve 2 kök parçası. L’de 3 küçük taş var, kök parçası görülmemiş.",
      "K’de 2 kök parçası varken L’de hiç görülmemesi",
      "Taş sayıları eşit, ancak gözlenen kök parçası sayıları farklı"
    ]
  },
  "zor": {
    "0": [
      "g3-soil-first-minute.svg",
      "Farklı iki örneğin alt kapları. Örnek, Verilen su, Alt kapta. K, 40 mL, 26 mL. L, 40 mL, 18 mL.",
      "K, 8 mL",
      "K’nin alt kabında 26, L’ninkinde 18 mL ölçülmüş"
    ],
    "2": [
      "g3-soil-equal-count-different-mix.svg",
      "İki örnekte görülen parçalar. Örnek, Taş, Yaprak. K, 2, 5. L, 5, 2.",
      "Yaprak parçası sayısı",
      "Tabloda K’de 2 taş ve 5 yaprak parçası; L’de 5 taş ve 2 yaprak parçası var"
    ],
    "5": [
      "g3-soil-leaf-changes.svg",
      "Fidelerdeki toplam yaprak sayısı. Grup, 1. gün, 4. gün, 7. gün. A, 3, 4, 8. B, 3, 5, 7.",
      "Yalnız B",
      "A’da önce 4 − 3 = 1, sonra 8 − 4 = 4 yaprak artışı var"
    ],
    "8": [
      "g3-soil-two-repeats.svg",
      "İki tekrar: taşınan toprak. Tekrar, Örtülü, Örtüsüz. İlk, 1 kaşık, 3 kaşık. İkinci, 2 kaşık, 3 kaşık.",
      "Bu sonuç, her eğimde aynı miktarda toprağın taşınacağını kanıtlar.",
      "Örtülü tepside 1 ve 2, örtüsüzde iki kez 3 kaşık ölçülmüş"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-soil-soil-cover-control-zor-test-2.svg",
      "Yağmur modeli için iki tepsi. Tepsi, Örtü, Su. K, Var, 40 mL. L, Yok, 60 mL.",
      "İki tepsiye eşit miktarda su verilmeli.",
      "Tabloda tepsilerin eğimi ve toprağı aynı, örtü ve su miktarı farklı"
    ],
    "2": [
      "g3-soil-repeat-consistency-zor-test-2.svg",
      "Kapta biriken toprak (kaşık). Kayıt, İlk (K / L), İkinci (K / L). A, 1 / 3, 4 / 2. B, 2 / 2, 1 / 4. C, 1 / 3, 2 / 4.",
      "C kaydı",
      "A kaydında az olan K’den L’ye dönüyor; B’de ilk ölçüm eşit"
    ],
    "4": [
      "g3-soil-equal-final-leaves-zor-test-2.svg",
      "Hafta başı ve sonu: yapraklar. Fide, Başta, Sonda. X, 4, 9. Y, 6, 9.",
      "X’in artışı Y’den 2 yaprak fazladır.",
      "X’te 9 − 4 = 5, Y’de 9 − 6 = 3 yaprak artmış"
    ],
    "6": [
      "g3-soil-air-gaps-zor-test-2.svg",
      "Su eklenmeden önce ve sonra. Kuru toprakta tanecikler arasında boşluklar görülüyor. Öğretmen su ekleyince toprak içinden su yüzeyine doğru kabarcıklar çıkıyor.",
      "Toprak parçalarının arasındaki boşluklarda hava bulunabileceğini",
      "Su tanecikler arasındaki boşluklara girerken boşluklardaki hava kabarcık olarak çıkabilir"
    ],
    "7": [
      "g3-soil-rain-intervals-zor-test-2.svg",
      "Aynı yerde üç yağmur sonrası. Yağmur, Su kalma süresi. A, 2 saat. B, 5 saat. C, 2 saat.",
      "Suyun kaybolma süresi her yağmurdan sonra aynıdır.",
      "Kayıtlarda süreler 2, 5 ve 2 saat"
    ],
    "8": [
      "g3-soil-two-components-zor-test-2.svg",
      "Üç örnekteki parçalar. Örnek, Taş, Yaprak. A, 5, 0. B, 0, 4. C, 2, 2.",
      "C",
      "A’da taş var ama yaprak kalıntısı yok"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-topragi-taniyorum-tarimi-kesfediyorum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} soil and plant growth evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-soil-stones-both.svg','g3-soil-runoff.svg','g3-soil-leaf-changes.svg','g3-soil-air-gaps-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=topragi-taniyorum-tarimi-kesfediyorum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
