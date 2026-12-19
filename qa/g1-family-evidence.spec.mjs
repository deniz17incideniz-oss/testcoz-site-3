import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g1-family-family-album.svg",
      "Ada’nın aile albümü. Ece: Anne. Can: Baba. Ali: Erkek kardeş. Nisa: Büyükanne.",
      "Ali",
      "Ali kartında Erkek kardeş yazıyor"
    ],
    "1": [
      "g1-family-family-task-list.svg",
      "Evdeki görevler. Kişi, Görevi. Ada, Oyuncakları topla. Ali, Kitapları diz. Ece, Sofrayı hazırla.",
      "Ali",
      "Ali’nin satırında Kitapları diz yazıyor"
    ],
    "3": [
      "g1-family-asking-kindly.svg",
      "Evde konuşma. Can: Kalemi alabilir miyim? Ada: Elbette, buyur..",
      "Kalemi alabilir miyim?",
      "Can izin istiyor"
    ],
    "4": [
      "g1-family-grandmother-link.svg",
      "Aile ağacı. Nisa (anneanne) adlı kişinin çocuğu Ece (anne); Ece (anne) adlı kişinin çocuğu Ada.",
      "Nisa",
      "Nisa’nın çocuğu Ece olarak gösterilmiş"
    ],
    "6": [
      "g1-family-table-steps.svg",
      "Sofrayı hazırlama. Sıra, İş. 1, Örtüyü ser. 2, Peçeteleri koy. 3, Sandalyeleri düzenle.",
      "Peçeteleri koymak.",
      "İkinci adım Peçeteleri koy"
    ],
    "7": [
      "g1-family-thank-you.svg",
      "Birlikte çalışma. Ece: Kitapları dizmene yardım ettim. Ali: Teşekkür ederim..",
      "Teşekkür ediyor.",
      "Ali “Teşekkür ederim” diyerek Ece’nin yardımını takdir ediyor."
    ],
    "9": [
      "g1-family-tidy-check.svg",
      "Görev çizelgesi. Görev, Bitti mi?. Oyuncakları topla, Evet. Kitapları yerleştir, Hayır. Peçeteleri koy, Evet.",
      "Kitapları yerleştirmek.",
      "Kitapları yerleştir satırında Hayır yazıyor"
    ]
  },
  "orta": {
    "0": [
      "g1-family-family-job-share.svg",
      "Pazar planı. Kişi, Görevi. Ali, Minderleri diz. Ada, Kitapları topla. Can, Masayı sil.",
      "Ali",
      "Ali’nin görevi minderleri dizmek"
    ],
    "1": [
      "g1-family-grandfather-link.svg",
      "Aile ilişkileri. Mert (dede) adlı kişinin çocuğu Can (baba); Can (baba) adlı kişinin çocuğu Efe.",
      "Dedesi.",
      "Mert’in çocuğu Can, Can’ın çocuğu Efe"
    ],
    "3": [
      "g1-family-listen-at-home.svg",
      "Evde karar. Ada: Resim yapalım mı? Can: Ben kitap okumak istiyorum..",
      "İkisi de önerisini anlatıp ortak bir seçim yapar.",
      "Ada resim, Can kitap okumak istiyor"
    ],
    "4": [
      "g1-family-visit-plan.svg",
      "Ziyaret hazırlığı. İş, Kim yapacak?. Çiçeği hazırla, Ada. Kartı yaz, Ece. Kitabı getir, Can.",
      "Ece",
      "Kartı yaz satırında Ece var"
    ],
    "5": [
      "g1-family-who-is-aunt.svg",
      "Efe’nin aile albümü. Nisa: Teyze. Mert: Dede. Ali: Kardeş. Ece: Anne.",
      "Nisa",
      "Nisa kartında Teyze yazıyor"
    ],
    "7": [
      "g1-family-help-family.svg",
      "Bir aile konuşması. Ali: Kitapları toplamakta zorlanıyorum. Ada: İstersen birlikte toplayalım..",
      "Kitapları birlikte toplamayı.",
      "Ali kitapları toplamakta zorlandığını söylemiş"
    ],
    "9": [
      "g1-family-two-tasks.svg",
      "Evde iş bölümü. Kişi, İş 1, İş 2. Ada, Kitap, Minder. Can, Minder, Peçete. Ece, Kitap, Peçete.",
      "Ece’ye minder verilmemiş.",
      "Ece satırında Kitap ve Peçete birlikte yazılı"
    ]
  },
  "zor": {
    "0": [
      "g1-family-family-tree-two.svg",
      "Aile ağacı. Nisa (büyükanne) adlı kişinin çocukları Can ve Ece. Can adlı kişinin çocuğu Ali, Ece adlı kişinin çocuğu Ada.",
      "Nisa",
      "Nisa’nın çocukları Can ve Ece"
    ],
    "1": [
      "g1-family-tasks-finished.svg",
      "Evde görevler. Kişi, Görevi, Bitti mi?. Ada, Kitap, Evet. Ece, Minder, Hayır. Can, Peçete, Evet.",
      "Ece",
      "Ece’nin Minder görevinde Hayır yazıyor"
    ],
    "3": [
      "g1-family-permission-and-respect.svg",
      "Evde nezaket. Can: Defterine bakabilir miyim? Ali: Şimdi istemiyorum..",
      "Ali’nin kararına saygı duymalı.",
      "Ali “Şimdi istemiyorum” diyor"
    ],
    "4": [
      "g1-family-duty-balance.svg",
      "Görev paylaşımı. Kişi, Yapacağı iş. Nisa, Meyveleri hazırla. Ali, Peçete koy. Ece, Masayı sil.",
      "Ali",
      "Ali’nin satırında Peçete koy yazıyor"
    ],
    "6": [
      "g1-family-family-relation-pair.svg",
      "Ada’nın aile albümü. Can: Baba. Ece: Hala. Ali: Kardeş. Mert: Dede.",
      "Can ve Ece",
      "Babanın kız kardeşine hala denir"
    ],
    "7": [
      "g1-family-prepare-together.svg",
      "Evde etkinlik. Sıra, İş. 1, İşi belirle. 2, Görevleri paylaş. 3, Birlikte tamamla.",
      "Görevleri paylaşmak.",
      "Çizelgede ikinci iş görevleri paylaşmak"
    ],
    "9": [
      "g1-family-choose-together.svg",
      "Birlikte karar. Ece: Ben müzik dinlemek isterim. Ali: Ben resim yapmak isterim..",
      "İki öneriyi dinleyip ortak bir karar vermeleri.",
      "Ece müzik, Ali resim istiyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g1-family-family-mother-parent-zor-test-2.svg",
      "Aile ağacı. Ece (büyükanne) adlı kişinin çocuğu Nisa (anne); Nisa (anne) adlı kişinin çocuğu Can.",
      "Büyükannesi.",
      "Ece’nin çocuğu Nisa, Nisa’nın çocuğu Can"
    ],
    "1": [
      "g1-family-shared-home-plan-zor-test-2.svg",
      "Ev işleri. Kişi, Görevi. Ada, Kitapları diz. Can, Oyuncakları topla. Ece, Masayı sil.",
      "Kitapları dizmeli.",
      "Ada satırında Kitapları diz yazıyor"
    ],
    "3": [
      "g1-family-home-thanks-zor-test-2.svg",
      "Yardımlaşma. Ali: Minderleri dizdim. Ada: Yardımın için teşekkürler..",
      "Teşekkür ediyor.",
      "Ada “Yardımın için teşekkürler” diyor"
    ],
    "4": [
      "g1-family-family-members-three-zor-test-2.svg",
      "Ali’nin aile albümü. Ece: Anne. Can: Amca. Nisa: Büyükanne.",
      "Can",
      "Babanın erkek kardeşine amca denir"
    ],
    "6": [
      "g1-family-two-shared-duties-zor-test-2.svg",
      "Görev tablosu. Kişi, İş 1, İş 2. Ali, Kitap, Minder. Ada, Peçete, Kitap. Can, Minder, Peçete.",
      "Can",
      "Can için Minder ve Peçete yazıyor"
    ],
    "7": [
      "g1-family-respect-rest-zor-test-2.svg",
      "Evde konuşma. Nisa: Biraz dinlenmek istiyorum. Can: Tamam, sessiz oynayalım..",
      "Dinlenmek isteyen kişiye saygı göstermeye.",
      "Can sessiz oynamayı öneriyor"
    ],
    "9": [
      "g1-family-who-still-needs-help-zor-test-2.svg",
      "İş kontrolü. İş, Bitti mi?. Minderleri diz, Evet. Kitapları topla, Hayır. Peçeteleri koy, Evet.",
      "Kitapları toplamak.",
      "Kitapları topla satırında Hayır yazıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-hayat-bilgisi-ailem-ve-toplum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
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
        if (['g1-family-family-album.svg','g1-family-grandfather-link.svg','g1-family-family-tree-two.svg','g1-family-family-mother-parent-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=1&ders=hayat-bilgisi&konu=ailem-ve-toplum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
