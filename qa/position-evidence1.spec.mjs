import AxeBuilder from '@axe-core/playwright';
import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

const sets = {
  kolay: {
    0: ['g1-position-shelf-above.svg', /bardak, kitap, silgi/, 'Kitap', 'Bir göz yukarı çık'],
    2: ['g1-position-arrow-one-step.svg', /Başlangıç oku sağa bakıyor/, 'B', 'Başlangıca bitişik sağdaki kare B'],
    8: ['g1-position-near-by-tiles.svg', /A durağı, boş, Başla/, "A’ya iki adım", "Başlangıç karesini saymayız"],
  },
  orta: {
    0: ['g1-position-seat-facing-board.svg', /tahta, Can, Duru, Ece ve Ada/, 'Ece', 'tahtanın ters yönüne'],
    1: ['1-sinif-matematik-konum-ve-es-nesneler-orta-test-1-soru-2.svg', /Üst sıra A, boş, C/, 'C', 'Bu hareketler C’ye götürür'],
    2: ['g1-position-two-shelf-clues.svg', /Alt rafta soldan sağa D, B, C/, 'D', 'Alt rafta kalan yer D'],
    5: ['g1-position-turn-without-moving.svg', /B sağda/, 'B', 'Yerini değiştirmeden sağa dönerse'],
    7: ['1-sinif-matematik-konum-ve-es-nesneler-orta-test-1-soru-8.svg', /sonra bir kare sola/, 'Bir kare solda ve iki kare yukarıda', 'iki kare yukarı ve bir kare sola'],
  },
  zor: {
    0: ['g1-position-cancel-side-steps.svg', /A hemen üstünde/, 'A', 'eski sütuna dönülür'],
    1: ['1-sinif-matematik-konum-ve-es-nesneler-zor-test-1-soru-2.svg', /iki kare yukarı, sonra iki kare sağa/, '2 kare sola, 2 kare aşağı', 'son bölümü önce al'],
    7: ['1-sinif-matematik-konum-ve-es-nesneler-zor-test-1-soru-8.svg', /B yolunda altı ok/, '2', '6 − 4 = 2'],
  },
  'zor-test-2': {
    0: ['g1-position-go-around-closed-zor-test-2.svg', /Başla, kapalı kare, boş/, 'Yukarı, sağa, sağa', 'üst sırada iki kere sağa'],
    2: ['g1-position-same-outline-new-color-zor-test-2.svg', /A aynı boyda turuncu yıldız/, 'A', 'yalnız A iki koşulu da karşılar'],
    4: ['g1-position-compare-cup-heights-zor-test-2.svg', /B fincanı 4 ve C fincanı 3/, 'C', 'boyları eşit'],
    5: ['g1-position-turn-car-opposite-zor-test-2.svg', /ok sağa, topa dönük/, 'Küpe', 'ön tarafı eski arka tarafa döner'],
  },
};

for (const [level, selected] of Object.entries(sets)) {
  const rows = Object.values(selected);
  const model = tests.find(t=>t.slug === `1-sinif-matematik-konum-ve-es-nesneler-${level === 'zor-test-2' ? level : level+'-test-1'}`);
  test(`${level} position clues are visible and reviewed after wrong answers at 320px`, async ({page}) => {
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
        if (name === 'g1-position-turn-without-moving.svg' || name === 'g1-position-go-around-closed-zor-test-2.svg') {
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

  test(`${level} printed worksheet preserves position evidence`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=1&ders=matematik&konu=konum-ve-es-nesneler&zorluk='+(level==='zor-test-2'?'zor&test=2':level+'&test=1'));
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
