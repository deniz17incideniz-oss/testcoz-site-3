import { test, expect } from '@playwright/test';

test('parent can preview a 3 + 5 worksheet and choose either appendix independently', async ({page}) => {
  await page.setViewportSize({width: 320, height: 720});
  await page.goto('/veli.html');
  await page.locator('main a[href*="calisma-kagitlari.html"]').click();
  await page.locator('#levels button').nth(3).click();
  await page.selectOption('#subject', 'matematik');
  await page.selectOption('#topic', 'kesirler');
  await page.fill('#questionLimit', '3');
  const row = page.locator('#extraTopics > div').filter({hasText: 'Çarpma'}).first();
  await row.locator('[type=checkbox]').check();
  await row.locator('[type=number]').fill('5');
  await expect(page.locator('#selectionSummary')).toContainText('2 konu · 8 soru');
  await page.getByRole('button', {name:'Testi göster'}).click();
  await expect(page.locator('#printButton')).toBeEnabled();
  await expect(page.locator('#questions > li')).toHaveCount(8);
  await expect(page.locator('#selectionSummary')).toContainText('Çarpma × 5');
  const answers = await page.evaluate(() => {
    const tests = window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS);
    return ['kesirler', 'carpma'].flatMap((topic,i) => tests.find(t =>
      t.classLevel === 4 && t.subject === 'matematik' && t.topic === topic &&
      t.difficulty === 'kolay' && t.testNumber === 1
    ).questions.slice(0,i ? 5 : 3).map(q => 'ABCDE'[q.correctAnswer]));
  });
  for (const key of [false,true]) for (const solutions of [false,true]) {
    await page.emulateMedia({media:'screen'});
    await page.locator('#includeAnswers').setChecked(key);
    await page.locator('#includeExplanations').setChecked(solutions);
    await page.emulateMedia({media:'print'});
    await expect(page.locator('#selectionSummary')).toBeHidden();
    await expect(page.locator('#answers')).toBeVisible({visible:key});
    await expect(page.locator('#explanations')).toBeVisible({visible:solutions});
    if (key) await expect(page.locator('#answerList > li')).toHaveText(answers);
    if (solutions) await expect(page.locator('#explanationList > li')).toHaveCount(8);
  }
});
