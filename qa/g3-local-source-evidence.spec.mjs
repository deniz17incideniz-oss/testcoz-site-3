import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-place-fountain-route.svg",
      "Solda Giriş, sağda Seyir yeri var. A adlı üst yol çimden, B adlı alt yol yürüyüş yolundan geçiyor. Ortada çeşme var. Not: Çime basmadan seyir yerine gidin.",
      "B; çime girmeyen yürüyüş yolu",
      "A ve B aynı seyir yerine gider"
    ],
    "3": [
      "g3-place-constitution-source.svg",
      "A: Anayasa, Madde 1: Devletin şekli B: Müze duyurusu: Çalışma saatleri C: Gezi defteri: Çeşme gözlemi",
      "A; Anayasa’nın birinci maddesi",
      "Anayasa’nın birinci maddesi Türkiye Devleti’nin bir cumhuriyet olduğunu söyler"
    ],
    "8": [
      "g3-place-shared-ceremony.svg",
      "Birinci okul: Şarkıları hazırladı. İkinci okul: Sahne çizimlerini hazırladı. Ortak program: Şarkılarla çizimler birlikte.",
      "İki okul birlikte daha zengin bir kutlama programı hazırladı.",
      "Bir okul şarkı, diğeri sahne çizimleri hazırladı"
    ]
  },
  "orta": {
    "0": [
      "g3-place-bird-observation.svg",
      "Sazlık kıyısı: Kuş yuvaları var. İşaretli gözlem noktası: Kıyı uzakta ama görülebiliyor.",
      "İşaretli uzaktaki noktadan dürbünle bakmak",
      "Dürbün uzak noktadaki kuşların görülmesini sağlar"
    ],
    "1": [
      "3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-2.svg",
      "A: Türkiye bir cumhuriyettir. Kaynak: Yazılmamış B: Türkiye bir cumhuriyettir. Kaynak: Anayasa, Madde 1",
      "B; bilgiye hangi maddeden ulaşıldığını da gösteriyor.",
      "İki not da cumhuriyet diyor"
    ],
    "2": [
      "g3-place-assembly-records.svg",
      "1920 dosyası: Meclis’in açılış günü 1923 dosyası: Cumhuriyet’in ilanı oturumu Bu yılın panosu: Okul töreninin programı",
      "1923 dosyasından 29 Ekim Meclis tutanağını",
      "Tutanak hem olayın gerçekleştiği güne hem de Cumhuriyet’in ilanına ait"
    ],
    "5": [
      "g3-place-literacy-timeline.svg",
      "1928: Yeni Türk harfleri kabul edildi. 1 Ocak 1929: Millet Mekteplerinde dersler başladı.",
      "Yeni harflerin kabulünü, onları öğretmek için düzenlenen dersler izledi.",
      "Şeritte önce 1928’de yeni harflerin kabulü, sonra 1929’da Millet Mekteplerinde derslerin başlaması yer alıyor"
    ],
    "9": [
      "3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-orta-test-1-soru-10.svg",
      "Müze: Taş esere dokunmadan bak. Koru: Fidanların arasına girmeden bak.",
      "Görülmeye değer yeri korurken ziyaretçilerin onu incelemesini sağlamak",
      "Müze levhası esere dokunmadan incelemeyi, koru levhası fidanlara basmadan bakmayı ister"
    ]
  },
  "zor": {
    "1": [
      "3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-2.svg",
      "A • Eski yol krokisi: Yol, köyden pazara uzanıyor. B • Onarım kaydı: Kemer, köyün pazar yolu üzerinde. C • Güncel giriş bileti: Müze bugün saat 10.00’da açılıyor.",
      "A ve B",
      "A eski yolun hangi yönde ilerlediğini gösterir"
    ],
    "5": [
      "g3-place-teaching-records.svg",
      "Millet Mektepleri: Yetişkinler için dersler açıldı. Başöğretmenlik: Atatürk Başöğretmenliği üstlendi.",
      "Yeni harflerin öğrenilmesi için kurs verilmiş ve öğretmenin anlatması da önemsenmiş.",
      "Kursların açılması bir öğrenme yeri sağladı"
    ],
    "7": [
      "3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-1-soru-8.svg",
      "A • Hazırlık: İlk ilçe 3 kutu kitap hazırladı. B • Taşıma: İkinci ilçe aracı sağladı. C • Teslim: Okul 3 kutunun da geldiğini yazdı.",
      "A, B ve C",
      "A kitapların hazırlandığını, B taşıma işini başka bir ilçenin üstlendiğini gösterir"
    ]
  },
  "zor-test-2": {
    "0": [
      "g3-place-inn-access-zor-test-2.svg",
      "A • Ön avlu: Açık; girişte basamak var. B • Taş bahçe: Düz; koruma için kapalı. C • Yan giriş: Açık; girişte rampa var.",
      "C yolu",
      "A açık ama basamaklı"
    ],
    "2": [
      "g3-place-source-date-zor-test-2.svg",
      "A • Meclis tutanağı: 29 Ekim 1923 oturumu B • Okul afişi: Bu yılın kutlaması C • Arşiv notu: 23 Nisan 1920: Meclis açıldı.",
      "A kartı",
      "A, Cumhuriyet’in ilan edildiği güne ait olan Meclis tutanağıdır"
    ],
    "4": [
      "3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-2-soru-5.svg",
      "A • Arşiv: Onarım yılı: 1931 B • Bugünkü duyuru: Yaya geçişi açık. C • Gezi fotoğrafı: Köprünün taş kemeri görünüyor.",
      "A ve B",
      "A geçmişteki onarım yılını verir"
    ],
    "6": [
      "g3-place-two-towns-zor-test-2.svg",
      "Dere ekibi: Kutular var, araç yok. Çam ekibi: Araç var, kutu yok.",
      "Dere ekibi paketler; Çam ekibi taşır.",
      "Dere ekibinin kutuları var ama aracı yok"
    ],
    "7": [
      "g3-place-stone-observations-zor-test-2.svg",
      "Çizgiden önce • 12 kişi: Taş alana 7 kişi girdi. Çizgiden sonra • 12 kişi: Taş alana 2 kişi girdi.",
      "Gözlenen gruplarda taş alana giren kişi sayısı azaldı.",
      "İki grupta da toplam 12 kişi vardı"
    ],
    "8": [
      "g3-place-blackboard-evidence-zor-test-2.svg",
      "A: Bir okul gezisinde öğrenciler. B: Atatürk kara tahta önünde yeni Türk harflerini tanıtıyor. C: Bir müzede eski bir taş eser.",
      "B kartı",
      "B’de Atatürk’ün kara tahta başında yeni harfleri göstermesi var"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} local heritage and history sources diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-place-fountain-route.svg','g3-place-constitution-source.svg','g3-place-literacy-timeline.svg','g3-place-inn-access-zor-test-2.svg','3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-zor-test-2-soru-5.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=yasadigim-yer-ve-ulkem&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
