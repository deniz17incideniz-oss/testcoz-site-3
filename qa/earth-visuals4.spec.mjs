import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['day-night', 'A bu yarıda', 'Gündüz, gece', 'Güneş’e bakan A']],
    [1, ['rock-looks', 'açık ve koyu renkli şeritler', 'A', 'çizgiler birer şerit']],
    [2, ['crust', 'en dıştaki ince katmanı', 'A', 'Dünya’nın en dıştaki katmanıdır']],
    [4, ['weathering', 'birkaç kayaç parçası', 'Kayaç daha küçük parçalara ayrılmış.', 'Çatlaklar zamanla büyüyebilir']],
    [5, ['axle-marker', 'ortasından geçen kesik çizgiyi', 'N', 'hayalî çizgiye dönme ekseni']],
    [7, ['fossil-trace-card', 'eski bir kayaçta korunmuş', 'B', 'korunmuş bir iz']],
  ]),
  orta: new Map([
    [0, ['shadows', 'gölge daha kısa', 'Güneş gökyüzünde daha yüksekte göründü.', 'daha dik bir açıyla']],
    [1, ['rotation-two-views', 'sağdaki ışık almayan yarıda', 'Gündüzden geceye geçiş; Dünya kendi ekseninde dönüyor.', 'aydınlık taraftan karanlık tarafa']],
    [3, ['orbit', 'karşılıklı noktalarıdır', '6 ay', '3 + 3 = 6']],
    [4, ['shadow-fair-plan', 'Çubuk aynı boyda, saatler farklı', 'A', 'gölge farkının saatten mi çubuktan mı']],
    [6, ['fossil-model', 'biçiminde bir iz', 'Bir canlının kendisi olmasa da geride bıraktığı iz bulunabilir.', 'biçiminin izi kalmıştır']],
    [7, ['fossil-site-notes', 'bu gözlemde fosil izi kaydedilmedi', 'K yüzeyinde bir iz kaydedildi; L’nin incelenmeyen bölümleri hakkında kesin bilgi yok.', 'incelenmeyen bütün kısımlarda']],
  ]),
  zor: new Map([
    [0, ['shadow-record', '12.30’da 26 cm', 'Gölge önce kısaldı, sonra uzadı.', '26 cm’den 61 cm’ye']],
    [2, ['seasons-log', 'Güney istasyonunda kış', 'Mevsimler yalnız Dünya’nın Güneş’e olan uzaklığıyla açıklanır.', 'bu karşıtlığı tek başına açıklamaz']],
    [3, ['tilt', 'kuzey ucu Güneş’e doğru', 'A’da; kuzey ucu Güneş’e doğru eğiktir.', 'ışınlarını daha dik alır']],
    [5, ['water-rock-plans', 'A’da kayaç türü aynı', 'A', 'yalnız su miktarı değişiyor']],
    [7, ['rock-test', 'B kabında 7 parça', 'Hareket ettirilen kapta daha çok parçalanma gözlenmiştir.', 'B’de 7 olmuştur']],
    [8, ['surface-observations', 'küçük parça kaydedilmedi', 'A’da küçük parçalar kayda geçti, B’de bu gözlemde kayda geçmedi.', 'daha önce hiç parçalanma olmadığı']],
  ]),
  'zor-test-2': new Map([
    [1, ['museum-evidence-zor-test-2', 'eski kayaçta korunmuş ayak izi', 'K ve L', 'kendisi fosil değildir']],
    [9, ['two-motion-arrows-zor-test-2', 'geniş yörünge üstünde', 'Dönme, dolanma', 'hangi merkezin çevresinde']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  const slugEnd = level === "zor-test-2" ? level : level + "-test-1";
  test(`earth science ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-yer-kabugu-ve-dunyanin-hareketleri-${slugEnd}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-earth-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-earth-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable earth science worksheets show all diagrams with matching alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=yer-kabugu-ve-dunyanin-hareketleri&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-earth-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-earth-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
