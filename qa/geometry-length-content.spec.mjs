import { test, expect } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const geometry = '2-sinif-matematik-nesnelerin-geometrisi-1-zor-test-2';
const length = '4-sinif-matematik-uzunluk-olcme-zor-test-2';

for (const [slug, stem, correctChoice, rationale] of [
  [geometry, 'Ayşe dikdörtgen bir kartın', 'Şeklin kenar ve köşe sayısı', 'dört kenarı ve dört köşesi'],
  [length, 'Bir sergide aynı duvara', '219', '195 + 2 × 12 = 219 cm'],
]) {
  test(`${slug} keeps its landing example, guest test and solution in sync on mobile`, async ({ page }) => {
    const model = tests.find((candidate) => candidate.slug === slug);
    const first = model.questions[0];
    expect(first.choices[first.correctAnswer]).toBe(correctChoice);
    await page.route('https://**/*', (route) => route.abort());
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto('/' + model.pageUrl);
    const sample = page.locator('.sample-question');
    await sample.locator(':scope > summary').click();
    await expect(sample).toContainText(stem);
    await sample.getByText('Çözümü gör', { exact: true }).click();
    await expect(sample.getByText(rationale, { exact: false })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);

    await page.getByRole('link', { name: 'Teste Başla' }).click();
    await expect(page.locator('#questionArea')).toContainText(stem);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const wrongChoice = first.correctAnswer === 0 ? 1 : 0;
    await page.locator(`[data-choice="${wrongChoice}"]`).click();
    await page.locator('#nextQuestion').click();
    for (let i = 0; i < 9; i++) await page.locator('#skipQuestion').click();
    await expect(page.locator('.wrong-item').first()).toContainText(rationale);
    await expect(page.locator('.wrong-item').first()).toContainText(correctChoice);
  });
}
