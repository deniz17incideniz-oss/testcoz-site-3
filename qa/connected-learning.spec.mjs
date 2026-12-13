import { test, expect } from '@playwright/test';

for (const width of [320, 390, 1280]) test(`result to matching workshop and back at ${width}px`, async ({page}) => {
  await page.setViewportSize({ width, height: 844 });
  await page.route('**/api/save-test-result', route => route.fulfill({status:401,json:{success:false}}));
  await page.goto('/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1');
  for (let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  const worksheet = page.getByRole('link', {name:'Bu testin çalışma kâğıdı'});
  await expect(worksheet).toHaveAttribute('href', /konu=kesirler.*zorluk=zor.*test=1/);
  await page.getByRole('link', {name:'Konuyu atölyede keşfet'}).click();
  await expect(page.locator('#tool-title')).toHaveText('Kesirler');
  await expect(page.locator('#related-tests')).toHaveAttribute('href','/ders/4-sinif-matematik.html#konu-kesirler');
  await expect(page.locator('#related-tests')).toBeVisible();
  await page.locator('[data-tool=circuit]').click();
  await expect(page.locator('#related-tests')).toBeHidden();
  await page.locator('[data-tool=fraction]').click();
  const back = page.getByRole('link', {name:'Bu konunun testlerine dön'});
  await expect(back).toBeVisible();
  await page.getByRole('button', {name:'Alıştırma', exact:true}).press('Enter');
  await page.getByRole('button', {name:'İpucu al'}).press('Enter');
  await expect(page.getByText(/İpucu: Boyalı parça sayısı pay/)).toBeVisible();
  await back.press('Enter');
  await expect(page).toHaveURL(/4-sinif-matematik\.html#konu-kesirler$/);
  const topic = page.locator('#konu-kesirler');
  const choices = topic.getByRole('link');
  await expect(topic.getByRole('heading', {name:'Kesirler', exact:true})).toBeInViewport();
  await expect(choices).toHaveCount(4);
  expect(await topic.getByRole('heading').evaluate(h => h.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom)).toBe(true);
  await page.keyboard.press('Tab');
  await expect(choices.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/4-sinif-matematik-kesirler-kolay-test-1\.html$/);
});

test('invalid or unrelated deep link cannot create an arbitrary return link', async ({page}) => {
  await page.goto('/ogren/index.html?arac=__proto__&sinif=4&ders=matematik&konu=kesirler');
  await expect(page.locator('#tool-title')).toHaveText('Kesirler');
  await expect(page.locator('#related-tests')).toBeHidden();
});

test('Grade 1 geometry results return to the exact shape practice choices', async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.route('**/api/save-test-result', route => route.fulfill({status:401,json:{success:false}}));
  await page.goto('/test.html?sinif=1&ders=matematik&konu=geometrik-sekiller&zorluk=zor&test=2');
  for (let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  await expect(page.getByRole('link',{name:'Bu testin çalışma kâğıdı'})).toHaveAttribute('href', /konu=geometrik-sekiller.*zorluk=zor.*test=2/);
  await page.getByRole('link', {name:'Konuyu atölyede keşfet'}).press('Enter');
  await expect(page.locator('#tool-title')).toHaveText('Geometri');
  await page.getByRole('button',{name:'Alıştırma', exact:true}).press('Enter');
  await page.getByRole('button',{name:'Çözümü göster'}).press('Enter');
  await expect(page.getByText(/Bu şeklin 3 düz kenarı var/)).toBeVisible();
  await page.getByRole('link',{name:'Bu konunun testlerine dön'}).press('Enter');
  await expect(page).toHaveURL(/1-sinif-matematik\.html#konu-geometrik-sekiller$/);
  await expect(page.locator('#konu-geometrik-sekiller').getByRole('link')).toHaveCount(4);
});

test('a valid but mismatched workshop tool cannot return to an unrelated topic', async ({page}) => {
  await page.goto('/ogren/index.html?arac=geometry&sinif=4&ders=matematik&konu=kesirler');
  await expect(page.locator('#tool-title')).toHaveText('Geometri');
  await expect(page.locator('#related-tests')).toBeHidden();
});
