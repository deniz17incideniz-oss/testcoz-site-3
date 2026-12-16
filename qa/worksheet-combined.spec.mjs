import { test, expect } from '@playwright/test';

test('combines two topics without changing answer order', async ({page}) => {
  await page.setViewportSize({width: 375, height: 667});
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1&ekKonular=carpma&soruSayisi=3');
  await expect(page.locator('#status')).toHaveText('Çalışma kâğıdı hazır.');
  await expect(page.locator('#testTitle')).toContainText('Kesirler + Çarpma');
  await expect(page.locator('#questions > li')).toHaveCount(6);
  await expect(page.locator('#testSubtitle')).toContainText('6 soru');
  const expected = await page.evaluate(() => {
    const tests = window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS);
    return ['kesirler', 'carpma'].flatMap(topic => tests.find(t => t.classLevel === 4 && t.subject === 'matematik' && t.topic === topic && t.difficulty === 'kolay' && t.testNumber === 1).questions.slice(0, 3).map(q => 'ABCDE'[q.correctAnswer]));
  });
  await page.locator('#includeAnswers').check();
  expect(await page.locator('#answerList > li').allTextContents()).toEqual(expected);
  await expect(page.locator('#printButton')).toBeEnabled();
});

test('unavailable or duplicate topic cannot silently generate an incomplete sheet', async ({page}) => {
  for (const extra of ['kesirler', 'not-a-topic']) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1&ekKonular=' + extra);
    await expect(page.locator('#status')).toContainText('bulunamadı');
    await expect(page.locator('#sheet')).toBeHidden();
    await expect(page.locator('#printButton')).toBeDisabled();
  }
});

test('additional topics and question limit can be selected through the form', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1');
  await page.locator('#extraTopics label').filter({hasText:'Çarpma'}).locator('input').check();
  await page.locator('#questionLimit').fill('2');
  await page.getByRole('button', {name:'Testi göster'}).click();
  await expect(page).toHaveURL(/ekKonular=carpma/);
  await expect(page.locator('#questions > li')).toHaveCount(4);
  await expect(page.locator('#extraTopics label').filter({hasText:'Çarpma'}).locator('input')).toBeChecked();
});

test('combined worksheet prints on A4 with the selected answer key and no toolbar', async ({page}, testInfo) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1&ekKonular=carpma&soruSayisi=3');
  await expect(page.locator('#printButton')).toBeEnabled();
  await page.locator('#includeAnswers').check();
  await page.emulateMedia({media:'print'});
  await expect(page.locator('.toolbar')).toBeHidden();
  await expect(page.locator('#answers')).toBeVisible();
  await expect(page.locator('#explanations')).toBeHidden();
  const pdf = await page.pdf({path:testInfo.outputPath('combined.pdf'), format:'A4', preferCSSPageSize:true});
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
});
