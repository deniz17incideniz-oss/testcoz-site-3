import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["interests", "İki kesişen daire var", "Kitap okuma", "ortadaki kesişimi"]],
    [2, ["portfolio", "Lina’nın kartında okuma için “önce heceleyerek, şimdi akıcı” yazıyor", "Akıcı okuma", "önce heceleyerek, şimdi akıcı okuyor"]],
    [4, ["milestones", "Yılları karışık olan üç kartta 2025: ilk kez koroda şarkı söyledi; 2023: okula başladı; 2024: ilk sınıf sunumunu yaptı yazıyor", "İlk sınıf sunumunu yaptı.", "sonraki en küçük yıl 2024"]],
  ]),
  orta: new Map([
    [0, ["listen", "Birinci konuşma kutusunda Ozan “Sunumda ilk konuşmak beni heyecanlandırıyor", "İstersen birlikte prova yapalım. Nasıl yardımcı olayım?", "kararını onun yerine vermez"]],
    [3, ["groups", "Görev panosunda maket, yazı ve sunum görevleri var", "Selin maket, Mert yazı, Zeynep sunum", "görevler eksiksiz ve tercihlere uygun"]],
    [6, ["context", "Etkinlik notunda Naz “Kendim okumak istiyorum ama yazı küçük", "Büyük yazılı ve dinlenebilir bir yönerge", "sesli anlatım Cem’e dinlemeyi sağlar"]],
  ]),
  zor: new Map([
    [3, ["feedback", "Birinci deneyimde Asya tek başına uzun metin okuyup özet yazdı; “Zorlandım” dedi", "Asya ikinci etkinlikte daha rahat ettiğini söyledi; tek nedeni belli değil.", "hem çalışma biçimi değişti"]],
    [7, ["interview", "İki tanışma kartı var", "Bir kişinin davranışı bulunduğu ortama göre değişebilir.", "tek bir ortamda görülen davranışla tanımlanamayacağını"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`people ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-birey-ve-toplum-${level}-test-1`);
    await page.route('https://**/*', r => r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const row = rows.get(i);
      if (row) {
        const [image, alt, key] = row;
        const pic = page.locator('#questionArea img.question-image');
        expect(q.choices[q.correctAnswer]).toBe(key);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', `images/tests/g4-people-${image}.svg`);
        expect(q.imageAlt).toContain(alt);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png`});
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(rows.size);
    for (const [i,[image,,key,evidence]] of [...rows.values()].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
      await expect(feedback.nth(i)).toContainText(evidence,{ignoreCase:true});
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-people-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable people worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=birey-ve-toplum&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-people-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /ortak bölümde kitap okuma/);
  await expect(diagrams.last()).toHaveAttribute('alt', /2025: ilk kez koroda/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
