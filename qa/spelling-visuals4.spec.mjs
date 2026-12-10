import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["map", "A parkın tam adını", "Güneş Parkı", "yer adının bir parçası"]],
    [2, ["start", "İki satırlık günlükte ilk satır “Sabah çantamı hazırladım", "s yerine S yazılmalı.", "yeni cümlenin ilk kelimesidir"]],
    [4, ["holiday", "Okul panosundaki afişte “cumhuriyet bayramı” yazıyor", "Cumhuriyet Bayramı", "adı belli bir bayramdan"]],
  ]),
  orta: new Map([
    [0, ["destination", "Gezi biletinde Nereye? kutusunda Edirne yazıyor", "Edirne’ye", "şehir adından kesme işaretiyle ayrılır"]],
    [3, ["time", "Örnek programda Film: 14", "14.30’da", "15.00 sergiye aittir"]],
    [6, ["ordinal", "Yarışma çizelgesinde Elif 1", "2’nci", "ayrıca sıra noktası koymayız"]],
  ]),
  zor: new Map([
    [3, ["two-edits", "Editör tablosunda A satırında “İzmirden” yerine “İzmir’den”, B satırında “Yağmur İlkokulu’na” yerine “Yağmur İlkokuluna” yazılmış", "A şehir adı, B kurum adıdır.", "kurum adlarına gelen ekler kesmeyle ayrılmaz"]],
    [7, ["poster", "Afiş taslağı: “kulübümüz geziye çıkıyor", "Kulübümüz saat 09.00’da Eskişehir’e gidiyor.", "Taslaktaki 09.00"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`spelling ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-turkce-yazim-kurallari-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-spelling-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-spelling-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable spelling worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=turkce&konu=yazim-kurallari&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-spelling-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /güneş parkı/);
  await expect(diagrams.last()).toHaveAttribute('alt', /cumhuriyet bayramı/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
