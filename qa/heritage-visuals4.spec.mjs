import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["weaving", "Sergi kartı A’da yan yana renkli iplik ruloları ve baklava desenli bir kilim var. Kart B’de bir tepsi ve hamur parçaları var.", "A; iplik ve kilim birlikte gösterilmiş.", "B’deki hamur ve tepsi"]],
    [2, ["timeline", "Üç örnek aile kaydı karışık verilmiş", "B, C, A", "En küçük yıl 1972"]],
    [4, ["rule", "Sergi tabelasında “Camın içindeki eski deftere dokunma. Okumak için masadaki kopyayı kullan.” yazıyor.", "Masadaki kopyayı açmak", "kopya okumak için bırakılmıştır"]],
  ]),
  orta: new Map([
    [0, ["source", "İki örnek kaynak", "O günden bir fotoğraf veya etkinlik haberi bulup iki kaynakla karşılaştırmalı.", "Davetiye planı, anlatı bir kişinin"]],
    [3, ["practice", "Üç aktarım kartı", "B ve C", "uygulamalı aktarımı tek başına göstermez"]],
    [6, ["damage", "Eski kumaş çiziminde yırtık sağ kenarda; bir ok doğrudan kumaşın üzerine güneş ışığı geldiğini gösteriyor.", "Yırtığın yerini ve güneş ışığını not etmeli; kumaşa dokunmamalı.", "sağ kenarda yırtık"]],
  ]),
  zor: new Map([
    [3, ["accounts", "İki örnek aile anlatısı", "Komşularla yüz yüze bayramlaşmak", "yalnız bir aileye aittir"]],
    [7, ["evidence", "Örnek sergi kayıtları", "L; hem yıl hem satış kayıtta var.", "1965 tarihi ve satış birlikte"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`heritage ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-kultur-ve-miras-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-heritage-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-heritage-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable heritage worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=kultur-ve-miras&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-heritage-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /baklava desenli bir kilim/);
  await expect(diagrams.last()).toHaveAttribute('alt', /masadaki kopyayı kullan/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
