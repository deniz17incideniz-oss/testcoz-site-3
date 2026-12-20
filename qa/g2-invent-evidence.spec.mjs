import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g2-invent-test-day-place.svg",
      "Maketi deneme günü. Gün: Pazartesi Yer: Sınıf Bir çizim getir..",
      "Pazartesi günü bir çizimle.",
      "Duyuruda gün Pazartesi olarak yazıyor, ayrıca bir çizim getirilmesi isteniyor"
    ],
    "1": [
      "g2-invent-box-or-stand-cover.svg",
      "İki metnin kapağı. A · Eşya Kutusu: önünde etiket yeri olan bir kutu. B · Kitap Desteği: eğimli bir parçasıyla kitabı dayayan destek.",
      "B, çünkü başlık kitap desteği diyor ve çizimde bir destek var.",
      "B’nin başlığı doğrudan kitap desteğinden söz ediyor"
    ],
    "3": [
      "g2-invent-shelf-label-order.svg",
      "Üç karışık atölye notu. A: Hazırladığı etiketi kutuya yapıştırdı. B: Kutudaki nesneleri inceledi. C: Nesnelere uygun bir etiket yazdı.",
      "B, C, A.",
      "B’de önce kutudaki nesneleri inceliyor"
    ],
    "4": [
      "g2-invent-wheels-or-handle.svg",
      "İki model çizimi. A · Tekerlekli: altında iki tekeri olan taşıma kutusu. B · Saplı: üstünde bir taşıma sapı olan torba.",
      "A; çizimde kutunun altında iki teker var.",
      "A’da kutunun altında dönebilen iki teker çizilmiş"
    ],
    "6": [
      "g2-invent-questions-before-design.svg",
      "Mert’in iki sorusu. A: Kalemler neden masadan düşüyor? B: Sınıfın kapısı saat kaçta açılıyor?",
      "A; kalemlerin düşmesine yol açan durumu soruyor.",
      "A’da doğrudan çözmek istediği sorun, kalemlerin düşmesi soruluyor"
    ],
    "7": [
      "g2-invent-pocket-increase.svg",
      "Düzenleyicinin iki çizimi. A’da düzenleyicinin önünde bir cep var. B’de biri altta, biri üstte iki cep var.",
      "Alt cep duruyor ve üstüne bir cep daha eklenmiş.",
      "A çiziminde tek alt cep var"
    ],
    "9": [
      "g2-invent-sort-tools-and-paper.svg",
      "İki çekmece etiketi. A: Yazı araçları: Kalem ve silgi. B: Kâğıtlar: Renkli kâğıt ve karton.",
      "Kalem A’ya, renkli kâğıt B’ye.",
      "A yazı araçlarını topluyor ve kalemi örnek veriyor"
    ]
  },
  "orta": {
    "0": [
      "g2-invent-shaky-to-steady-notes.svg",
      "İki deneme notu. 1: İlk ayakta tabla dokununca sallandı. 2: Yeni ayakta tabla dokununca sallanmadı.",
      "Yeni ayakta tabla aynı dokunma denemesinde sallanmamış.",
      "İlk not dokununca sallandığını, ikinci not aynı durumda sallanmadığını söylüyor"
    ],
    "1": [
      "g2-invent-two-model-labels.svg",
      "Tasarımlar için iki etiket. A: Yağmurlu günlerde ıslak çantaları asar. B: Silgileri kalemlerden ayrı tutar.",
      "A; ıslak çantaları asmak için kullanıldığı yazıyor.",
      "A’nın etiketi doğrudan ıslak çantaları asmaya yarayan bir tasarımı tanıtıyor"
    ],
    "3": [
      "g2-invent-parts-list-punctuation.svg",
      "Malzeme notu denemeleri. A: Kâğıt, bant ve ip aldım.  B: Kâğıt bant ve ip aldım?  C: kâğıt, bant ve ip aldım. ",
      "A notu.",
      "A’da “Kâğıt” büyük harfle başlıyor, “kâğıt” ile “bant” arasına virgül konmuş ve sonda nokta var"
    ],
    "5": [
      "g2-invent-model-label-gap.svg",
      "Model tanıtım kartı. Adı: Kapı Notluğu Malzeme: Karton Hazırlayan: ….",
      "Modeli kim hazırladı?",
      "Modelin adı ve malzemesi yazılı"
    ],
    "6": [
      "g2-invent-tag-loops.svg",
      "Asılabilen etiketler. A · Model 1: askı ipi olmayan dikdörtgen etiket. B · Model 2: üstünde ip halkası olan dikdörtgen etiket.",
      "B; üstündeki halka kancadan geçebilir.",
      "B çiziminde üstteki ip halka oluşturuyor"
    ],
    "7": [
      "g2-invent-observed-not-measured.svg",
      "Denemeden iki cümle. 1: Kutu, sandalyeden daha kısa kaldı. 2: Sanırım kutuyu daha büyük yapmam gerek.",
      "1; kutunun sandalyeden kısa kaldığını gördüğünü söylüyor.",
      "1 numaralı cümle kutuyla sandalyenin görünür boy farkını kaydediyor"
    ],
    "9": [
      "g2-invent-instructions-deployment.svg",
      "Modelin iki kılavuzu. A: Kapağı aç. Fişi kutuya koy. B: Kapağı aç. Fişi kutunun yanına koy.",
      "A; kapağı açtırıp fişi kutunun içine koyduruyor.",
      "İki kılavuz da kapağı açtırıyor ama yalnız A fişi kutuya koyduruyor"
    ]
  },
  "zor": {
    "0": [
      "g2-invent-sequence-shelf-check.svg",
      "Karışık raf notları. A: Taslağa ölçüyü yazdı. B: Rafa sığıp sığmadığını kontrol etti. C: Rafın genişliğini ölçtü.",
      "C, A, B.",
      "C’de önce raf ölçülüyor"
    ],
    "1": [
      "g2-invent-lid-finger-hole.svg",
      "İki kapak çizimi. İlk kapak düz ve tutma yeri yok. Yeni kapağın ortasında parmakların girebileceği bir açıklık var.",
      "Yeni kapağın ortasında parmakların girebileceği bir açıklık var.",
      "B’nin ortasında bir tutma açıklığı görülüyor"
    ],
    "3": [
      "g2-invent-label-for-a-specific-job.svg",
      "İki araç etiketi. A: Renkli düğmeleri ayrı gözlerde tutar. B: Yere düşen düğmeleri toplamaya yarar.",
      "Yerden toplama işinin B’nin etiketinde belirtildiğini.",
      "A eldeki düğmeleri ayrı gözlerde saklamak için"
    ],
    "4": [
      "g2-invent-cart-or-bottle-story.svg",
      "İki öykü kapağı. A · Torbanın Arabası: tekerlekli bir yük kutusu. B · Su Kabım: kapağı ve içinde suyu olan bir kap.",
      "A; tekerlekli bir yük kutusu çizilmiş, başlık da torbadan söz ediyor.",
      "Cümlede bir torbanın artık tekerlekle taşınmasından söz ediliyor"
    ],
    "6": [
      "g2-invent-read-model-rules.svg",
      "Üç kullanım notu. A: Tekerleri takmadan modeli itmeyin. B: Önce küçük kapağı yana kaydırın. C: Masadaki yerini bir kâğıda çizin.",
      "B; küçük kapağın yana kaydırılmasını söyler.",
      "B, küçük kapağa ne yapılacağını açıkça yazıyor"
    ],
    "8": [
      "g2-invent-fastener-trials.svg",
      "Masanın üstündeki denemeler. İlk denemede bant açıldı. Son denemede bant açılmadı. Başka bir deneme gösterilmiyor.",
      "Son denemede bant açılmadı; başka denemelerin sonucu belli değil.",
      "B’de yalnızca son denemede bandın açılmadığı bildiriliyor"
    ],
    "9": [
      "g2-invent-two-result-captions.svg",
      "İki resim altı yazısı. A: Yağmurdan sonra kâğıt kuru kaldı. B: Su dökülünce kâğıdın ucu ıslandı.",
      "A, çünkü yağmurdan sonra kâğıdın kuru kaldığı yazıyor.",
      "A’daki kâğıt yağmura karşın kuru kalmış"
    ]
  },
  "zor-test-2": {
    "0": [
      "g2-invent-choose-labeled-parts-zor-test-2.svg",
      "İki malzeme çekmecesi. A: Düz parçalar: karton ve kâğıt. B: Bağlayanlar: ip ve bant.",
      "B; ip ve bant bağlayan malzemeler olarak burada.",
      "B etiketi bağlayan malzemeler arasında ip ve bandı sayıyor"
    ],
    "1": [
      "g2-invent-bell-or-screen-zor-test-2.svg",
      "Masadaki iki araç. A · Sesli uyarı: yanında ses çizgileri olan bir zil. B · Yazılı uyarı: üzerinde çizgi satırları bulunan bir ekran.",
      "B; ekran yazılı uyarıyı gösterebilir.",
      "B’de üzerinde yazı satırları olan bir ekran var"
    ],
    "3": [
      "g2-invent-revision-tells-purpose-zor-test-2.svg",
      "İki tasarım notu. 1: Kutu açılmıyordu.  2: Köşeye bir kulakçık ekledim; kapağı açtım.",
      "Birinci not açma sorununu, ikinci not bu soruna yapılan düzeltmeyi anlatıyor.",
      "Birinci notta kutu açılmıyor"
    ],
    "4": [
      "g2-invent-correct-question-to-builder-zor-test-2.svg",
      "Üç soru notu. A: Bu model nasıl açılır.  B: Bu model nasıl açılır?  C: bu model nasıl açılır? ",
      "B notu.",
      "B’de “Bu” büyük harfle başlıyor ve sonda soru işareti var"
    ],
    "6": [
      "g2-invent-description-without-material-zor-test-2.svg",
      "Deneme masası etiketi. Model: Kitap Rafı Görev: Kitapları dik tutar. Hazırlayan: Ekin.",
      "Model hangi malzemeden yapılmış?",
      "Etiket adı, görevi ve hazırlayan kişiyi veriyor"
    ],
    "7": [
      "g2-invent-small-and-large-fit-zor-test-2.svg",
      "Aynı raf, iki düzen. A: Geniş kutu: Rafın dışına taşıyor. B: Dar kutu: Tamamı rafa sığıyor.",
      "B; dar kutunun tamamının rafa sığdığı yazıyor.",
      "A fazla geniş ve rafın dışına taşıyor"
    ],
    "9": [
      "g2-invent-left-right-sticker-plan-zor-test-2.svg",
      "Etiket yerleştirme notları. 1: Üst çekmeceye kâğıt yaz. 2: Alt çekmeceye kalem yaz.",
      "Üste kâğıt, alta kalem etiketi yapıştırır.",
      "Birinci not üst çekmece için “kâğıt”, ikinci not alt çekmece için “kalem” diyor"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-turkce-mucit-cocuk-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} invention sketches and test notes are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-invent-pocket-increase.svg','g2-invent-tag-loops.svg','g2-april-show-start-or-wait.svg','g2-april-three-pictures-only-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=turkce&konu=mucit-cocuk&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
