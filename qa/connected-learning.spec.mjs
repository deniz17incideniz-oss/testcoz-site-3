import { test, expect } from '@playwright/test';

for (const width of [375, 390, 1280]) test(`result to matching workshop and back at ${width}px`, async ({page}) => {
  await page.setViewportSize({ width, height: 844 });
  await page.route('**/api/save-test-result', route => route.fulfill({status:401,json:{success:false}}));
  await page.goto('/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1');
  for (let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  const worksheet = page.getByRole('link', {name:'Bu testin çalışma kâğıdı'});
  await expect(worksheet).toHaveAttribute('href', /konu=kesirler.*zorluk=zor.*test=1/);
  await page.getByRole('link', {name:'Konuyu atölyede keşfet'}).click();
  await expect(page.locator('#tool-title')).toHaveText('Kesirler');
  await expect(page.locator('#related-tests')).toHaveAttribute('href','/ders/4-sinif-matematik.html');
  await expect(page.locator('#related-tests')).toBeVisible();
  await page.locator('[data-tool=circuit]').click();
  await expect(page.locator('#related-tests')).toBeHidden();
  await page.locator('[data-tool=fraction]').click();
  await expect(page.locator('#related-tests')).toBeVisible();
});

test('invalid or unrelated deep link cannot create an arbitrary return link', async ({page}) => {
  await page.goto('/ogren/index.html?arac=__proto__&sinif=4&ders=matematik&konu=kesirler');
  await expect(page.locator('#tool-title')).toHaveText('Kesirler');
  await expect(page.locator('#related-tests')).toBeHidden();
});
