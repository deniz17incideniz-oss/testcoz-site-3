import {test, expect} from '@playwright/test';

const url='/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1';
test('öğrenme modu tekrar denetir ve sonucu normal istatistiğe göndermez', async ({page}) => {
  let saves=0;
  await page.route('**/api/save-test-result', async route => { saves++; await route.fulfill({status:200,contentType:'application/json',body:'{}'}); });
  await page.setViewportSize({width:375,height:667});
  await page.goto(url);
  await page.getByRole('link',{name:'Öğrenme moduna geç'}).click();
  await expect(page).toHaveURL(/mod=ogrenme/);
  await expect(page.locator('.test-wrapper > .info-box:not(.test-purpose-box)')).toContainText('Her cevaptan sonra');
  await page.locator('[data-choice="0"]').click();
  await expect(page.locator('#learningFeedback')).toContainText('Bu cevap doğru değil');
  await expect(page.locator('#learningFeedback')).toContainText('Çözüm:');
  await page.locator('[data-choice="3"]').click();
  await expect(page.locator('#learningFeedback')).toContainText('Doğru, güzel ilerliyorsun!');
  await page.locator('#nextQuestion').click();
  await page.locator('#previousQuestion').click();
  await expect(page.locator('#learningFeedback')).toContainText('Doğru, güzel ilerliyorsun!');
  for(let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  await expect(page.getByRole('heading',{name:'Çalışmanı tamamladın'})).toBeVisible();
  await expect(page.locator('#resultArea')).toContainText('normal test sonuçlarına kaydedilmez');
  expect(saves).toBe(0);
  await page.getByRole('button',{name:'Yeniden Çalış'}).click();
  await expect(page.locator('.test-counter')).toHaveText('Soru 1 / 10');
  await expect(page.locator('#learningFeedback')).toBeEmpty();
  expect(saves).toBe(0);
});
test('normal test yine sonuç kaydı isteği gönderir ve anlık açıklama göstermez', async ({page}) => {
  let saves=0;
  await page.route('**/api/save-test-result', async route => { saves++; await route.fulfill({status:200,contentType:'application/json',body:'{}'}); });
  await page.goto(url);
  await page.locator('[data-choice="0"]').click();
  await expect(page.locator('#learningFeedback')).toHaveCount(0);
  for(let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  await expect.poll(()=>saves).toBe(1);
});
