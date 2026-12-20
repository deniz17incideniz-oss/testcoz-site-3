import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-duty-weekly-book-duty.svg",
      "Görev çizelgesi. 1: Pazartesi: Ada Kitapları rafa koy. 2: Salı: Ali Masadaki kâğıtları topla.",
      "Ada’da.",
      "Görev çizelgesinin Pazartesi satırında Ada ve Kitapları rafa koy yazıyor"
    ],
    "1": [
      "g1-duty-book-or-game-cover.svg",
      "İki kısa kitabın kapağı. A · Oyun Saati: top. B · Kitaplıkta: kitap sırası ve ödünç fişi.",
      "B; çünkü kitaplar ve ödünç fişi çizilmiş.",
      "B kapağında kitap sırası ve ödünç fişi görülüyor"
    ],
    "3": [
      "g1-duty-paper-bin-directions.svg",
      "Atık kutusu kartı. A: Kullanılmış kâğıt B: Diğer atıklar.",
      "A kutusuna.",
      "Kartta A kutusunun kâğıtlar, B’nin diğer atıklar için olduğu yazıyor"
    ],
    "4": [
      "g1-duty-book-return-note.svg",
      "Kısa bir not. Sevgili Ada, Bugün kitabı geri getir. Teşekkür ederim..",
      "Ada’ya, kitabı geri getirmesini.",
      "Notun ilk satırı Ada’ya sesleniyor"
    ],
    "6": [
      "g1-duty-clear-or-blocked-passage.svg",
      "Okuma köşesi geçişi. A: kesikli yolun ortasında kutu var. B: kesikli yol açık, kutu yolun yanında.",
      "B, çünkü geçişteki yol açık.",
      "A’da kutu geçişin üstünde"
    ],
    "7": [
      "g1-duty-queue-two-steps.svg",
      "Giriş yönergesi. 1: Çizginin arkasında bekle. 2: İşaret verilince içeri gir.",
      "Çizginin arkasında beklemeli.",
      "Birinci adım çizginin arkasında beklemeyi söylüyor"
    ],
    "9": [
      "g1-duty-question-writing-cards.svg",
      "Dört yazı kartı. A: kitabı rafa koydun mu?  B: Kitabı rafa koydunmu?  C: Kitabı rafa koydun mu.  D: Kitabı rafa koydun mu? ",
      "D kartında.",
      "D kartında Kitabı büyük harfle başlıyor, mu ayrı ve sonda soru işareti var"
    ]
  },
  "orta": {
    "0": [
      "g1-duty-quiet-or-yard.svg",
      "Okulda iki not. A: Okuma köşesi Alçak sesle konuş. B: Bahçedeki oyun Bittiğinde topları topla.",
      "A; çünkü okuma köşesinden ve yavaş sesle konuşmaktan söz ediyor.",
      "A notu okuma köşesinde ne yapılacağını söylüyor"
    ],
    "1": [
      "g1-duty-two-listening-stories.svg",
      "İki sınıf anısı. A: Arda arkadaşını sonuna kadar dinledi. B: Ece, anlatan bitince söz aldı.",
      "Arkadaşlarımız sözlerini bitirene kadar dinleyelim.",
      "A’da Arda arkadaşını sonuna kadar dinliyor"
    ],
    "3": [
      "g1-duty-books-floor-or-shelf.svg",
      "Kitap köşesinin iki hâli. Önce: raflar boş, kitaplar yerde. Sonra: aynı kitaplar rafta, yerde kitap yok.",
      "Kitaplar yerden rafa kaldırılmış.",
      "Önce kitaplar yerde, sonra rafta çizilmiş"
    ],
    "5": [
      "g1-duty-hallway-sign.svg",
      "Koridor tabelası. Koridorda koşmadan ilerle..",
      "Koridorda yürümek.",
      "Koşmadan ilerlemek, bu durumda koridorda yürümek demektir"
    ],
    "6": [
      "g1-duty-three-daily-duty-cards.svg",
      "Üç görev kartı. A: Saksıya etiket tak. B: Çiçeğe su ver. C: Kitapları rafa diz.",
      "B, çünkü çiçeğe su verilir.",
      "Yalnız B’de sulama görevi var"
    ],
    "7": [
      "g1-duty-reading-day-notice.svg",
      "Okuma Günü duyurusu. Gün: Perşembe. Yer: Sınıf.",
      "Kimin hangi kitabı getireceği.",
      "Kartın başlığı, günü ve yeri var"
    ],
    "9": [
      "g1-duty-return-then-collect.svg",
      "Sınıfın üç köşesi. A: Topları bu rafa bırak. B: Kendi kitabını bu raftan al. C: Bitmiş resimleri bu panoya as.",
      "A, sonra B.",
      "A köşesinde topların bırakıldığı raf var"
    ]
  },
  "zor": {
    "0": [
      "g1-duty-tuesday-duties.svg",
      "Salı görevleri. 1: Beril Çiçeği sula. 2: Efe Topları sepete bırak.",
      "Çiçeği sulamalı.",
      "Salı satırında Beril sulama, Efe topları toplama görevi almış"
    ],
    "1": [
      "g1-duty-two-help-notes.svg",
      "Öğretmene iki not. A: Koridorda su var. Yardım eder misiniz? B: Koridorda su var. Zemin ıslak.",
      "A notu.",
      "İki not da koridordaki suyu bildiriyor"
    ],
    "3": [
      "g1-duty-marked-books.svg",
      "Raf ve yerdeki kitaplar. Rafta A kitabı mavi etiketli. Yerde B kitabı mavi, C kitabı sarı etiketli.",
      "B; çünkü mavi etiketli ve yerde.",
      "B kitabı yerde ve mavi etiketli"
    ],
    "4": [
      "g1-duty-two-return-signs.svg",
      "Eşyaları yerine koy. A: Spor rafı Topları buraya bırak. B: Sanat kutusu Fırçaları buraya bırak.",
      "Bora A’ya, Ada B’ye.",
      "Bora topu, Ada fırçayı taşıyor"
    ],
    "6": [
      "g1-duty-shared-use-reminders.svg",
      "İki hatırlatma. A: Kitabı rafa koy ki bir başkası da okusun. B: Boyaları kutuya koy ki bir başkası da kullansın.",
      "Eşyalar herkesçe kullanılabilsin diye doğru yere geri konmalı.",
      "A’da kitap, B’de boyalar başkası da kullanabilsin diye yerine konuyor"
    ],
    "8": [
      "g1-duty-light-and-sound.svg",
      "Üç okuma köşesi. A: Aydınlık Sessiz B: Az ışık geliyor Sessiz C: Aydınlık Gürültülü",
      "A; çünkü hem aydınlık hem sessiz.",
      "A iki koşulu da karşılıyor"
    ],
    "9": [
      "g1-duty-clearer-note.svg",
      "İki not. A: Onu oraya koyar mısın?  B: Boya kutusunu pencere önüne koyar mısın?",
      "B; çünkü hem eşyanın adını hem yerini veriyor.",
      "B notunda boya kutusu ve pencere önü açıkça belirtiliyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-duty-tray-order-zor-test-2.svg",
      "Yemekten sonra. 1: Tabağını tepsiye koy.  2: Bardağını da aynı tepsiye koy.",
      "Kendi bardağını tepsiye koymalı.",
      "İlk kartta tabağı tepsiye koyması, ikinci kartta bardağını aynı tepsiye koyması isteniyor."
    ],
    "1": [
      "g1-duty-wet-floor-choices-zor-test-2.svg",
      "Koridorda iki an. A: Arda suyu gördü. Haber vermeden koştu. B: Beren suyu gördü. Öğretmenini çağırdı.",
      "B kartı.",
      "B’de çocuk suyu görünce öğretmeni çağırıyor"
    ],
    "3": [
      "g1-duty-task-card-missing-time-zor-test-2.svg",
      "Görev kartı. Görev: Kalemleri dağıt. Görevli: Mine.",
      "Kaç dakikada biteceği.",
      "Kartta görevin adı ve yapan kişi yazıyor"
    ],
    "4": [
      "g1-duty-painting-event-note-zor-test-2.svg",
      "Resim Saati duyurusu. Gün: Perşembe. Yer: Salon.",
      "“Perşembe günkü resim saati salonda.”",
      "Duyuru resim saatinin Perşembe günü salonda olacağını söylüyor"
    ],
    "6": [
      "g1-duty-which-box-moves-zor-test-2.svg",
      "Üç taşıma kutusu. A: Kalem: Burada kalacak.  B: Silgi: 1-B’ye götür.  C: Kalem: 1-B’ye götür. ",
      "C.",
      "C’de kalem var ve 1-B’ye götürülecek"
    ],
    "7": [
      "g1-duty-play-area-access-zor-test-2.svg",
      "Oyun alanının girişi. A: kapı yolunda kutu, iki yanında iki çocuk. B: giriş yolunda kutu yok, iki çocuk girişte.",
      "B; çünkü girişin ortasında kutu yok.",
      "B’de giriş yolunun ortasında eşya yok; iki çocuk açık giriş yolunda"
    ],
    "9": [
      "g1-duty-common-paint-care-zor-test-2.svg",
      "Ortak boya kutusu. Boya kutusunu kapat. Kutuyu rafa koy..",
      "Ortak boya kutusunu kapatıp rafa koyan.",
      "Öneriler kutuyu kapatmak ve rafa koymak"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-sorumluluklarimizin-farkindayiz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-duty-clear-or-blocked-passage.svg','g1-duty-books-floor-or-shelf.svg','g1-duty-marked-books.svg','g1-duty-play-area-access-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=sorumluluklarimizin-farkindayiz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
