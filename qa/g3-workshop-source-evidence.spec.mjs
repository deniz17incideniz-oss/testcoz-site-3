import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  "kolay": {
    "0": [
      "g3-workshop-yard-temperature.svg",
      "Aynı yerde ölçülen sıcaklık sabah 08.00’de 12 °C; öğlen 12.00’de 19 °C.",
      "Öğlen sıcaklık sabaha göre daha yüksekti.",
      "Sabah 12 °C, öğlen 19 °C ölçülmüş"
    ],
    "3": [
      "g3-workshop-book-finder.svg",
      "A: Basılı liste, her kategori için raf numarasını veriyor. B: Arama ekranı, her kitap için raf numarasını veriyor.",
      "B; kitap arama ekranı",
      "A kategorinin rafını gösterir"
    ],
    "8": [
      "g3-workshop-artist-catalog.svg",
      "A • Pera Müzesi koleksiyonu: Osman Hamdi Bey Kaplumbağa Terbiyecisi, tablo B • Gezi programı: Sınıf müzeye saat 11.00’de varır. C • Müze planı: Giriş katta bilet gişesi var.",
      "A kartı",
      "A, müzenin koleksiyon kaydıdır: sanatçıyı, eserin adını ve tablo olduğunu gösterir"
    ]
  },
  "orta": {
    "1": [
      "3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-2.svg",
      "Hepsine 5 damla su döküldü:  A örtüsünün altı: 3 damla görüldü. B örtüsünün altı: 1 damla görüldü. C örtüsünün altı: Damla görülmedi.",
      "C örtüsü",
      "Üç örtüye de aynı miktarda su dökülmüş"
    ],
    "6": [
      "g3-workshop-art-source-date.svg",
      "A • Okul sergisi afişi: Sergi açılışı: 3 Mayıs B • Pera Müzesi koleksiyonu: Kaplumbağa Terbiyecisi Tablonun yapım yılı: 1906 C • Davetiye: Katılım bildirimi: 28 Nisan",
      "B; müzenin koleksiyon kartı",
      "B’de eserin adı ve yapıldığı yıl bulunur"
    ],
    "9": [
      "3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-orta-test-1-soru-10.svg",
      "A • Duvar ilanı: Değişiklikte yeniden basılır. B • Okul girişindeki ekran: Görevli gün içinde değiştirebilir. C • Okul gazetesi: Sonraki sayı haftaya.",
      "B; görevlinin güncelleyebildiği ekran",
      "A yeniden basılıp asılmalı, C sonraki sayıda değişebilir"
    ]
  },
  "zor": {
    "1": [
      "3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-2.svg",
      "Kurutma süreleri: A, 7 dakika; B, 4 dakika. Her kutu 1 dakikayı gösterir.",
      "B, A’dan 3 dakika daha hızlı kuruttu.",
      "A 7, B 4 dakika sürdü"
    ],
    "5": [
      "g3-workshop-drama-caption.svg",
      "A • Işık: Sahneyi aydınlatır. B • Hoparlör: Kaydı daha yüksek sesle verir. C • Ekran: Konuşulan sözleri yazıyla gösterir.",
      "C; konuşma sırasına uygun metni ekranda göstermek",
      "Konuşma sırasına göre sözleri ekranda okumak, ses duymadan da metni takip etmeyi sağlar"
    ],
    "7": [
      "3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-zor-test-1-soru-8.svg",
      "A • İstanbul Modern eser kaydı: Sargas Denizi, yağlıboya tablo B • Ziyaret duyurusu: Gişe, açılışta bilet verir. C • Müzenin sanatçı notu: Soyut resmin tanınmış isimlerinden.",
      "A ve C; eser bilgisiyle sanatçının çalışma alanını birleştirir.",
      "A’da sanatçının bir tablosu, C’de soyut resimdeki yeri anlatılır"
    ]
  },
  "zor-test-2": {
    "1": [
      "g3-workshop-notice-versions-zor-test-2.svg",
      "A • Tek duyuru ekranı: Yalnız yeni duyuruyu gösterir. B • Duyuru geçmişi: Yeni ve eski duyurular, saatli C • Geçen ayın basılı bülteni: Bugünkü değişiklik yok.",
      "B aracı",
      "B’de yeni duyuru ve saatleriyle eski duyurular var"
    ],
    "3": [
      "g3-workshop-reading-room-zor-test-2.svg",
      "A • 12 öğrenci: 8 öğrenci yazıyı okuyabildi. B • 12 öğrenci: 11 öğrenci yazıyı okuyabildi.",
      "A’da 8, B’de 11 kişi yazıyı okuyabilmiş.",
      "Her denemede 12 öğrenci vardı"
    ],
    "4": [
      "g3-workshop-art-and-visit-zor-test-2.svg",
      "A • Gezi notu: Müzeye giden duraklar B • Koleksiyon notu: Sargas Denizi: Tuval ve yağlıboya C • Sınıf davetiyesi: Okul sergisinin tarihi",
      "B, sonra A",
      "B eserin tekniğini açıklayan koleksiyon notu; A ulaşım bilgisini veren gezi notudur"
    ],
    "6": [
      "g3-workshop-soil-time-zor-test-2.svg",
      "A saksısı: Toprak nemli. B saksısı: Toprak kuru.",
      "Sabah B toprağı A’dan daha kuru gözlendi; sulamadan önce tekrar bakılabilir.",
      "Kartlar sabahın durumunu anlatıyor: A nemli, B kuru"
    ],
    "8": [
      "g3-workshop-remote-exhibit-zor-test-2.svg",
      "A • Paylaşım notu: Sergi videosu ailelere iletildi. B • Salon planı: Sergide dört masa vardı. C • Ailelerden yanıt: Üç aile videoyu izlediğini yazdı.",
      "A ve C",
      "A gösterinin kaydedilip paylaşıldığını, C bazı ailelerin kaydı izlediğini söylediğini gösterir"
    ],
    "9": [
      "g3-workshop-worksheet-access-zor-test-2.svg",
      "A • Büyük yazı: Metin iri harflerle görülür. B • Sesli okuma: Metin dinlenebilir. C • Süsleme: Yalnız kenarlık değişir.",
      "A ve B",
      "A, ses olmadan okunabilen büyük bir yazı verir"
    ]
  }
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} science, technology and art sources diagrams are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (['g3-workshop-yard-temperature.svg','g3-workshop-art-source-date.svg','g3-workshop-drama-caption.svg','g3-workshop-worksheet-access-zor-test-2.svg'].includes(name)) {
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
    await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=bilim-teknoloji-ve-sanat&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
