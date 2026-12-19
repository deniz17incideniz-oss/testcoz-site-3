import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-explorer-field-notebook.svg",
      "Bahçeye çıkmadan. Gözlem defterini al. Kapıda sıranı bekle..",
      "Gözlem defteri.",
      "Kartta dışarı çıkmadan önce gözlem defterini alma yönergesi var"
    ],
    "1": [
      "g1-explorer-pick-a-title.svg",
      "İki yazının başlığı. A · Tohum: saksıda bitki. B · Sesler: davul.",
      "B, çünkü hem başlıkta ses var hem de davul çizilmiş.",
      "B’nin başlığı sesle ilgili ve resminde bir davul var"
    ],
    "3": [
      "g1-explorer-where-the-dot-goes.svg",
      "Yönerge kartı. Küçük kareyi bul. Altına bir nokta çiz. Solda küçük, sağda büyük bir kare var.",
      "Küçük karenin altına bir nokta.",
      "Kartta noktanın küçük karenin altına konması isteniyor"
    ],
    "4": [
      "g1-explorer-where-we-looked.svg",
      "Elif’in gözlem notu. Kaydırak: Salyangoz Bank: Yaprak.",
      "Bir salyangoz.",
      "Notta Kaydırak: Salyangoz yazıyor"
    ],
    "6": [
      "g1-explorer-loupe-and-leaf.svg",
      "Gözlem çizimi. Bahçeden bir ayrıntı: büyüteç yaprağın üstünde.",
      "Çizimde bir büyüteç yaprağın üstünde.",
      "Resimde büyüteç yaprağın üzerindeki bir bölümü çerçeveliyor"
    ],
    "7": [
      "g1-explorer-look-then-note.svg",
      "Bahçe gezisi. 1: Bahçeye çık. Çevrene bak. 2: Sınıfa dön. Gördüklerini not et.",
      "Görülenleri not etmek.",
      "İlk kartta çocuklar dışarı çıkıp bakıyor"
    ],
    "9": [
      "g1-explorer-sentence-spacing.svg",
      "Üç yazı kartı. A: Deftereyazdım.  B: Deftere yazdım.  C: Deftere ",
      "B.",
      "B’de Deftere ve yazdım ayrı yazılmış ve sonda nokta var"
    ]
  },
  "orta": {
    "0": [
      "g1-explorer-which-short-text.svg",
      "İki kısa yazı. A: Kuş banka kondu. Sonra çimenlere uçtu. B: Bilye boruya girdi. Öbür uçtan çıktı.",
      "B, çünkü bilyenin yolu anlatılıyor.",
      "B’de bilye ve boru birlikte yer alıyor"
    ],
    "1": [
      "g1-explorer-draw-two-signs.svg",
      "Çizim sırası. Önce yıldızı çiz. Sonra üçgeni çiz. İşaret örnekleri: yıldız ve üçgen.",
      "Önce yıldız, sonra üçgen.",
      "Kartın ilk satırı yıldızı, ikinci satırı üçgeni söylüyor"
    ],
    "3": [
      "g1-explorer-block-tower.svg",
      "Kulenin iki hâli. Önce: iki blok üst üste. Sonra: iki blok yerinde, en üste üçüncü blok eklenmiş.",
      "Son resimde kulenin üstüne bir parça eklenmiş.",
      "İki resimde de alttaki parçalar duruyor"
    ],
    "5": [
      "g1-explorer-shadow-log.svg",
      "Sena’nın gölge notu. 1: İlk gözlem Gölge uzun. 2: İkinci gözlem Gölge kısa.",
      "İkinci gözlemde gölge daha kısa görünmüş.",
      "İlk gözlemde uzun, ikinci gözlemde kısa yazıyor"
    ],
    "6": [
      "g1-explorer-notebook-lines.svg",
      "İki cümle. Baktım, çizdim, yazdım. Minik izleri unutmamak için defterimi açtım..",
      "Gözlem Defterim.",
      "Cümlelerde izlere bakıp onları çizme ve yazma anlatılıyor"
    ],
    "7": [
      "g1-explorer-sort-by-dot.svg",
      "Dört biçim kartı. A: noktasız üçgen. B: noktalı üçgen. C: noktasız yuvarlak. D: noktalı yuvarlak.",
      "B ve D.",
      "B üçgen, D yuvarlak olsa da ikisinin içinde birer nokta var"
    ],
    "9": [
      "g1-explorer-wet-paper-notes.svg",
      "İki kâğıt, iki not. A: Peçete suya değdi. Çabuk ıslandı. B: Kaplı kâğıt suya değdi. Üstünde su damlaları kaldı.",
      "Farklı kâğıtların suya değince ne yaptığı.",
      "Her iki notta da bir kâğıt suya değdirilmiş ve görülen değişim yazılmış"
    ]
  },
  "zor": {
    "0": [
      "g1-explorer-mixed-footprint-actions.svg",
      "Karışık gözlem kartları. A: Gördüğü izi çizdi. Çizimi defterde kaldı. B: Yerde bir iz gördü. Yakından baktı. C: Çizimini kitaptaki resimlerle karşılaştırdı.",
      "B, A, C.",
      "B’de önce ize bakıyor"
    ],
    "1": [
      "g1-explorer-color-observation.svg",
      "Deney notu. A: Beyaz kâğıt maviye döndü. B: Beyaz kâğıdın rengi değişmedi.",
      "Hayır, nedeni notta belirtilmemiş.",
      "A’nın renginde değişiklik görüldüğü yazıyor"
    ],
    "3": [
      "g1-explorer-binocular-reading.svg",
      "Dürbün hakkında iki kart. A: Mavi dürbün üst rafta durur. B: Dürbün uzak kuşları daha yakından gösterir.",
      "B, çünkü uzak kuşları daha yakından gösterdiğini söylüyor.",
      "A kartında aracın yeri ve rengi var"
    ],
    "4": [
      "g1-explorer-square-inside.svg",
      "Defterdeki çizim. Büyük bir dairenin içinde küçük bir kare var.",
      "Bir dairenin içinde küçük bir kare var.",
      "Dairenin sınırının içinde bir kare çizilmiş"
    ],
    "6": [
      "g1-explorer-two-tool-records.svg",
      "İki araç kartı. A: Büyüteç görüntüyü büyütür. Pil istemez. B: Işıklı büyüteç büyütür. Pille çalışır.",
      "A kartındaki büyüteç.",
      "A kartında büyütecin görüntüyü büyüttüğü ve pil istemediği yazıyor"
    ],
    "8": [
      "g1-explorer-balloon-or-shadow.svg",
      "İki kısa yazı. A: Balon sandalyedeydi. Sonra tavana yükseldi. B: Gölge önce yuvarlaktı. Sonra uzun göründü.",
      "B; gölgenin önceki ve sonraki hâli anlatılıyor.",
      "B’de gölgenin biçimindeki iki farklı görünüş var"
    ],
    "9": [
      "g1-explorer-water-mark-question.svg",
      "Not defterinden. Bu su izi nasıl oluştu Sonuna işaret koy..",
      "Soru işareti (?)",
      "“Bu su izi nasıl oluştu” cümlesi bir soru soruyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-explorer-sound-box-zor-test-2.svg",
      "Kutudan Gelen Ses. Kapağı kapalı bir kutu çizimi.",
      "Yazıda biri kutudan gelen sesi araştırabilir.",
      "Başlık sesin kutudan geldiğini söylüyor; resim de bir kutu gösteriyor"
    ],
    "1": [
      "g1-explorer-object-properties-zor-test-2.svg",
      "Dokunma notları. 1: Taş Sert. 2: Sünger Yumuşak. 3: Metal kaşık Sert.",
      "Taş ve kaşık, çünkü ikisi de sert olarak kaydedilmiş.",
      "Tabloda taş ile kaşık sert olarak kaydedilmiş"
    ],
    "3": [
      "g1-explorer-rectangle-instructions-zor-test-2.svg",
      "Çizim yönergesi. Bir dikdörtgen çiz. Altına bir çizgi çiz. İçine bir nokta koy..",
      "Altında çizgi, içinde nokta.",
      "Yönerge dikdörtgenin altına çizgi, içine nokta koymayı istiyor"
    ],
    "4": [
      "g1-explorer-sand-notes-zor-test-2.svg",
      "Kum tepesinin iki notu. 1: Kum kuruydu. Küçük bir tepe vardı. 2: Tepe alçalmıştı. Kum etrafa yayılmıştı.",
      "Kum, birisi bastığı için değişmiş.",
      "Notlar kuru kumu ve tepenin alçaldığını bildiriyor"
    ],
    "6": [
      "g1-explorer-holes-in-leaf-zor-test-2.svg",
      "Yaprak çizimi. Bir yaprağın üzerinde iki delik görünüyor.",
      "Yaprakta iki küçük delik var.",
      "Çizimde iki delik görülüyor"
    ],
    "7": [
      "g1-explorer-sentence-before-edit-zor-test-2.svg",
      "Defterden bir yazı. Kartta aynen şöyle yazıyor: “suyun izine baktım”.",
      "Suyun izine baktım.",
      "Cümle büyük harfle başlar"
    ],
    "9": [
      "g1-explorer-lost-magnifier-note-zor-test-2.svg",
      "Bulunan eşya. Eşya: Büyüteç Yer: Sınıfın pencere önü.",
      "Büyüteci kimin bıraktığı.",
      "Kartta büyüteç ve bulunduğu yer yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-minik-kasifler-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-explorer-where-the-dot-goes.svg','g1-explorer-sort-by-dot.svg','g1-explorer-square-inside.svg','g1-explorer-rectangle-instructions-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=minik-kasifler&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
