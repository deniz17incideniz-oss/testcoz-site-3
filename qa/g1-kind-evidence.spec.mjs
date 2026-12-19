import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-kind-pencil-story.svg",
      "Sınıfta bir olay. 1: Ece’nin kalemi düştü. Kalem sıranın altında kaldı. 2: Ata kalemi aldı. Kalemi Ece’ye verdi.",
      "Ece’ye.",
      "İkinci kartta Ata’nın kalemi Ece’ye verdiği yazıyor"
    ],
    "1": [
      "g1-kind-letter-a.svg",
      "Harf kartları. Soldan sağa kartlar: A: N, B: E, C: a, D: t.",
      "C kartı.",
      "C kartında küçük a vardır"
    ],
    "3": [
      "g1-kind-ask-for-pencil.svg",
      "Ata ve Ela. Ata: Kalemini alabilir miyim? Ela: Olur, buyur..",
      "Kalemi almak.",
      "Ata “Kalemini alabilir miyim?” diye soruyor"
    ],
    "4": [
      "g1-kind-library-clues.svg",
      "İki resim kartı. İki örnek yan yana: A: Kalem. B: Kitaplar.",
      "B kartındaki kitaplar.",
      "Öykünün adında kitaplar deniyor"
    ],
    "6": [
      "g1-kind-syllable-tiles.svg",
      "Yan yana iki hece. Soldan sağa kartlar: 1: na, 2: ne.",
      "nane",
      "Birinci kart na, ikinci kart ne"
    ],
    "7": [
      "g1-kind-thank-you-note.svg",
      "Bir yardım. 1: Ela iki kitap taşıyordu. Biri yere düştü. 2: Ece kitabı yerden aldı. Ela teşekkür etti.",
      "Ece’ye teşekkür ediyor.",
      "İkinci kart “Ela teşekkür etti” diyor"
    ],
    "9": [
      "g1-kind-word-start.svg",
      "Sözcük kartları. Soldan sağa kartlar: A: nane, B: tane, C: ata, D: anne.",
      "B kartı.",
      "B’de tane yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-kind-borrow-book.svg",
      "Kitabı geri verme. 1: Ece kitabı ödünç aldı. Kitabı evde okudu. 2: Ertesi gün geri getirdi. Kitabı Ela’ya verdi.",
      "Evde okudu.",
      "İlk kartta Ece kitabı ödünç aldı ve evde okudu"
    ],
    "1": [
      "g1-kind-for-whom.svg",
      "İki kısa not. Kime?, Ne yazıyor?. Ata’ya, Kalemin bende.. Ela’ya, Kitabın masada..",
      "Ela’ya: Kitabın masada.",
      "Ela’ya yazılan notta Kitabın masada yazıyor"
    ],
    "3": [
      "g1-kind-starts-and-ends.svg",
      "Dört sözcük kartı. Soldan sağa kartlar: A: anne, B: et, C: nane, D: tane.",
      "nane",
      "Nane n ile başlar, e ile biter"
    ],
    "4": [
      "g1-kind-line-up-note.svg",
      "Sınıf kapısında. Ela: Önce Ata geldi. Ata: Sonra Ece geldi..",
      "Ata",
      "Ela “Önce Ata geldi” diyor"
    ],
    "5": [
      "g1-kind-lonely-drawing.svg",
      "Teneffüste iki çocuk. 1: Ece tek başına oturdu. Resim defterini açtı. 2: Ela yanına geldi. Birlikte resim yaptılar.",
      "Birlikte Resim.",
      "İlk kartta Ece defterini açıyor"
    ],
    "7": [
      "g1-kind-two-signs.svg",
      "Kitaplıkta iki tabela. A: Kitabı aldığın rafa koy. B: Çıkarken kapıyı kapat..",
      "A tabelası.",
      "A tabelası kitabı aldığın rafa koymanı söylüyor"
    ],
    "9": [
      "g1-kind-small-poem.svg",
      "İki dize. 1: Bir kalem verdim sana, Gülümseyip baktın bana. 2: Birlikte çizdik çiçeği, Renkler sardı her yeri.",
      "Bir çiçeği.",
      "“Birlikte çizdik çiçeği” dizesi çizdikleri şeyi söylüyor"
    ]
  },
  "zor": {
    "0": [
      "g1-kind-ribbon-repair.svg",
      "Gösteriden önce. 1: Ela’nın kurdelesi çözüldü. Ela düğüm atamadı. 2: Ata düğümü bağladı. Ela sahneye çıktı.",
      "Kurdelesi çözüldü.",
      "İlk kartta Ela’nın kurdelesi çözülüyor ve Ela düğüm atamıyor"
    ],
    "1": [
      "g1-kind-mixed-name-tiles.svg",
      "Adı kuran heceler. Soldan sağa kartlar: 1: ta, 2: A, 3: ne.",
      "2, sonra 1.",
      "İkinci kart A, birinci kart ta"
    ],
    "3": [
      "g1-kind-who-heard-what.svg",
      "Sınıfta iki söz. Ece: “Boyam bitti.” Ela: “Benim boyamı kullan.”.",
      "Ela boyasını paylaşmaya hazır.",
      "Ela, Ece boyasının bittiğini söyleyince kendi boyasını kullanmasını teklif ediyor"
    ],
    "4": [
      "g1-kind-book-and-bag.svg",
      "Askının yanında. İki örnek yan yana: A: Çanta. B: Kitaplar.",
      "A kartındaki çantadan.",
      "Omza takmak sözdeki ipucudur"
    ],
    "5": [
      "g1-kind-lost-and-found.svg",
      "Bulunan eşyalar. Yer, Eşya. Raf, Kitap. Pencere önü, Silgi. Kapı yanı, Top.",
      "Pencere önüne.",
      "Yazıyı silmek için silgi kullanırız"
    ],
    "7": [
      "g1-kind-same-first-sound.svg",
      "Dört sözcük. Soldan sağa kartlar: A: et, B: ata, C: anne, D: nane.",
      "B ve C.",
      "B’de ata, C’de anne yazıyor"
    ],
    "9": [
      "g1-kind-book-return-order.svg",
      "Karışık resim kartları. A: Ata kitabı geri verdi. Ela kitabı rafa koydu. B: Ela kitabı uzattı. Ata kitabı ödünç aldı.",
      "B, sonra A.",
      "Önce B’de Ata kitabı ödünç alır"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-kind-quiet-space-zor-test-2.svg",
      "Sessiz okuma köşesi. Kitabını burada oku. Bir şey soracaksan yavaş konuş..",
      "Yavaş sesle sormak.",
      "Yazının ikinci satırı, soru sorarken yavaş konuşmayı istiyor"
    ],
    "1": [
      "g1-kind-paired-object-sounds-zor-test-2.svg",
      "İki çizim kartı. İki örnek yan yana: A: Top. B: Fincan.",
      "İkisinde de yok.",
      "Top sözcüğünde t var ama n yok"
    ],
    "2": [
      "g1-kind-combine-three-tiles-zor-test-2.svg",
      "Hece taşları. Soldan sağa kartlar: 1: na, 2: an, 3: ne.",
      "2, sonra 3.",
      "İkinci taş an, üçüncü taş ne"
    ],
    "4": [
      "g1-kind-thankful-inference-zor-test-2.svg",
      "Sergi hazırlığı. 1: Ela’nın resmi yırtıldı. Ela yeni kâğıt aradı. 2: Ata bir kâğıt uzattı. Ela gülümsedi.",
      "Ata ona yeni kâğıt uzattı.",
      "İlk kartta Ela’nın yeni kâğıt aradığını görüyoruz"
    ],
    "5": [
      "g1-kind-invitation-and-note-zor-test-2.svg",
      "İki kısa yazı. A: Seni çizim masasına bekliyoruz. B: Silgin masanın altında..",
      "B, çünkü silginin nerede olduğunu söylüyor.",
      "B yazısında eşya silgi, bulunduğu yer masanın altı"
    ],
    "7": [
      "g1-kind-two-child-claims-zor-test-2.svg",
      "İki çocuğun sözü. Kim?, Sözü. Ela, Önce ben okudum.. Ata, Ela’dan sonra okudum..",
      "Önce Ela, sonra Ata.",
      "Ela önce kendisinin okuduğunu söylüyor"
    ],
    "9": [
      "1-sinif-turkce-guzel-davranislarimiz-zor-test-2-soru-10.svg",
      "Karlı bir gün. 1: Ece’nin eli üşüdü. Eldiveni evde kaldı. 2: Ata yedek eldivenini verdi. Beraber karda oynadılar.",
      "Ece’nin eli üşümesin diye.",
      "İlk kartta Ece’nin eli üşüyor ve eldiveni evde kalmış"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-guzel-davranislarimiz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} first reading, story order and conversation diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g1-kind-pencil-story.svg','g1-kind-two-signs.svg','g1-kind-book-return-order.svg','1-sinif-turkce-guzel-davranislarimiz-zor-test-2-soru-10.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=guzel-davranislarimiz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
