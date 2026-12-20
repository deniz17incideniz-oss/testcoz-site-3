import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-heritage-old-games-poster.svg",
      "Eski Oyunlar Saati. Gün: Cuma Yer: Okul bahçesi.",
      "Okul bahçesine.",
      "Duyuruda Eski Oyunlar Saati için yer olarak okul bahçesi yazıyor"
    ],
    "1": [
      "g1-heritage-toy-or-food.svg",
      "İki öykü kapağı. A · Sıcak Çorba: çorba kâsesi. B · Dönen Oyuncak: topaç.",
      "B, çünkü dönen bir oyuncak çizilmiş.",
      "B’de bir topaç çizilmiş ve başlıkta dönmekten söz ediliyor"
    ],
    "3": [
      "g1-heritage-spinning-top.svg",
      "Topacın iki anı. 1: Çocuk topacın sapını parmaklarıyla çevirdi. 2: Topaç masada kendi etrafında döndü.",
      "Sapını parmaklarıyla çevirdi.",
      "İlk kartta çocuk oyuncağı çeviriyor"
    ],
    "4": [
      "g1-heritage-two-object-labels.svg",
      "İki eşya etiketi. A: Tahta kaşık Yemek karıştırmak için. B: Kumaş parçası ",
      "A kartı.",
      "A’da tahta kaşığın adı ve yemek karıştırmak için kullanıldığı yazıyor"
    ],
    "6": [
      "g1-heritage-handle-or-hem.svg",
      "Yan yana iki eşya. A: sapı uzayan kaşık. B: dikdörtgen kumaş örtü.",
      "A, çünkü kaşığın sapı var.",
      "A’da kaşığın çukur kısmından uzanan bir sap görülüyor"
    ],
    "7": [
      "g1-heritage-write-the-question.svg",
      "Yarım soru. Kartta “Bu oyunu daha önce” yazıyor ve ardından bir boşluk var.",
      "oynadın mı?",
      "Soru eki ayrı yazılır"
    ],
    "9": [
      "g1-heritage-courtyard-caption.svg",
      "Albümden avlu çizimi. Avlu: bir kişi oturuyor, yanında bitkili bir saksı var.",
      "Biri avluda oturuyor, yanında bir saksı var.",
      "Çizimde avluda oturan bir kişi ve yanında bir saksı görülüyor"
    ]
  },
  "orta": {
    "0": [
      "g1-heritage-how-or-where.svg",
      "İki kısa metin. A: Kâğıdı önce katla. Sonra üstüne desen çiz. B: Kâğıt süsleri okul girişinde sergileniyor.",
      "A, çünkü kâğıt önce katlanıyor, sonra çiziliyor.",
      "A metni iki yapım adımı veriyor: katlama ve çizme"
    ],
    "1": [
      "g1-heritage-letter-for-relative.svg",
      "Kısa bir mektup. Kime? Sevim Teyze’ye. … Oyunu öğrettiğin için sağ ol..",
      "Sevgili Sevim Teyze,",
      "Mektubun kime yazıldığı kartın üstünde: Sevim Teyze"
    ],
    "3": [
      "g1-heritage-pattern-shared-detail.svg",
      "İki desen. A: üçgenin altında iki dalgalı çizgi. B: yuvarlağın altında iki dalgalı çizgi.",
      "Alttaki iki dalgalı çizgi.",
      "Her iki çizimin altında iki dalgalı çizgi var"
    ],
    "4": [
      "g1-heritage-two-game-stories.svg",
      "İki oyun anısı. A: Ada halka oyununu teyzesinden öğrendi. B: Can topaç çevirmeyi amcasından öğrendi.",
      "İkisinde de çocuk oyunu bir yakından öğreniyor.",
      "Ada oyunu teyzesinden, Can da amcasından öğreniyor"
    ],
    "6": [
      "g1-heritage-display-case-label.svg",
      "Müze etiketi. Eşya: Saplı tas Malzeme: Bakır Yer: Vitrin 2.",
      "Eşyayı yapan kişinin adını.",
      "Etiket ad, malzeme ve vitrin bilgisi veriyor"
    ],
    "7": [
      "g1-heritage-listen-then-ask.svg",
      "Anı dinlerken. 1: Anlatanı sonuna kadar dinle. 2: Anlamadığın yeri sonra sor.",
      "Anlatan bitirince sorusunu sormalı.",
      "Kartta önce anlatanı sonuna kadar dinle, sonra anlamadığın yeri sor deniyor"
    ],
    "9": [
      "g1-heritage-festival-corners.svg",
      "Şenlik köşeleri. A: Birlikte oyna. Eski Oyunlar Köşesi B: Resimlere bak. Sergi Köşesi C: Halk oyunu izle. Gösteri Köşesi",
      "C, sonra A.",
      "Çizelgede gösteri C köşesinde, oyun A köşesinde"
    ]
  },
  "zor": {
    "0": [
      "g1-heritage-rag-doll-order.svg",
      "Üç karışık kart. A: Bebeği oyunda kullandı. B: Kumaşın ucunu bağladı. C: Kumaşın içine pamuk koydu.",
      "C, B, A.",
      "C’de önce kumaşın içine pamuk konuyor"
    ],
    "1": [
      "g1-heritage-handle-object-notes.svg",
      "İki eşya etiketi. A: Tahta kaşık: Saplı. Yemek karıştırılmış. B: Metal sürahi: Saplı. Su taşınmış.",
      "İkisinin de tutmak için sapı var.",
      "A ve B etiketlerinde sap olduğu yazıyor"
    ],
    "3": [
      "g1-heritage-music-place-program.svg",
      "Şenlik programı. A: Masal saati Yer: Bahçe B: Türkü saati Yer: Bahçe C: Türkü saati Yer: Salon",
      "B oturumu.",
      "B’de türkü bahçede söyleniyor"
    ],
    "4": [
      "g1-heritage-carved-lid-evidence.svg",
      "Bir sandık kapağı. Ortada yıldız, sağ üst köşede küçük bir halka görülüyor.",
      "Kapağın üstünde bir yıldız ve köşede küçük bir halka var.",
      "Kapakta yıldız çizilmiş"
    ],
    "6": [
      "g1-heritage-parallel-play-rules.svg",
      "İki oyun kartı. A: Bir taş al. Yere bir çizgi çiz. B: Bir taş al. Çizgi çizme.",
      "A, çünkü her iki koşul da var.",
      "A kartı tek taş ve çizgi istiyor"
    ],
    "8": [
      "g1-heritage-ask-about-a-game.svg",
      "İki kısa not. A: Babaanne, yanına oturabilir miyim? B: Babaanne, çocukken oyununuzu nasıl oynardınız?",
      "B, çünkü oyunun nasıl oynandığını soruyor.",
      "A’da yanına oturmak için izin isteniyor"
    ],
    "9": [
      "g1-heritage-copy-the-pattern.svg",
      "İki desen kartı. A: üstte bir üçgen, altta üç nokta. B: üstte bir daire, altta üç nokta.",
      "Üstteki daireyi silip üçgen çizmeli.",
      "Alt sıradaki üç nokta iki örnekte de aynı"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-heritage-museum-missing-date-zor-test-2.svg",
      "Sergi etiketi. Eşya: Örgü sepet Malzeme: Hasır.",
      "Eşyanın yapıldığı yılı.",
      "Etiket hem eşyanın adını hem malzemesini veriyor"
    ],
    "1": [
      "g1-heritage-workshop-then-story-zor-test-2.svg",
      "Ziyaret sırası. 1: Dokuma masasında çalışmayı bitir. 2: Sonra öykü köşesine geç.",
      "Öykü köşesine.",
      "İlk kartta çalışma dokuma masasında"
    ],
    "3": [
      "g1-heritage-lid-caption-check-zor-test-2.svg",
      "Çizim ve yazı. A · Kapak açık: kutunun kapağı kaldırılmış. B · Kapak açık: kutunun kapağı kapalı.",
      "B’nin yazısı.",
      "A’nın yazısında kapak açık, çizimde de açık"
    ],
    "5": [
      "g1-heritage-note-for-folktale-zor-test-2.svg",
      "Bir teşekkür notu. Sevgili Ninem, Kuş masalını hatırlıyorum. ….",
      "“Bana anlattığın kuş masalı için teşekkür ederim.”",
      "İlk seçenek hem mektupta sözü edilen kuş masalını anıyor hem doğrudan teşekkür ediyor."
    ],
    "6": [
      "g1-heritage-round-emblem-zor-test-2.svg",
      "Amblem yönergesi. Büyük bir daire çiz. Altına bir yaprak ekle..",
      "Dairenin altına.",
      "Yönergede büyük bir daire çizip yaprağı altına eklememiz isteniyor"
    ],
    "7": [
      "g1-heritage-question-for-cem-zor-test-2.svg",
      "Cem’e not. Kartta “Cem, kuklayı” yazıyor, ardından tamamlanacak bir boşluk var.",
      "Cem, kuklayı sen mi yaptın?",
      "Cem’e seslenildikten sonra virgül geliyor"
    ],
    "9": [
      "g1-heritage-handle-without-cover-zor-test-2.svg",
      "İki kap. A: kapak var, sap yok. B: sağda sap var, ağız açık, kapak yok.",
      "B kartı.",
      "B’de sap var ve üstü açık"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-turkce-atalarimizin-izleri-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-heritage-courtyard-caption.svg','g1-heritage-festival-corners.svg','g1-heritage-copy-the-pattern.svg','g1-heritage-lid-caption-check-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=turkce&konu=atalarimizin-izleri&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
