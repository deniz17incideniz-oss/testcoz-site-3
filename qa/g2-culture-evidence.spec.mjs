import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "1": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-kolay-test-1-soru-2.svg",
      "Solda ahizesi ve kıvrımlı kablosu görülen kablolu telefon, sağda ekranı olan cep telefonu var.",
      "Bir kişiyle uzaktan sesli konuşmak",
      "Kablolu telefon ve cep telefonu farklı görünüyor"
    ],
    "3": [
      "g2-culture-source-log.svg",
      "Araştırma kartında Jale İnan nerede çalıştı sorusu ve Side’de kazı yaptı yanıtı yazıyor. Kaynağım satırı boş.",
      "Bilgiyi aldığı sayfanın ya da kaynağın adını",
      "Kaynağın adını yazmak, bilgiyi yeniden bulmayı ve kontrol etmeyi sağlar"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-kolay-test-1-soru-5.svg",
      "Pano: Resim sergisinde resimler inceleniyor, çocuk korosunda canlı şarkılar dinleniyor, öykü okumasında bir öykü dinleniyor.",
      "Çocuk korosu",
      "Koroda bir grup şarkı söylüyor"
    ],
    "5": [
      "g2-culture-sound-storage.svg",
      "Kasetli çalar kaydı kasetten, dijital çalar kaydı dosyadan oynatıyor. İkisi de kayıtlı sesi çalıyor.",
      "Sesin saklandığı yer",
      "İki örnek de kaydedilmiş sesi çalabiliyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-kolay-test-1-soru-8.svg",
      "Müze saatleri açılış ve kapanışı, defter listesi kalem ve kâğıdı, salon planı giriş ve çıkışı, araştırma özeti çalışmanın konusunu gösteriyor.",
      "Araştırma özeti",
      "Araştırma özeti, bilim insanının çalışmasının konusunu anlatır"
    ],
    "8": [
      "g2-culture-poster-pattern.svg",
      "Afişin kenarında soldan sağa üçgen, daire, üçgen, daire ve soru işareti görülüyor.",
      "Üçgen",
      "Sıra üçgen, daire diye tekrar ediyor"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-kolay-test-1-soru-10.svg",
      "A kaydında kâğıda renklerle ev çizildiği, B kaydında ritim tutulup ezgi söylendiği yazıyor.",
      "A resim, B müzik",
      "A’da renklerle bir görünüm çiziliyor; bu resim çalışması"
    ]
  },
  "orta": {
    "1": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-2.svg",
      "A solda kablo ve fişi olan prizli masa lambası. B sağda pil işareti olan pilli masa lambası. İki lamba da ışık veriyor.",
      "İkisi de aydınlatıyor; A prizli, B pilli.",
      "Her iki lambada da ışık çizilmiş"
    ],
    "3": [
      "g2-culture-science-source.svg",
      "A okul panosu bilim gününü cuma saat 14.00 olarak veriyor. B Nobel açıklaması Aziz Sancar’ın DNA onarımını araştırdığını söylüyor.",
      "B kaydını; Sancar’ın araştırma konusunu veriyor.",
      "B’de Sancar’ın DNA onarımı üzerine çalıştığı yazıyor"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-5.svg",
      "Ada davul duyup neşeli, Mert davul duyup heyecanlı hissetmiş.",
      "İkisi de davul duymuş ama hisleri aynı değil.",
      "Her iki çocuk da davulu duymuş"
    ],
    "5": [
      "g2-culture-camera-comparison.svg",
      "A filmli makine fotoğraf çeker ve filme kaydeder. B dijital makine fotoğraf çeker ve belleğe kaydeder.",
      "Fotoğraf çekme amacı aynı, kaydın tutulduğu yer değişmiş.",
      "Her iki araç da fotoğraf çekiyor"
    ],
    "6": [
      "g2-culture-remote-trend.svg",
      "İlk kumandada 12, sonraki kumandada 8, son örnekte 5 düğme var. Üç örnekte de ses açılabiliyor.",
      "Daha az düğmeyle de ses açılabilen bir kumanda yapılabilir.",
      "Kartta düğme sayısı düşüyor ama sesi açma işi sürüyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-8.svg",
      "Defter kapağında üç yaprak işareti var. Ortadaki yaprak, sağdaki ve soldakinden daha büyük.",
      "Bir yaprak işareti diğer ikisinden büyük.",
      "Çizimde ortadaki yaprak işareti daha büyük"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-10.svg",
      "A bir duvar resmi gördüğünü, B oyun parkı girişinde olduğunu, C ise oyun parkı girişinde bir duvar resmi gördüğünü söylüyor.",
      "C etiketi",
      "C, duvar resminin oyun parkı girişinde olduğunu söylüyor"
    ]
  },
  "zor": {
    "1": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-2.svg",
      "A solda iki yuvarlak düğmeli radyo, B sağda FM yazılı ekranı olan radyo. İkisinin de sol yanında çizgili hoparlör ızgarası var.",
      "Kumanda biçimi değişmiş; ikisinin de hoparlör ızgarası var.",
      "A’da ayar için düğmeler, B’de ekran görülüyor"
    ],
    "3": [
      "g2-culture-ebru-transfer.svg",
      "Soldaki su kabında mavi dalga deseni var. Ok soldan sağa gidiyor. Sağdaki kâğıtta benzer dalga deseni var.",
      "Suda oluşturulan desen kâğıda aktarıldı.",
      "Okun yönü sudan kâğıda"
    ],
    "4": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-5.svg",
      "Üniversite özeti: Jale İnan Side’de kazı yürüttü. Gezi kartı: Buluşma: salı, saat 10.00.",
      "Side’de kazı yürüttü; kaynak üniversitenin çalışma özeti.",
      "Üniversite kaydı kazıyı kimin yürüttüğünü, gezi kartı ziyaret zamanını anlatıyor"
    ],
    "7": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-8.svg",
      "Uzun çizgi uzun vuruş, kısa çizgi kısa vuruş. A soldan sağa kısa, kısa, uzun, kısa; B uzun, kısa, uzun, kısa.",
      "İkinci, üçüncü ve dördüncü",
      "A kısa, kısa, uzun, kısa; B uzun, kısa, uzun, kısa"
    ],
    "9": [
      "2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-10.svg",
      "A • Öykü saati: Herkesi bekliyoruz. B • Öykü saati: Kütüphane çocuk salonu Cuma, 14.00.",
      "B; etkinlik adı, yer ve zaman veriliyor.",
      "A yalnız etkinlik adını veriyor"
    ]
  },
  "zor-test-2": {
    "1": [
      "g2-culture-sewing-change-zor-test-2.svg",
      "A • Ayak pedallı: Ayak gücüyle çalışır. Kumaş diker. B • Elektrikli: Elektrikle çalışır. Kumaş diker.",
      "İkisi de kumaş dikiyor; A ayak gücüyle, B elektrikle çalışıyor.",
      "İki modelin görev satırında kumaş dikmek yazıyor"
    ],
    "3": [
      "g2-culture-side-evidence-zor-test-2.svg",
      "A • Ziyaret afişi: Side’de sergi bugün açık. B • Üniversite özeti: Side’de kazıyı Jale İnan yürüttü.",
      "Üniversite özeti: Side’de kazıyı Jale İnan yürüttü.",
      "Üniversite özeti yer ve yönetici bilgisini birlikte veriyor"
    ],
    "4": [
      "g2-culture-leaf-label-zor-test-2.svg",
      "Solda küçük, ortada büyük, sağda küçük yaprak baskısı görülüyor.",
      "Ortadaki yaprak daha büyük, iki yanında küçük yapraklar var.",
      "Çizimde üç yaprak işareti var"
    ],
    "7": [
      "g2-culture-lens-observation-zor-test-2.svg",
      "Bugün görülen: Bu yaprak daha büyük göründü. Yarın denenecek: Başka yapraklar incelenecek.",
      "‘Bu yaprak mercek altında daha büyük göründü’ gözlem; ‘ötekiler de öyle görünebilir’ tahmin.",
      "Denenen yaprakla ilgili görülen şey gözlemdir"
    ],
    "8": [
      "g2-culture-sound-evidence-zor-test-2.svg",
      "A notu: Perde açılırken zil sesi duydum. B notu: Perde açılırken zil çalabilir.",
      "A gözlem, B olasılık.",
      "A yazarı bir zil sesi duyduğunu belirtmiş"
    ],
    "9": [
      "g2-culture-art-place-pairs-zor-test-2.svg",
      "A • Park: Duvar resmi gördüm. B • Okul salonu: Koro dinledim. C • Durak: Otobüsü bekledim.",
      "A ve B",
      "A’da park ve duvar resmi; B’de okul salonu ve koro birlikte yazılmış"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `2-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} science records, technology and arts diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g2-culture-sound-storage.svg','g2-culture-poster-pattern.svg','g2-culture-science-source.svg','g2-culture-sewing-change-zor-test-2.svg','g2-culture-ebru-transfer.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=2&ders=hayat-bilgisi&konu=bilim-teknoloji-ve-sanat&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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

test('Grade 3 habitat correction uses the actual effect of observing at a distance', async ({page}) => {
  const model = tests.find(t => t.slug === '3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1');
  const target = model.questions[5];
  expect(target.id).toBe('3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1-soru-6');
  expect(target.choices[target.correctAnswer]).toBe('Patikada durup uzaktan bakarak.');
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    if (i === 5) await expect(page.locator('#questionArea')).toContainText('yuvaya girip çıkan kuşları');
    await page.locator(`[data-choice="${i===5 ? (q.correctAnswer+1)%q.choices.length : q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const item=page.locator('.wrong-item');
  await expect(item).toHaveCount(1);
  await expect(item.locator('.val-correct')).toHaveText('Patikada durup uzaktan bakarak.');
  await expect(item).toContainText('yaşam alanını olduğu gibi bırakır');
  await expect(item).not.toContainText('atıkların yeniden değerlendirilmesi');
});
