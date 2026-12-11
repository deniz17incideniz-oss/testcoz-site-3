import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const medium = [
  ['bir kitap kutusu','Kitap paylaşmak, bir mahallede okuma seçeneklerini çoğaltır.'],
  ['Yağmur hafifleyince','Duraktan çıktı.'],
  ['taş gibi sert','Toprağın çok sıkışmış olduğunu'],
  ['aynı ağaca bakarak','Bir Göl Kıyısında Baharın İzleri','spring-sketches','ilk çizimde çıplak'],
  ['Sınıf geziyi salıya aldı','Müzede fotoğraf çekilebilir mi?','museum-visit','Çantalar: Dolaplara'],
  ['nota kâğıtları havaya uçtu','Rüzgârın nota kâğıtlarını uçurması'],
  ['yorulunca oturabileceği','Çamlık yolu; yol üzerinde banklar var.','two-trails','çamlık yolunda, yol boyunca iki bank'],
  ['Panodaki boş yer küçüktü','Manzarayı, boş yere sığacak boyutta yeniden çizdi.'],
  ['Yakındaki iki kişi başını kaldırdı','Konuşmak yerine resmi parmağıyla göstermesi'],
  ['Her gün gözlemini tek satıra yazdı','Ekin üç sabah gözlem yaptı ve kuş görmediği günü de kaydetti.','bird-journal','Salı: Kuş görülmedi'],
];

const easy = [
  ['mavi suluğu','Tahta sıranın altında','lost-items','Mavi suluk tahta sıranın altında'],
  ['iki dilim ekmek','Sandviçi beslenme çantasına yerleştirdi.'],
  ['camda yağmur damlaları','Sınıftaki minderlerin yanına','weather-plan','Yağmur yağarsa: Sınıftaki minderlerde'],
  ['önünde boş yer bıraktı','A masası','desk-compare','ortada boş bir çalışma alanı'],
  ['iki serçe yemlikten','Balkondaki Kuş Misafirleri'],
  ['İyi ki doğdun','Babasının doğum gününü kutlamak'],
  ['çantasına resim defterini koydu','Boya kalemi','club-bag','Resim defteri ve boya kalemi'],
  ['üç portakal çıkardı','Yanında zaten portakal olduğunu göstermek'],
  ['şişeyi sıranın yanında','Su şişesinin rengi'],
  ['ipi tutup koştu','Melis ve arkadaşı birlikte çalışarak uçurtmayı uçurdu.'],
];

const hard = [
  ['kuru olduğu varsayımını','Salı sabahı toprağın nemli olarak kaydedilmesi','seedling-observations','Yapraklar sarkık · Toprak nemli'],
  ['duvar gazetesi','Arda çalışmaları aynı anda, İpek ise farklı haftalarda sergilemek istiyor.'],
  ['Cuma günkü kayda dayanarak','Levha artık yerinde değil ama yolun önündeki engel duruyor.','fountain-check','Çeşmenin suyu: Deneme yapılmadı'],
  ['balıkçılara karanlıkta','Seda, dedesinden geçmişini öğrendiği feneri hikâyesiyle birlikte sergiledi.'],
  ['omuzlarım bayram etti','Çantayı bırakınca omuzlarındaki yükten kurtulup rahatladı.'],
  ['boş kavanozları','Artık kullanılmayan eşyalar başka bir amaçla değerlendirilebilir.','notebook-stages','Küçük not defterleri'],
  ['bulduğu bir mektup','Kahramanı yola çıkmaya ne yöneltti?'],
  ['iki kutuyu sık sık karıştırıyordu','II - III - I - IV'],
  ['bahçe planını güncelledi','Var olan oyun alanlarını koruyup farklı bir seçeneğe yer verdi.','yard-before-after','Sessiz masa oyunları köşesi'],
  ['iki kopya aynı park çizimini','Verilen açıklama, izleyicinin dikkatini belli bir ayrıntıya yöneltebilir.','caption-comparison','Yağmurdan sonra tek salıncak'],
];
for (const [difficulty, expected] of [['kolay', easy], ['orta', medium], ['zor', hard]]) {
  test(`all ten ${difficulty} reading passages, answers and evidence appear on a narrow screen`, async ({ page }) => {
    const slug = `4-sinif-turkce-okuma-anlama-${difficulty}-test-1`;
    const model = tests.find(t => t.slug === slug);
    expect(model.questions.map(q => q.id)).toEqual(expected.map((_, i) => `${slug}-soru-${i+1}`));
    await page.route('https://**/*', r => r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const [clue,answer,asset,altFragment] = expected[i];
      expect(q.choices[q.correctAnswer]).toBe(answer);
      expect(new Set(q.choices).size).toBe(4);
      await expect(page.locator('#questionArea')).toContainText(clue);
      if (asset) {
        const pic = page.locator('#questionArea img.question-image');
        expect(q.imageAlt).toContain(altFragment);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect(pic).toHaveAttribute('src', 'images/tests/g4-reading-evidence-' + asset + '.svg');
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const size = await pic.boundingBox();
        expect(size.width).toBeGreaterThan(230);
        expect(size.x).toBeGreaterThanOrEqual(0);
        expect(size.x + size.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path: process.env.TESTCOZ_REVIEW_SHOTS + '/reading-' + asset + '.png'});
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.locator(`[data-choice="${(q.correctAnswer+1)%4}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const reviews = page.locator('.wrong-item');
    await expect(reviews).toHaveCount(expected.length);
    for (const [i,q] of model.questions.entries()) {
      await expect(reviews.nth(i)).toContainText(q.explanation);
      await expect(reviews.nth(i)).toContainText(expected[i][1]);
      if (expected[i][2]) await expect(reviews.nth(i).locator('.question-image')).toHaveAttribute('alt', q.imageAlt);
    }
  });
}

test('Illustrated reading worksheets retain all complementary clues', async ({page}) => {
  for(const [level, expected] of [['kolay', easy], ['orta', medium], ['zor', hard]]) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=turkce&konu=okuma-anlama&zorluk=' + level + '&test=1');
    await expect(page.locator('#printButton')).toBeEnabled();
    const pics = page.locator('#questions img[src*="g4-reading-evidence-"]');
    const rows = expected.filter(row => row[2]);
    await expect(pics).toHaveCount(rows.length);
    for (const [i,pic] of (await pics.all()).entries()) {
      await pic.scrollIntoViewIfNeeded();
      expect(new URL(await pic.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-reading-evidence-' + rows[i][2] + '.svg');
      expect(await pic.getAttribute('alt')).toContain(rows[i][3]);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
