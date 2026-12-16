import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const testUrl='/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1';

test('guest saves, opens and removes a test in the same tab', async ({page}) => {
  await page.route('**/api/session', route => route.fulfill({status:401,json:{success:false}}));
  await page.goto(testUrl);
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  await expect(page.getByRole('button',{name:'Favoriden çıkar'})).toBeVisible();
  await page.getByRole('link',{name:'Favorilerim',exact:true}).click();
  await page.setViewportSize({width:320,height:700});
  await expect(page.locator('.favorite-list')).toContainText('Kesirler');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);
  await expect(page.locator('.favorite-list a')).toHaveAttribute('href',/konu=kesirler/);
  await page.locator('.favorite-list button').click();
  await expect(page.getByText('Henüz favori testin yok.',{exact:false})).toBeVisible();
});

test('a different session cannot see or retain the previous session favorites', async ({page}) => {
  let scope='A'.repeat(43);
  await page.route('**/api/session', route => route.fulfill({json:{success:true,resumeScope:scope}}));
  await page.goto(testUrl);
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  scope='B'.repeat(43);
  await page.goto('/favoriler.html');
  await expect(page.getByText('Henüz favori testin yok.',{exact:false})).toBeVisible();
  await expect(page.locator('.favorite-list')).toHaveCount(0);
  expect(await page.evaluate(() => sessionStorage.getItem('testcoz-test-favorites-v1'))).toBeNull();
});

test('storage failures never claim a successful save', async ({page}) => {
  await page.addInitScript(() => {
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value) { if (key==='testcoz-test-favorites-v1') throw new Error('disabled'); return original.call(this,key,value); };
  });
  await page.route('**/api/session', route => route.fulfill({status:401,json:{success:false}}));
  await page.goto(testUrl);
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  await expect(page.getByRole('button',{name:'Favoriden çıkar'})).toHaveCount(0);
  await expect(page.locator('[aria-label="Test favorileri"] [role=status]')).toContainText('Favoriler kaydedilemedi');
});

test('session service failure and older sessions do not expose stored favorites', async ({page}) => {
  let response = { status:503, json:{success:false} };
  await page.route('**/api/session', route => route.fulfill(response));
  await page.goto(testUrl);
  await expect(page.getByRole('button',{name:'Bu testi favorilere ekle'})).toHaveCount(0);
  await expect(page.locator('[aria-label="Test favorileri"] [role=status]')).toContainText('Oturum doğrulanamadı');
  response = {status:200,json:{success:true}};
  await page.reload();
  await expect(page.getByRole('button',{name:'Bu testi favorilere ekle'})).toHaveCount(0);
  await expect(page.locator('[aria-label="Test favorileri"] [role=status]')).toContainText('yeniden giriş');
});

test('removals are serialized while session verification is pending', async ({page}) => {
  let pending=false, release;
  await page.route('**/api/session', async route => {
    if (pending) await new Promise(resolve => { release=resolve; });
    await route.fulfill({status:401,json:{success:false}});
  });
  await page.goto(testUrl);
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  await expect(page.getByRole('button',{name:'Favoriden çıkar'})).toBeVisible();
  await page.goto('/test.html?sinif=4&ders=matematik&konu=carpma&zorluk=kolay&test=1');
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  await expect(page.getByRole('button',{name:'Favoriden çıkar'})).toBeVisible();
  await page.goto('/favoriler.html');
  await expect(page.locator('.favorite-list li')).toHaveCount(2);
  pending=true;
  await page.locator('.favorite-list button').first().click();
  await expect(page.locator('.favorite-list button').nth(1)).toBeDisabled();
  await expect.poll(() => typeof release).toBe('function');
  pending=false; release();
  await expect(page.locator('.favorite-list li')).toHaveCount(1);
  await expect(page.locator('.favorite-list button')).toBeEnabled();
  await page.locator('.favorite-list button').click();
  await expect(page.getByText('Henüz favori testin yok.',{exact:false})).toBeVisible();
});

test('a superseded mutation cannot hide freshly revalidated favorites', async ({page}) => {
  let delay=false, release, completed;
  const finished = new Promise(resolve => { completed=resolve; });
  await page.route('**/api/session', async route => {
    if (delay) { await new Promise(resolve => { release=resolve; }); await route.fulfill({status:401,json:{success:false}}); completed(); return; }
    await route.fulfill({status:401,json:{success:false}});
  });
  await page.goto(testUrl);
  await page.getByRole('button',{name:'Bu testi favorilere ekle'}).click();
  await expect(page.getByRole('button',{name:'Favoriden çıkar'})).toBeVisible();
  await page.goto('/favoriler.html');
  await expect(page.locator('.favorite-list li')).toHaveCount(1);
  delay=true;
  await page.locator('.favorite-list button').click();
  await expect.poll(() => typeof release).toBe('function');
  delay=false;
  await page.evaluate(() => window.dispatchEvent(new StorageEvent('storage',{key:'testcoz-resume-auth-epoch-v1'})));
  await expect(page.locator('.favorite-list li')).toHaveCount(1);
  release();
  await finished;
  await expect(page.locator('.favorite-list li')).toHaveCount(1);
  await expect(page.locator('.favorite-list button')).toBeEnabled();
});
