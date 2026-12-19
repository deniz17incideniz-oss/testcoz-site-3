import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-world-letter-r.svg",
      "Harf kartları. Kartlar soldan sağa: A: m, B: r, C: R, D: ı.",
      "C kartında.",
      "Küçük r’nin büyük biçimi R’dir"
    ],
    "1": [
      "g1-world-leaf-and-stone.svg",
      "Bahçede iki buluntu. İki örnek yan yana: A: Damarlı yaprak. B: Taş.",
      "A kartındaki yaprağı.",
      "A kartında üzerinde ince damar çizgileri bulunan yaprak var"
    ],
    "3": [
      "g1-world-puddle-steps.svg",
      "Yağmurdan sonra. 1: Yağmur yağdı. Yolda su birikti. 2: Ela su birikintisini gördü. Yanındaki kuru yoldan yürüdü.",
      "Yolda su birikmesinden.",
      "İlk kartta yolda su birikiyor"
    ],
    "4": [
      "g1-world-masa-tiles.svg",
      "Heceleri yan yana getir. Kartlar soldan sağa: 1: ma, 2: sa.",
      "masa",
      "Sol kartta ma, sağ kartta sa yazıyor"
    ],
    "6": [
      "g1-world-water-note.svg",
      "Lavabodaki not. Ellerini yıka. İşin bitince musluğu kapat..",
      "İş bitince musluğu kapatmamızı.",
      "İkinci satır “İşin bitince musluğu kapat” diyor"
    ],
    "7": [
      "g1-world-sun-and-drop.svg",
      "İki hava işareti. İki örnek yan yana: A: Güneş. B: Yağmur damlası.",
      "B ile.",
      "B kartında yağmur damlası çizilmiş"
    ],
    "9": [
      "g1-world-first-sound-m.svg",
      "Dört sözcük kartı. Kartlar soldan sağa: A: dere, B: armut, C: masa, D: lale.",
      "C kartındaki masa.",
      "Masa sözcüğünün başında m duyulur"
    ]
  },
  "orta": {
    "0": [
      "g1-world-sound-with-dot.svg",
      "i ve ı harfleri. Kartlar soldan sağa: A: İ → i, B: I → ı, C: M → m, D: R → r.",
      "B kartında.",
      "B kartındaki I ve ı noktasızdır"
    ],
    "1": [
      "g1-world-pond-notebook.svg",
      "Parkta bir gözlem. 1: Ela gölete baktı. İki ördek gördü. 2: Ali defterini açtı. Gördüklerini not etti.",
      "Gölette iki ördek gördük.",
      "Ela gölette iki ördek görüyor"
    ],
    "3": [
      "g1-world-signs-and-purpose.svg",
      "Parkta iki tabela. A: Çimlere basmayın. B: Suyu boşa akıtmayın..",
      "A tabelasının.",
      "A tabelası çimlere basmamayı söylüyor"
    ],
    "4": [
      "g1-world-m-r-switch.svg",
      "Harfler sırada. Kartlar soldan sağa: 1: k, 2: u, 3: m.",
      "kur",
      "Önce k-u-m yazıyor"
    ],
    "6": [
      "g1-world-leaf-poem.svg",
      "Rüzgâr şiiri. 1: Sarı yaprak düştü yere, Takıldı kaldırımın kenarına. 2: Rüzgâr esti yol boyunca, Yaprak kaydı usulca.",
      "Rüzgârın esmesinden sonra.",
      "İkinci kartta önce rüzgâr esiyor, ardından yaprak yerde kayıyor"
    ],
    "7": [
      "g1-world-lights-out.svg",
      "Günün sonunda. 1: Sınıfta kimse kalmadı. Ama ışık hâlâ yanıyordu. 2: Son çıkan çocuk geri döndü. Düğmeye basıp ışığı kapattı.",
      "Boş sınıfın ışığını kapatmak için.",
      "Sınıfta kimse yokken ışık yanıyordu"
    ],
    "9": [
      "g1-world-z-sounds.svg",
      "Kısa sözcükler. Kartlar soldan sağa: A: yaz, B: süt, C: diz, D: söz.",
      "C kartındaki diz.",
      "Diz sözcüğünün ilk harfi d, son harfi z"
    ]
  },
  "zor": {
    "0": [
      "g1-world-cloud-clues.svg",
      "Gökyüzü gözlemi. İki örnek yan yana: A: Yalnız bulut. B: Bulut ve damlalar.",
      "Yalnız A’yı.",
      "Her iki kartta da bulut var"
    ],
    "1": [
      "g1-world-inside-the-word.svg",
      "Dört sözcük. Kartlar soldan sağa: A: arı, B: renk, C: süt, D: sarı.",
      "A ve D.",
      "Arı ve sarı sözcüklerinin içinde r var, en sonda da noktasız ı var"
    ],
    "3": [
      "g1-world-labels-by-the-gate.svg",
      "Kapının yanındaki iki not. A: Bu fidanı sınıfımız dikti. B: Bahçe kapısı saat 5’te kapanır..",
      "A notunu, çünkü fidanı dikenleri söylüyor.",
      "A notunda fidanı sınıfımız dikti yazıyor"
    ],
    "4": [
      "g1-world-water-can-order.svg",
      "Sulama kartları. A: Ela kabı musluktan doldurdu. Kabı bahçeye taşıdı. B: Kabı boşalınca rafa koydu. Sonra sınıfa döndü. C: Suyu iki saksıya paylaştırdı. Kapta su kalmadı.",
      "A, C, B.",
      "Kabı A’da doldurur"
    ],
    "5": [
      "g1-world-label-and-material.svg",
      "Geri dönüşüm masası. İki örnek yan yana: A: Kâğıt sayfa. B: Plastik şişe.",
      "B kartındaki şişe.",
      "B kartındaki şişenin plastik olduğu yazıyor"
    ],
    "7": [
      "g1-world-assemble-yuz.svg",
      "Harf taşlarını seç. Kartlar soldan sağa: A: d, B: y, C: ü, D: z.",
      "B, C, D.",
      "B’nin üzerinde y, C’nin üzerinde ü, D’nin üzerinde z var"
    ],
    "9": [
      "g1-world-petal-note.svg",
      "Bahçeden iki not. 1: Pazartesi: Dalda tomurcuk var. Çiçek henüz açılmadı. 2: Cuma: Dalda açık çiçek var. Çiçeğin rengi görülüyor.",
      "Pazartesi açılmamış çiçek cuma günü açıkmış.",
      "Pazartesi tomurcuk var, çiçek açık değil"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-world-park-closed-zor-test-2.svg",
      "Park girişindeki iki yazı. A: Bugün bakım var, giriş kapalı. B: Bakım yarın bitecek..",
      "Bugün giremez; giriş kapalı.",
      "A yazısı bugün bakım olduğunu ve kapının kapalı olduğunu söylüyor"
    ],
    "1": [
      "g1-world-sound-middle-zor-test-2.svg",
      "Sözcük dizisi. Kartlar soldan sağa: A: söz, B: süt, C: düz.",
      "B ve C.",
      "Süt ve düz sözcüklerinin ortasında ü var"
    ],
    "2": [
      "g1-world-paper-plan-zor-test-2.svg",
      "Defterin iki günü. 1: Pazartesi: Ön yüze çizdim. Arka yüzü boş kaldı. 2: Salı: Kâğıdı çevirdim. Boş yüze bir not yazdım.",
      "Aynı kâğıdın boş yüzü kullanıldı.",
      "Pazartesi ön yüze çizilmiş, arka yüz boş bırakılmış"
    ],
    "4": [
      "g1-world-garden-listen-zor-test-2.svg",
      "Bir doğa şiiri. 1: Durdum sessizce çitin yanında, Bir hışırtı duydum dallarda. 2: Yaprak yaprağa değdi, Rüzgâr geçip gitti.",
      "“Yaprak yaprağa değdi.”",
      "Hışırtıyı duymak tek başına sesin nereden geldiğini söylemez"
    ],
    "5": [
      "g1-world-letter-difference-zor-test-2.svg",
      "Son harfi bul. Kartlar soldan sağa: 1: a, 2: r, 3: ı.",
      "ara",
      "Kartlarda a, r, ı var"
    ],
    "7": [
      "g1-world-track-evidence-zor-test-2.svg",
      "Yol günlüğü. 1: Çamurda küçük izler vardı. Yol kenarında da su vardı. 2: İzleri defterime çizdim. Hayvan görmedim.",
      "İzleri hangi hayvanın bıraktığını.",
      "Notta izler ve su görülmüş ama gözlemci hayvan görmemiş"
    ],
    "9": [
      "g1-world-garden-two-rules-zor-test-2.svg",
      "Bahçe panosunda iki kural. A: Yürüyüş yolunda kal. B: Gördüğün canlıları uzaktan izle..",
      "Yürüyüş yolunda durup salyangozu uzaktan izlemeli.",
      "A kuralı yolda kalmayı, B kuralı canlıyı uzaktan izlemeyi söylüyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-cevremizdeki-yasam-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} nature clues, letter cards and short reading diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g1-world-leaf-and-stone.svg','g1-world-leaf-poem.svg','g1-world-water-can-order.svg','g1-world-track-evidence-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=cevremizdeki-yasam&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
