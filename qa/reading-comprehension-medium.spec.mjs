import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const medium = [
  ['bir kitap kutusu','Kitap paylaşmak, bir mahallede okuma seçeneklerini çoğaltır.'],
  ['Yağmur hafifleyince','Duraktan çıktı.'],
  ['taş gibi sert','Toprağın çok sıkışmış olduğunu'],
  ['çıplak dallar','Bir Göl Kıyısında Baharın İzleri'],
  ['müze broşürünü','Müzede fotoğraf çekilebilir mi?'],
  ['nota kâğıtları havaya uçtu','Rüzgârın nota kâğıtlarını uçurması'],
  ['iki rota hazırladı','Dere rotası daha kısa, çamlık rotasında ise oturacak yer var.'],
  ['Panodaki boş yer küçüktü','Manzarayı, boş yere sığacak boyutta yeniden çizdi.'],
  ['Yakındaki iki kişi başını kaldırdı','Konuşmak yerine resmi parmağıyla göstermesi'],
  ['Salı günü hiçbir kuş görmedi','Ekin üç sabah gözlem yaptı ve kuş görmediği günü de kaydetti.'],
];

const easy = [
  ['mavi bir suluk','Tahta sıranın altında'],
  ['iki dilim ekmek','Sandviçi beslenme çantasına yerleştirdi.'],
  ['yağmur nedeniyle','Yağmur yağdığı için'],
  ['defterlerini rafa dizdi','Resim yapabileceği boş bir yer açıldı.'],
  ['iki serçe yemlikten','Balkondaki Kuş Misafirleri'],
  ['İyi ki doğdun','Babasının doğum gününü kutlamak'],
  ['okulun sanat odasında','Boya kalemlerini'],
  ['üç portakal çıkardı','Yanında zaten portakal olduğunu göstermek'],
  ['şişeyi sıranın yanında','Su şişesinin rengi'],
  ['ipi tutup koştu','Melis ve arkadaşı birlikte çalışarak uçurtmayı uçurdu.'],
];

const hard = [
  ['hâlâ nemli','Aslı’nın toprağın hâlâ nemli olduğunu fark etmesi'],
  ['duvar gazetesi','Arda çalışmaları aynı anda, İpek ise farklı haftalarda sergilemek istiyor.'],
  ['Cuma günü levha kaldırıldı','Levha kaldırılmış olsa da çeşmeye giden yol henüz açılmamıştır.'],
  ['balıkçılara karanlıkta','Seda, dedesinden geçmişini öğrendiği feneri hikâyesiyle birlikte sergiledi.'],
  ['omuzlarım bayram etti','Çantayı bırakınca omuzlarındaki yükten kurtulup rahatladı.'],
  ['küçük not defterleri','Kullanılmayan eşyalar farklı bir amaçla yeniden işe yarayabilir.'],
  ['bulduğu bir mektup','Kahramanı yola çıkmaya ne yöneltti?'],
  ['iki kutuyu sık sık karıştırıyordu','II - III - I - IV'],
  ['Top sahası ve koşu alanı','Var olan oyun alanlarını koruyup farklı bir seçeneğe yer verdi.'],
  ['tek kalan salıncak','Verilen açıklama, izleyicinin dikkatini belli bir ayrıntıya yöneltebilir.'],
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
      const [clue,answer] = expected[i];
      expect(q.choices[q.correctAnswer]).toBe(answer);
      expect(new Set(q.choices).size).toBe(4);
      await expect(page.locator('#questionArea')).toContainText(clue);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.locator(`[data-choice="${(q.correctAnswer+1)%4}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const reviews = page.locator('.wrong-item');
    await expect(reviews).toHaveCount(expected.length);
    for (const [i,q] of model.questions.entries()) {
      await expect(reviews.nth(i)).toContainText(q.explanation);
      await expect(reviews.nth(i)).toContainText(expected[i][1]);
    }
  });
}
