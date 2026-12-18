import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["parts", "C oku ampule", "C", "Pil enerji sağlar"]],
    [1, ["cable-role", "pil ile ampul arasında", "Devrede parçaları birbirine bağlayarak akım için yol oluşturmak", "yolun bir bölümünü"]],
    [2, ["switch", "iki uç birbirine değiyor", "Yalnız B", "ampulden geçen kesintisiz bir yol"]],
    [4, ["gap", "B ucu ile P arasında", "P ile B", "pilin eksi ucuna dönebilmesi"]],
    [5, ["switch-order", "yeniden açık", "Sönük, yanık, sönük", "yol tamamlanır"]],
    [7, ["loose-connection", "K’de kablo ile ampul yuvası arasında boşluk", "K", "yol yalnız K’de kopuk"]],
  ]),
  orta: new Map([
    [0, ["source", "pil yok", "A’da ampule elektrik enerjisi sağlayan pil bulunduğu için.", "Kapalı yol tek başına yetmez"]],
    [1, ["lamp-contacts", "R’de kablolardan biri A ucunda", "Yalnız P", "B ucu boşta"]],
    [3, ["materials", "kuru plastik şeritle yanmamış", "Alüminyum akımı geçirir, kuru plastik geçirmez.", "o şeritten akım geçmiştir"]],
    [4, ["battery-comparison", "Pil farklı, ampul aynı", "A", "B’de ampul de değiştiği için"]],
    [6, ["two-switches", "L anahtarı kapalı", "Yalnız K’yi kapatmak", "hem K’den hem L’den geçer"]],
    [7, ["switch-observations", "ampul yeniden yanıyor", "Bu devrede anahtar yeniden kapanınca ampul yine yanmıştır.", "kalıcı bir arıza"]],
  ]),
  zor: new Map([
    [0, ["branch-switches", "Üst kolda K anahtarı açık", "Yalnız B", "alt kolun yolunu kesmez"]],
    [2, ["wire-swap-record", "K tekrar takıldığında", "K takıldığında bağlantı tamamlanmıyor olabilir.", "arızanın yeri henüz kesinleşmemiştir"]],
    [3, ["diagnose", "Q pili ve B ampulü", "Q pili bu devre için yeterli enerji veremiyor olabilir.", "yalnızca pil değişiyor"]],
    [5, ["hidden-break", "bağlantı gevşek ve iki uç değmiyor", "L, çünkü kablo uçları ayrı.", "L’de anahtar kapalı olduğu hâlde devrenin başka bir yerinde boşluk var"]],
    [7, ["fair", "K: Alüminyum, 4 cm, P", "K ve L", "Yalnız malzeme değiştiği için"]],
    [8, ["paired-circuit-plans", "Ampul değişiyor, pil ve kablo aynı", "A, çünkü yalnız ampul değişiyor.", "A planında pil ve kablo aynı tutulur"]],
  ]),
  'zor-test-2': new Map([
    [0, ["return-gap-zor-test-2", "kablo arasında boşluk", "Ampulün sağ ucu ile pile dönen kablonun ucu arasındaki boşluk", "pilin öteki ucuna dönen yolu"]],
    [6, ["repeat-result-zor-test-2", "uçlar ayrık, ampul sönük", "Ampulün yanması temasın kurulup kesilmesiyle birlikte değişmiştir.", "ikinci ve dördüncü gözlemde ışık yok"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  const slugEnd = level === "zor-test-2" ? level : level + "-test-1";
  test(`electric circuits ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-basit-elektrik-devreleri-${slugEnd}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-circuit-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-circuit-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable electricity worksheets show all diagrams with matching alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=basit-elektrik-devreleri&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-circuit-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-circuit-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
