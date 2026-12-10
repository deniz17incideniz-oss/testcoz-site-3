import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay",2,"B yolunu, çünkü basamak çıkmadan masaya ulaşıyor.","Önce iki yolun nereye ulaştığına bak: ikisi de sergi masasına gidiyor","Bahçedeki sergiye iki yol"],
  ["kolay",5,"Bahçeye.","Önce çizelgede çarşamba satırını bul","Okul etkinlik panosu"],
  ["kolay",8,"Can işi bitirince kalemi sıradaki arkadaşına vermek.","Masada üç öğrenci ama yalnızca bir mavi kalem var","Ortak çalışma masası"],
  ["kolay",10,"Köşemizi Birlikte Düzenledik","İlk çizimde köşe dağınık","Okuma köşesinde üç an"],
  ["orta",5,"12.40’ta danışmaya gitmeli.","Matara kayıp eşya olduğu için danışmaya başvurulur","Öğle arasında okul birimleri"],
  ["orta",8,"Melis’e adsız sayfayı gösterip kendi yazısıysa adını yazmasını istemeli.","Kutudaki kural, herkesin yalnızca kendi yazısını işaretlemesini ister","Sınıf dergisi katkı kutusu"],
  ["zor",5,"L planını kullanmak, çünkü her kişi bir isimsiz oy verir.","K planı bir oy koşulunu sağlar ama el kaldırırken seçim görünür","Sınıf oyunu için iki plan"],
  ["zor",10,"Ali: etiket; Mina: yerleştirme; Nil: karşılama.","Önce tek seçeneği olan Mina’yı yerleştirmeye yaz","Sergide kim ne yapabilir?"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-ben-ve-okulum-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`school evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
    await page.route('https://**/*', route => route.abort());
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
    for (const [i,q] of model.questions.entries()) {
      const n = i + 1;
      const row = expected.get(n);
      if (row) {
        expect(q.choices[q.correctAnswer]).toBe(row.key);
        expect(q.imageAlt.length).toBeGreaterThan(40);
        expect(q.image).toBe(`images/tests/${model.slug}-soru-${n}.svg`);
        const svg = readFileSync(new URL('../' + q.image, import.meta.url), 'utf8');
        expect(svg).toContain(row.title);
        expect(svg).not.toContain(row.key);
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', q.image);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const bb = await pic.boundingBox();
        expect(bb.width).toBeGreaterThan(230);
        expect(bb.x).toBeGreaterThanOrEqual(0);
        expect(bb.x + bb.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/${level}-${n}.png` });
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer + 1) % 4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(expected.size);
    for (const [i,[n,row]] of [...expected].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(row.key);
      await expect(feedback.nth(i)).toContainText(row.evidence);
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/${model.slug}-soru-${n}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('school evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=ben-ve-okulum&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 10]) {
    const pic = page.locator(`#questions img[src$="ben-ve-okulum-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /K planında/ : /öğrencilerin yapabilecekleri/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
