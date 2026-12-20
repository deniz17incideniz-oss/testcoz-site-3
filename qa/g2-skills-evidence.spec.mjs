import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-skills-try-stage-where.svg",
      "Hikâye anlatma denemesi. Gün: Perşembe Yer: Sınıf Bir anını anlat..",
      "Perşembe günü sınıfta.",
      "Afiş katılacaklara iki bilgi veriyor: gün Perşembe, yer sınıf"
    ],
    "1": [
      "g2-skills-drum-or-fold.svg",
      "İki çalışma kapağı. A · Ritim Denemem: çubuklarıyla bir davul. B · Kâğıt Şekiller: katlanmış iki renkli kâğıt.",
      "A; başlık ritim denemesini anıyor ve çizimde davul var.",
      "A’da hem “Ritim Denemem” başlığı hem davul çizimi var"
    ],
    "3": [
      "g2-skills-rehearsal-order.svg",
      "Üç prova notu. A: Öğretmenin önerisiyle son sözü yavaş söyledi. B: İlk kez sınıfa öyküsünü anlattı. C: Öğretmen son sözün zor anlaşıldığını söyledi.",
      "B, C, A.",
      "Önce B’de öyküyü anlatıyor"
    ],
    "4": [
      "g2-skills-games-or-drawing.svg",
      "İki defter kapağı. A · Bahçe Oyunları: yanında oyun işareti bulunan bir top. B · İlk Manzaram: manzara çizilmiş bir kâğıt ve kalem.",
      "B; başlık manzaradan söz ediyor, çizimde kalem ve manzara var.",
      "B’nin başlığı manzarayı, resmi ise kalemle yapılmış bir manzarayı gösteriyor"
    ],
    "6": [
      "g2-skills-new-learner-replies.svg",
      "Dans çalışmasında iki söz. A: İlk adımı bana bir kez daha gösterir misin? B: Bir sonraki gösteri hangi gün olacak?",
      "A; ilk adımın yeniden gösterilmesini istiyor.",
      "A sözü öğrenmek istediği hareketi açıkça adlandırıyor"
    ],
    "7": [
      "g2-skills-invitation-revision.svg",
      "Davetiyenin iki çizimi. İlk davetiye müzik dinletisini ve Salı gününü, sonuncusu bunlara ek olarak okul bahçesini gösteriyor.",
      "Dinletinin yerini.",
      "İlk davetiyede müzik dinletisi ve Salı günü zaten yazıyor"
    ],
    "9": [
      "g2-skills-choose-practice-room.svg",
      "İki çalışma odası. A: Sessiz oda. Burada ses kaydı yapılır. B: Geniş oda. Burada grup dansı yapılır.",
      "A; burada ses kaydı yapılıyor.",
      "A notunda odanın sessiz olduğu ve ses kaydı için kullanıldığı yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g2-skills-mini-music-notes.svg",
      "Ritim günlüğü. 1: Pazartesi: Ritmi hızlı çalınca arada durdum. 2: Salı: Yavaş çaldım, ritmi tamamladım.",
      "İkinci gün daha yavaş çalıp ritmi tamamlamış.",
      "Pazartesi notunda hızlı çalarken durduğu yazıyor"
    ],
    "1": [
      "g2-skills-drawing-friend-tips.svg",
      "Çizimler için iki öneri. A: Güneşi biraz daha yukarı çiz. B: Kâğıdın altına adını yaz.",
      "B; kâğıdın altına adını yazarsa çizim aynı kalır.",
      "B önerisi çizimin altına ad yazmakla ilgili"
    ],
    "3": [
      "g2-skills-reading-aloud-labels.svg",
      "Sesli okuma için notlar. A: Yarın şiir okur muyuz.  B: yarın şiir okur muyuz?  C: Yarın şiir okur muyuz? ",
      "C notu.",
      "C’de “Yarın” büyük harfle başlar ve cümle soru işaretiyle biter"
    ],
    "5": [
      "g2-skills-play-with-missing-time.svg",
      "Sınıfın kukla buluşması. Gün: Cuma Yer: Salon Başlama saati: ….",
      "Ne zaman başlayacağını.",
      "Afişte gün Cuma, yer salon ve etkinlik kukla buluşması olarak belirtilmiş"
    ],
    "6": [
      "g2-skills-who-did-what.svg",
      "Resimli öykü ekibi. A: Leyla olayları sıraya koyup yazdı. B: Mert, yazılan olayları resimle anlattı.",
      "Leyla olayları yazmış, Mert o olayları çizmiş.",
      "A’da Leyla’nın olayları yazarak sıraladığı yazıyor"
    ],
    "7": [
      "g2-skills-before-after-line.svg",
      "İki tanıtım cümlesi. 1: Bir şey yaptık.  2: Mavi kâğıttan uçurtma yaptık.",
      "2; nesnenin uçurtma, malzemenin mavi kâğıt olduğunu söylüyor.",
      "İkinci cümle hem ne yapıldığını hem hangi malzemeden yapıldığını belirtiyor"
    ],
    "9": [
      "g2-skills-club-or-tryout.svg",
      "İki okul duyurusu. A: Bugün herkese açık bir resim denemesi var. B: Haftalık resim grubu yalnız salı buluşur.",
      "A; bugün bir deneme var ve herkese açık.",
      "A bugün yapılan ve herkese açık olan bir denemeyi bildiriyor"
    ]
  },
  "zor": {
    "0": [
      "g2-skills-mural-work-order.svg",
      "Karışık duvar resmi notları. A: Taslağa bakıp duvara çizgileri aktardık. B: Kâğıtta bir taslak hazırladık. C: Duvara çizdiğimiz şekilleri boyadık.",
      "B, A, C.",
      "B’de taslak hazırlanıyor"
    ],
    "1": [
      "g2-skills-bead-patterns.svg",
      "Boncuk dizisinin iki hâli. K kırmızı, Y yeşil. İlk deneme: K, K, Y, Y, K. Son deneme: K, Y, K, Y, K.",
      "B’de renkler sırayla değişiyor, A’da aynı renkten boncuklar yan yana.",
      "A’da ilk iki boncuk kırmızı ve sonraki iki boncuk yeşil"
    ],
    "3": [
      "g2-skills-poem-tryout-notes.svg",
      "Şiir okuyan iki öğrenci. A: Dize sonunda kısa bir süre durdum. B: Bütün dizeleri ara vermeden okudum.",
      "A; dize sonundaki kısa duraklama bitişi fark ettirir.",
      "A’daki kısa ara bir dizenin bittiğini dinleyene duyurabilir"
    ],
    "4": [
      "g2-skills-paper-bridge.svg",
      "Kâğıt köprünün iki denemesi. İlk köprüye konan blok kâğıdı aşağı doğru eğmiş. Son köprüde blok kâğıdın üstünde ve kâğıt düz kalmış.",
      "B’de blok kâğıdın üstünde ve kâğıt düz kalmış.",
      "B’de blok, iki desteğin üzerindeki düz kâğıtta duruyor"
    ],
    "6": [
      "g2-skills-project-role-cards.svg",
      "Gösteri için iki görev. A: Sesleri kaydet. Sonra sıraya koy. B: Sahne için çizilen resimleri panoya as.",
      "A; seslerin kaydedilip sıraya konması isteniyor.",
      "A görevi seslerin kaydedilmesini ve sıraya dizilmesini birlikte söylüyor"
    ],
    "8": [
      "g2-skills-choose-useful-feedback.svg",
      "Öykü okuması için notlar. 1: Başlığı biraz daha yüksek sesle oku. 2: Son cümleyi iki kısa parçaya ayır. 3: Kâğıdındaki resmi biraz sola kaydır.",
      "2; uzun son cümleyi kısa parçalara ayırmayı söylüyor.",
      "Efe’nin güçlüğü özellikle son cümleyle ilgili"
    ],
    "9": [
      "g2-skills-workshop-two-parts.svg",
      "Renk atölyesi. Önce: Desen çiz. Sonra: Deseni boya. Fırçalar masada hazır..",
      "Önce deseni çiz, sonra çizdiğin deseni boya.",
      "Afiş önce desenin çizilmesini, ardından boyanmasını söylüyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-skills-call-for-a-partner-zor-test-2.svg",
      "İki çağrı kartı. A: Yavaş okuma provası. Birlikte şiir okuyalım. B: Gösteri perşembe. Biletler kapıda.",
      "A; birlikte şiir okuma provası yapmaya çağırıyor.",
      "A bir prova çağrısı ve birlikte şiir okumayı öneriyor"
    ],
    "1": [
      "g2-skills-shadow-stage-zor-test-2.svg",
      "Gölgeler Sahnesi. Aydınlık bir perde üzerinde dağlara benzeyen koyu gölgeler görülüyor.",
      "Perdede gölgelerle bir gösteri yapmayı.",
      "“Sahne” sözcüğü gösteriyi düşündürüyor"
    ],
    "3": [
      "g2-skills-two-listening-notes-zor-test-2.svg",
      "Anlatımdan sonra. A: Hangi aracı kullandığını duydum. B: Nasıl kullandığını henüz anlamadım.",
      "Bu aracı nasıl kullandın?",
      "A’da aracın ne olduğunu duyduğu belli"
    ],
    "4": [
      "g2-skills-practice-results-two-days-zor-test-2.svg",
      "İki top tutma denemesi. 1: İlk gün: Atılan beş topun ikisini tuttum. 2: İkinci gün: Atılan beş topun dördünü tuttum.",
      "Atılan top sayısı aynı, ikinci gün tutulan top sayısı artmış.",
      "İki günde de beş top atılmış"
    ],
    "6": [
      "g2-skills-shorter-span-revision-zor-test-2.svg",
      "İki tanıtım kartı. A: Gösteride bir şey yapacağız. B: Gösteride ritim tutacağız.",
      "B; “ritim tutacağız” sözü yapılacak işi belirtiyor.",
      "A’da iş “bir şey” diye geçiyor, bu belirsiz"
    ],
    "7": [
      "g2-skills-bring-or-provided-zor-test-2.svg",
      "Kâğıt katlama çalışması. Okul renkli kâğıt verecek. Sen eski bir gazete getir. Başlama: 13.00.",
      "Eski bir gazete; renkli kâğıdı okul verecek.",
      "“Sen eski bir gazete getir” sözü öğrencinin görevini belirtiyor"
    ],
    "9": [
      "g2-skills-actor-voice-or-paint-zor-test-2.svg",
      "Hazırlık günlüğü. 1: Can, sözlerini sesli söyledi. 2: Ada, perdeye mavi çizgiler çizdi.",
      "Can sözlerini çalıştı; Ada perdeyi çizgilerle süsledi.",
      "Birinci notta Can sözlerini sesli söylüyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-yeteneklerimizi-taniyoruz-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} practice notes and revised drafts are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-skills-invitation-revision.svg','g2-skills-club-or-tryout.svg','g2-april-show-start-or-wait.svg','g2-april-three-pictures-only-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=yeteneklerimizi-taniyoruz&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
