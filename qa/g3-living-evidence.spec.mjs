import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "g3-living-groups.svg",
      "Üç canlı kaydı. A: Kabuğuyla ilerleyen salyangoz B: Yeni yaprak veren fasulye fidesi C: Şapkası olan bir mantar",
      "B",
      "B’de yapraklı bir fasulye fidesi var"
    ],
    "3": [
      "g3-living-bean-order.svg",
      "Fasulyenin gözlem günleri. 1. gün yalnız tohum çizilmiş. 2. gün tohumun altından kısa kök çıkmış. 6. gün kök, gövde ve iki yaprak var.",
      "Yalnız 2. gün",
      "1"
    ],
    "4": [
      "g3-living-door-sound.svg",
      "Koridor notları. A: Kapı kapanınca ses geldi. B: Koridordaki yerler mavi. C: Pencereden ışık giriyor.",
      "A",
      "Kapı kapanırken çıkan sesi işitme duyumuzla fark edebiliriz"
    ],
    "6": [
      "g3-living-chick.svg",
      "Tavuğun gelişim kartları. A: Yumurta B: Yetişkin tavuk C: Civciv",
      "C",
      "Önce yumurta, ardından civciv evresi gelir"
    ],
    "8": [
      "g3-living-leaf-log.svg",
      "İki fidenin yaprak sayısı. P fidesi: Pazartesi: 2, cuma: 4 R fidesi: Pazartesi: 2, cuma: 2",
      "Yalnız P",
      "P’de 2 yapraktan 4 yaprağa çıkılmış"
    ],
    "9": [
      "g3-living-labels.svg",
      "Doğa panosunun iki kaydı. Kayıt 1: Yapraklı bir ağaç Kayıt 2: Şapkalı bir mantar",
      "Ağaç: bitki, mantar: mantar",
      "Ağaç bitkiler grubundadır"
    ]
  },
  "orta": {
    "0": [
      "g3-living-small-view.svg",
      "Dört örnek, iki gözlem yolu. A ve B: A: Parkta serçe görüldü. B: Canlı yalnız mikroskopta görüldü. C ve D: C: Çizimde şapkalı mantar var. D: Saksıda fasulye fidesi var.",
      "Yalnız B",
      "B’deki canlı gözle tek başına ayırt edilememiş ve mikroskop görüntüsünde görülmüş"
    ],
    "1": [
      "g3-living-missing-day.svg",
      "Bir fasulye fidesinin kaydı. 3. gün: Kök var, yaprak yok. 4–7. günler: Gözlem yapılmadı. 8. gün: İki yaprak görüldü.",
      "Aradaki günlerde gözlem yapılmadığı için.",
      "3"
    ],
    "3": [
      "g3-living-bird-turn.svg",
      "Bir kuşun iki gözlem anı. İlk an: Zil çalmıyor. Kuş öne bakıyor. İkinci an: Zil soldan çalıyor. Kuş sola dönüyor.",
      "Ses yokken kuş öne bakıyordu; zil çalınca o yöne döndü.",
      "İlk kayıtta kuş öne bakıyor"
    ],
    "5": [
      "g3-living-two-cycles.svg",
      "İki canlının gelişim şeridi. Tavuk: Yumurta → civciv → tavuk Fasulye: Tohum → fide → yetişkin bitki",
      "İkisinde de önce genç, sonra yetişkin evre görülür.",
      "Civciv yetişkin tavuk, fide yetişkin fasulye bitkisi olur"
    ],
    "7": [
      "g3-living-bell-notes.svg",
      "Sınıftan üç duyu kaydı. A: Zilin sarı olduğunu gördüm. B: Zilin sesini duydum. C: Panonun mavi olduğunu gördüm.",
      "A ve B",
      "A’da zili görme, B’de aynı zili işitme var"
    ],
    "9": [
      "g3-living-seed-return.svg",
      "Fasulyenin üç gelişim kartı. A: Çimlenmiş eski tohum B: Büyüyen yapraklı fide C: Yetişkin bitkide oluşan tohum",
      "C",
      "C’de yetişkin bitkinin oluşturduğu yeni tohum var"
    ]
  },
  "zor": {
    "1": [
      "g3-living-damp-paper.svg",
      "İki kutuda çimlenme. Nemli kâğıt: 4. Kuru kâğıt: 0. Her işaret bir çimlenen tohumu gösterir.",
      "Bu denemede nemli kâğıtta daha çok tohum çimlendi.",
      "Nemli kâğıtta 4, kuru kâğıtta 0 tohum çimlenmiş"
    ],
    "2": [
      "g3-living-sound-evidence.svg",
      "Bir ses ve bir kuş. A: Ses duyuldu. Kuş başını çevirdi. B: Kuş sese tepki vermiş olabilir.",
      "Gözlem A, açıklama B.",
      "A’da ses ve görülen hareket kaydedilmiş"
    ],
    "5": [
      "g3-living-unmeasured-root.svg",
      "İki bitkinin gözlem çizelgesi. 2. gün: A ve B: Yaprak yok. 5. gün: A: İki yaprak. B: Yaprak yok. Ölçülmeyen: Kök uzunluğu kaydedilmedi.",
      "A’nın kökü 2. günde B’ninkinden daha uzundu.",
      "İki bitkinin kök uzunluğu ölçülmemiş"
    ],
    "8": [
      "g3-living-root-before-shoot.svg",
      "Fasulye gelişim kayıtları. Tohum A: 2. gün kök, 4. gün sürgün Tohum B: 3. gün kök, 5. gün sürgün",
      "Üçüncü bir tohumda kök ve sürgünün ne zaman görüldüğünü kaydetmek",
      "İlk iki tohumda önce kök, sonra sürgün görülmüş"
    ],
    "9": [
      "g3-living-cycle-close.svg",
      "Tavuğun gelişim düzeni. Başlangıç: Yumurta → civciv Büyüme: Civciv → yetişkin tavuk Eksik ok: Yetişkin tavuk → ?",
      "Yetişkin tavuktan yeni yumurtaya",
      "Yumurta civcive, civciv yetişkine dönüşür"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-living-two-animals-zor-test-2.svg",
      "Üç kayıt kartı. A: Yeni yaprak veren fasulye B: Şapkalı mantar C: Salyangoz ve serçe",
      "Kart C",
      "C’deki salyangoz ile serçe hayvandır"
    ],
    "3": [
      "g3-living-temperature-pairs-zor-test-2.svg",
      "Üç kutunun çimlenme kaydı. Ilık nemli: 4. Serin nemli: 1. Ilık kuru: 0. Her işaret bir çimlenen tohumu gösterir.",
      "Ilık nemli ile serin nemli",
      "Ilık ve serin nemli kutularda nem aynı, sıcaklık farklı"
    ],
    "5": [
      "g3-living-missing-chick-zor-test-2.svg",
      "Tavuğun evre şeridi. Başlangıç: Yumurta Ara evre: ? Daha sonra: Yetişkin tavuk",
      "Civciv",
      "İlk kart yumurta, son kart yetişkin tavuk"
    ],
    "6": [
      "g3-living-common-leaf-zor-test-2.svg",
      "İki ayrı fasulye fidesi. A • İlk → son: 1 yaprak → 2 yaprak B • İlk → son: 2 yaprak → 3 yaprak",
      "Yeni yaprak çıktı.",
      "A’da yaprak sayısı 1’den 2’ye, B’de 2’den 3’e çıkmış"
    ],
    "8": [
      "g3-living-same-object-zor-test-2.svg",
      "Gözlem masasından notlar. A: Oyuncağın kırmızı rengi görüldü. B: Kutunun köşeleri görüldü. C: Oyuncak dönerken sesi duyuldu.",
      "A ve C",
      "A ve C aynı oyuncağı anlatır: rengi görülmüş, hareket sesi işitilmiş"
    ],
    "9": [
      "g3-living-different-days-zor-test-2.svg",
      "Aynı türden iki fide. Fide A: İlk yaprak 6. gün görüldü. Fide B: İlk yaprak 8. gün görüldü.",
      "İzlenen fidelerin yaprağı farklı günlerde görüldü.",
      "A’daki ilk yaprak 6"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-fen-bilimleri-canlilar-dunyasina-yolculuk-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} living things evidence diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-living-groups.svg','g3-living-two-cycles.svg','g3-living-damp-paper.svg','g3-living-temperature-pairs-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=fen-bilimleri&konu=canlilar-dunyasina-yolculuk&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
