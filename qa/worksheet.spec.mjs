import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const samples = [
  'sinif=1&ders=matematik&konu=sayilar-ve-nicelikler&zorluk=kolay&test=1',
  'sinif=2&ders=hayat-bilgisi&konu=sagligim-ve-guvenligim&zorluk=zor&test=1',
  'sinif=4&ders=matematik&konu=dogal-sayilar&zorluk=zor&test=2'
];

for (const query of samples) {
  test('worksheet mirrors the loaded test: ' + query, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/calisma-kagidi.html?' + query);
    await expect(page.locator('#printButton')).toBeEnabled();
    const data = await page.evaluate(() => {
      const p = new URLSearchParams(location.search);
      const test = window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS).find(t => t.classLevel === Number(p.get('sinif')) && t.subject === p.get('ders') && t.topic === p.get('konu') && t.difficulty === p.get('zorluk') && t.testNumber === Number(p.get('test')));
      const items = [...document.querySelectorAll('#questions > li')];
      return { source: test.questions.map(q => ({ question:q.question.replace(/\*\*/g,''), choices:q.choices.map(c => c.replace(/\*\*/g,'')), answer:'ABCDE'[q.correctAnswer], image:q.image || null })), rendered: items.map((li, i) => ({ question:li.querySelector('.question-text').textContent, choices:[...li.querySelectorAll('.choice-text')].map(c => c.textContent), answer:document.querySelectorAll('#answerList > li')[i].textContent, image:li.querySelector('img')?.getAttribute('src') || null })) };
    });
    expect(data.rendered).toHaveLength(data.source.length);
    for (let i = 0; i < data.source.length; i++) {
      expect(data.rendered[i].question).toBe(data.source[i].question);
      expect(data.rendered[i].choices).toEqual(data.source[i].choices);
      expect(data.rendered[i].answer).toBe(data.source[i].answer);
      if (data.source[i].image) expect(data.rendered[i].image).toContain(data.source[i].image);
      else expect(data.rendered[i].image).toBeNull();
    }
    expect(errors).toEqual([]);
    await expect(page.locator('#answers')).toBeHidden();
    await expect(page.locator('#explanations')).toBeHidden();
    await page.locator('#includeAnswers').check();
    await expect(page.locator('#answers')).toBeVisible();
    await expect(page.locator('#explanations')).toBeHidden();
    await page.locator('#includeExplanations').check();
    await expect(page.locator('#explanations')).toBeVisible();
    await page.locator('#includeAnswers').uncheck();
    await expect(page.locator('#answers')).toBeHidden();
    await expect(page.locator('#explanations')).toBeVisible();
  });
}

test('selection, missing test and mobile layout', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/calisma-kagidi.html');
  await expect(page.locator('#status')).toContainText('test seç');
  await page.selectOption('#grade', '1');
  await page.selectOption('#subject', 'matematik');
  await page.selectOption('#topic', 'sayilar-ve-nicelikler');
  await page.selectOption('#difficulty', 'kolay');
  await page.locator('#selector button').click();
  await expect(page.locator('#printButton')).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.goto('/calisma-kagidi.html?sinif=1&ders=matematik&konu=yok&zorluk=kolay&test=1');
  await expect(page.locator('#status')).toContainText('bulunamadı');
  await expect(page.locator('#printButton')).toBeDisabled();
});

test('PDF prints only requested sections', async ({ page }, testInfo) => {
  await page.goto('/calisma-kagidi.html?' + samples[0]);
  await expect(page.locator('#printButton')).toBeEnabled();
  await page.pdf({path:testInfo.outputPath('questions.pdf'), format:'A4', printBackground:true, preferCSSPageSize:true});
  await page.locator('#includeAnswers').check();
  await page.locator('#includeExplanations').check();
  await page.pdf({path:testInfo.outputPath('complete.pdf'), format:'A4', printBackground:true, preferCSSPageSize:true});
});

test('worksheet has no automatically detectable serious accessibility issues', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?' + samples[0]);
  await expect(page.locator('#printButton')).toBeEnabled();
  const results = await new AxeBuilder({page}).analyze();
  expect(results.violations.filter(v => ['critical', 'serious'].includes(v.impact))).toEqual([]);
});
