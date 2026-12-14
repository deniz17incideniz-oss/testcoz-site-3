import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-family-chores.svg",
      "Arda oyunu topluyor, Ece masaya peçete koyuyor, yetişkin sürahiyi dolduruyor.",
      "Oyunu toplama",
      "Arda’nın adının altında ‘Oyunu toplama’ yazıyor"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-kolay-test-1-soru-2.svg",
      "Gişeye doğru sıra önden arkaya soldan sağa Deniz, Ada, Eren.",
      "Ada",
      "Deniz, Ada, Eren sıralanmış"
    ],
    "3": [
      "g2-family-library-sign.svg",
      "Okuma salonunda Burada alçak sesle konuşun levhası var.",
      "Yaklaşıp alçak sesle konuşmak",
      "Levha okuma salonunda alçak ses istiyor"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-kolay-test-1-soru-5.svg",
      "A kutusunda A, B kutusunda B işareti var. Kitabın etiketi A.",
      "A kutusu",
      "Kitap kartında A işareti var"
    ],
    "6": [
      "g2-family-repair-reply.svg",
      "A Ne çabuk düştü; B Üzgünüm, çantam değdi, birlikte alalım mı; C Bugün çok işim var diyor.",
      "B kartı",
      "B kartı ne olduğunu kabul ediyor ve çizimi birlikte toplamayı öneriyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-kolay-test-1-soru-8.svg",
      "Oyun alanı ip atlama ve hareketli oyun için; dinlenme köşesi banklar ve sessiz oturma için; yürüyüş yolu geçiş için.",
      "Oyun alanına",
      "İp atlama için oyun alanı ayrılmış"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-kolay-test-1-soru-10.svg",
      "Kitapları rafa satırı işaretli. Kâğıt topla ve Oyuncağı sepete satırları boş.",
      "Kitapları rafa koyma",
      "Onay yalnız Kitapları rafa satırında"
    ]
  },
  "orta": {
    "0": [
      "g2-family-wait-for-table.svg",
      "Duru oyuncakları sepete hemen koyabilir. Aras masa boşalınca masaya peçete koyacak.",
      "Aras",
      "Aras peçeteleri koyacak ama önce masanın boşalmasını bekleyecek"
    ],
    "1": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-2.svg",
      "Gişe sırasının en önünde Selin, ortasında Kerem, en arkasında Eylül var.",
      "Kerem’in arkasında",
      "Kart soldan sağa Selin, Kerem, Eylül sırasını gösteriyor"
    ],
    "3": [
      "g2-family-notice-help.svg",
      "A kapıyı tuttuğu için teşekkür ediyor. B kitabı gösterdiği için teşekkür ediyor.",
      "Teşekkür ederek yardımı fark etmeleri",
      "Biri tutulan kapı için, diğeri gösterilen kitap için teşekkür ediyor"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-5.svg",
      "Suna’nın Tamamlandı kutusu boş, Can’ın kutusu işaretli.",
      "Yalnız Can’ın",
      "Can’ın kutusunda onay var"
    ],
    "6": [
      "g2-family-fill-task.svg",
      "Mert topları sepete koymayı kabul etti. Oyun örtüsünü katlama görevi boş ve Ece gönüllü oldu.",
      "Topları Mert’e bırakıp oyun örtüsünü gönüllüye vermek",
      "Mert topları toplamayı kabul etmiş, örtü görevi boş"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-8.svg",
      "Kapı üstte ortada; kesik çizgi kapıdan aşağıya giden geçişi gösteriyor. A geçiş çizgisi üzerinde, B sağda duvar yanında.",
      "B, duvar yanı",
      "A kapının önünde olduğu için geçişi kapatmaya devam eder"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-orta-test-1-soru-10.svg",
      "A Kutuyu ikimiz de kullanalım diyor. B önce Ada’nın çizimini bitirmesini, sonra kutuyu Can’a vermesini öneriyor.",
      "B",
      "B’de önce Ada kullanacak, sonra kutuyu Can’a verecek"
    ]
  },
  "zor": {
    "1": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-2.svg",
      "Geçiş: Kapının önünü açık bırak.. Komşular: Alçak sesle konuş..",
      "Duvar yanında alçak sesle konuşmak",
      "Girişte hem geçiş yolu açık kalmalı hem ses alçak olmalı"
    ],
    "3": [
      "g2-family-shared-corner.svg",
      "Ela: Önce çizimimi bitireyim.. Arda: Oyun için yer boş olsun..",
      "Önce Ela çizsin; kâğıtları kalkınca Arda oyun alanını kursun.",
      "Ela çizim için kısa süre beklenmesini, Arda boş alan istiyor"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-5.svg",
      "Sabah • Plan: Kitapları diz, kutuyu kaldır.. Akşam • Son not: Kitapları rafa dizdik..",
      "Kitapları dizmek doğrulanmış, kutuyu kaldırmak planda.",
      "Kitapların dizildiği son notta açıkça yazıyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-8.svg",
      "Etiket yaz: Efe. Kitap taşı: Mina. Kartonları ayır: Görev boş.",
      "Kartonları ayırmayı",
      "Etiketler Efe’ye, kitaplar Mina’ya ayrılmış"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-ailem-ve-toplum-zor-test-1-soru-10.svg",
      "Çocukların işi: Oyun kartlarını kutuya koy.. Yetişkinlerin işi: Saksıyı taşı, dolabı aç. Kapının menteşesini onar..",
      "Oyun kartlarını kutusuna koymak",
      "Duyuru çocuklara oyun kartlarını kutuya koyma görevi veriyor"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-family-two-kinds-of-help-zor-test-2.svg",
      "Bora: Bir örnek oyun turu yapalım.. Elif: Sunumumu bir kez dinler misin?.",
      "Bora ile örnek tur oyna, Elif’i sunarken dinle.",
      "Bora oyun kuralını deneyerek anlamak istiyor"
    ],
    "2": [
      "g2-family-duty-check-zor-test-2.svg",
      "Peçeteler ve Oyun satırlarında Görev alındı ve Bitti işaretli. Kitaplar satırında Görev alındı işaretli, Bitti boş.",
      "Kitapları dizme",
      "Kitap satırında görev alındı kutusu işaretli ama bitti kutusu boş"
    ],
    "4": [
      "g2-family-plan-change-zor-test-2.svg",
      "Arda: Yalnız minderleri dizebilirim.. Ece: Boş kalırsa örtüyü katlarım..",
      "Ece örtüyü katlar, Arda minderleri dizer.",
      "Arda yalnız minder görevine zaman ayırabiliyor"
    ],
    "6": [
      "g2-family-return-two-items-zor-test-2.svg",
      "Kitap: Leyla’nın. Bugün geri istiyor.. Ayraç: Duru’nun..",
      "Ayracı sahibine, kitabı ödünç verene bugün geri vermek",
      "Notta kitap ve ayracın sahipleri farklı"
    ],
    "8": [
      "g2-family-courtyard-rules-zor-test-2.svg",
      "Kurallar: Geçiş açık, ses alçak.. A önerisi: Geçiş açık, ses yüksek.. B önerisi: Geçiş kapalı, ses alçak..",
      "A yalnız geçiş kuralına, B yalnız ses kuralına uyuyor.",
      "A geçişi açıyor ama yüksek sesle konuşuyor"
    ],
    "9": [
      "g2-family-supported-choice-zor-test-2.svg",
      "A notu: İki seçeneği anlattık. Seçimi Ege’ye bıraktık.. B notu: Ege’nin yerine biz seçtik..",
      "A notundaki destek",
      "A’da yetişkin seçenekleri anlatıp kararı çocuğa bırakıyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-ailem-ve-toplum-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} shared duties, consideration and everyday etiquette diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-family-chores.svg','g2-family-repair-reply.svg','g2-family-wait-for-table.svg','g2-family-duty-check-zor-test-2.svg','g2-family-shared-corner.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=ailem-ve-toplum&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
