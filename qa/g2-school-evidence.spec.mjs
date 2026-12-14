import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-school-afternoon-steps.svg",
      "Birinci kart Dinlen, ikinci kart Kitap oku, üçüncü kart Çantanı hazırla.",
      "Dinlenir.",
      "Şerit dinlenmeyi birinci, kitap okumayı ikinci iş olarak gösteriyor"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-kolay-test-1-soru-2.svg",
      "Kitap ve Oyun satırlarının Bitti kutusunda onay var. Çanta satırının Bitti kutusu boş.",
      "Çantayı hazırlama",
      "Kitap ve oyun satırlarında onay işareti var"
    ],
    "3": [
      "g2-school-turn-cards.svg",
      "Birinci kart Mina konuşuyor, ikinci kart Tuna konuşacak, üçüncü kart Grupta düşünelim.",
      "Mina düşüncesini bitirdikten sonra",
      "Kart sıralaması önce Mina, sonra Tuna"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-kolay-test-1-soru-5.svg",
      "Ece İlk iki adımı birlikte tekrar edebilir miyiz, diye soruyor.",
      "‘Evet, sırayı birlikte tekrar edelim.’",
      "Ece ilk iki adımın tekrar edilmesini istiyor"
    ],
    "6": [
      "g2-school-missing-turn.svg",
      "Eylül’ün fikri sınıfta konuşuldu, Aras’ın fikri henüz konuşulmadı.",
      "Aras’ın",
      "Çizelgede Eylül’ün önerisi konuşuldu, Aras’ınki bekliyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-kolay-test-1-soru-8.svg",
      "Ela Etkinlik salı günü diyor. Mert Perşembe günü mü, diye soruyor.",
      "Etkinliğin hangi gün olacağını",
      "Ela salı demiş, arkadaşı perşembe anlamış"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-kolay-test-1-soru-10.svg",
      "Başlık Aylin’e, çizim Can’a verilmiş. Sunum için Henüz belirlenmedi yazıyor.",
      "Sunum",
      "Başlık Aylin’in, çizim Can’ın"
    ]
  },
  "orta": {
    "0": [
      "g2-school-two-plans.svg",
      "Plan A oyun, çanta, kitap. Plan B dinlenme, çanta, oyun sırasında.",
      "Plan B",
      "A’da çantadan önce oyun var ve dinlenme yok"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-2.svg",
      "Pazartesi Çanta ve Dinlenme kutuları işaretli. Salı Çanta işaretli, Dinlenme kutusu boş.",
      "Pazartesi çantasını hazırlamayı işaretledi.",
      "Pazartesi Çanta sütununda onay var"
    ],
    "3": [
      "g2-school-second-idea.svg",
      "Sessiz oyun için Taşlarla örüntü yazıyor. Hareketli oyun öneri kutusu boş.",
      "Hareketli oyun önerisini almak",
      "Sessiz oyun için bir öneri yazılmış"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-5.svg",
      "A hemen bir tur oynamayı, B önce bir tur izleyip sonra oynamayı öneriyor.",
      "‘İlk turda yalnız izlememizi mi söyledin?’",
      "B, ilk turda izlemeyi öneriyor"
    ],
    "6": [
      "g2-school-before-vote.svg",
      "A’da önce herkes önerisini anlattı, sonra oylama oldu. B’de önce oylar toplandı, sonra görüşler soruldu.",
      "A grubu",
      "A önce tüm görüşleri aldı, sonra oy verdi"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-8.svg",
      "Başlık Sena ve Miray’a, çizim Can’a yazılmış. Sunum satırı boş.",
      "Başlığı isteyen iki kişiden biri sunumu üstlensin.",
      "Sena ve Miray başlık için yazılmış, sunum boş"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-orta-test-1-soru-10.svg",
      "Önceki planda Çantayı kapat ve Defteri koymayı unuttum. Yeni planda önce defteri koyma, sonra çantayı kapatma var.",
      "İşi çantayı kapatmadan önce görünen bir sıraya yazmak",
      "İlk notta defter çantaya konmadan çanta kapatılmış"
    ]
  },
  "zor": {
    "1": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-2.svg",
      "1. kural kartı okumadan önce seç, 2. kural kartı okuduktan sonra anlat.",
      "Kart seç → Oku → Anlat",
      "Önce kartı seçmek, sonra kartı okumak gerekir"
    ],
    "3": [
      "g2-school-shared-ruler.svg",
      "Duru’nun çizgi işi önce, Can’ın kenarlık işi daha sonra yazılmış.",
      "Duru önce çizgilerini çizer, sonra Can kenarlığında kullanır.",
      "Duru’nun görevi önce, Can’ınki sonra başlıyor"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-5.svg",
      "Kitap ayır ve Etiketle satırları işaretli. Rafa koy satırında Yapıldı kutusu boş.",
      "Kutuların rafa yerleştirildiği",
      "İlk iki adım için yapıldı kaydı var"
    ],
    "6": [
      "g2-school-vote-missing-voice.svg",
      "Ece ve Ada’nın Görüş alındı kutusu işaretli, Alp’in kutusu boş.",
      "Alp’e de görüşünü söylemek ya da yazmak isteyip istemediğini sorarlar.",
      "Alp’in görüşü kaydedilmemiş"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-8.svg",
      "Ada sessiz sözünü hiç konuşmamak, Eren alçak sesle konuşmak olarak anlamış.",
      "Etkinliğin hangi ses düzeyini gerektirdiğini",
      "Ada hiç konuşmamayı, Eren alçak sesle konuşmayı anlamış"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-1-soru-10.svg",
      "A önerileri dinledi, sonra karar verdi. B karar verdi, sonra önerileri dinledi.",
      "Önerileri dinlemeyi karardan önceye almak",
      "A’nın kaydında öneriler karardan önce"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-school-new-player-zor-test-2.svg",
      "Yeni arkadaş bir tur izlemek, sonra katılıp katılmayacağına kendi karar vermek istediğini söylüyor.",
      "‘İstersen bir tur beraber izleyelim, sonra sen karar ver.’",
      "Arkadaş önce oyunu görmek, sonra kendisi karar vermek istiyor"
    ],
    "2": [
      "g2-school-two-vote-records-zor-test-2.svg",
      "A grubunun Öneriler ve Oy sayımı kutuları işaretli. B’nin Öneriler kutusu boş, Oy sayımı kutusu işaretli.",
      "Yalnız B",
      "A iki adımı da işaretlemiş"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ben-ve-okulum-zor-test-2-soru-5.svg",
      "Giriş solda, Sergi sağda. Üstte kesik çizgili A yolu merdiven işaretinden geçiyor, altta düz çizgili B yolu düz geçiş olarak işaretlenmiş.",
      "B yolu düz geçiş olarak işaretlenmiş.",
      "İki yol da girişten sergiye gidiyor"
    ],
    "6": [
      "g2-school-active-listening-zor-test-2.svg",
      "B önce kitapları başlıklarına göre ayırmayı öneriyor.",
      "‘Kitapları başlıklarına göre ayırmamızı önerdin, doğru mu?’",
      "B kitapları başlıklarına göre ayırmayı önermiş"
    ],
    "7": [
      "g2-school-task-preferences-zor-test-2.svg",
      "Ali başlığa yazılmış; çizim ve sunum boş. Ada çizim, Ece sunum istiyor.",
      "Ada çizim, Ece sunum; Ali başlıkta kalır.",
      "Ada çizim, Ece sunum istiyor"
    ],
    "9": [
      "g2-school-three-day-order-zor-test-2.svg",
      "Pazartesi ve çarşamba önce defter sonra çanta kapatma. Salı önce çantayı kapatma sonra defter.",
      "Salı",
      "Pazartesi ve çarşamba önce defteri koyuyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-ben-ve-okulum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g2-school-afternoon-steps.svg','g2-school-two-plans.svg','g2-school-before-vote.svg','g2-school-shared-ruler.svg','g2-school-two-vote-records-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=ben-ve-okulum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
