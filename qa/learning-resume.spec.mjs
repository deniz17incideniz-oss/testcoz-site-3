import { test, expect } from '@playwright/test';

const learn = '/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1&mod=ogrenme';
const scopeA = 'A'.repeat(43), scopeB = 'B'.repeat(43);
const key = 'testcoz-learning-resume-v1';

async function answerAndSave(page) {
  await page.goto(learn);
  await page.getByRole('button', {name:'Bu sekmede kaldığım yeri hatırla'}).click();
  await expect(page.locator('.learning-resume')).toContainText('Açık:');
  await page.locator('[data-choice="0"]').click();
  await page.locator('#nextQuestion').click();
  await expect(page.locator('.test-counter')).toHaveText('Soru 2 / 10');
  await expect.poll(() => page.evaluate(k => JSON.parse(sessionStorage.getItem(k)).index, key)).toBe(1);
}

test('explicitly opted-in learning progress resumes only in the same verified scope and never saves a result', async ({ page }) => {
  let saves = 0;
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scopeA}}));
  await page.route('**/api/save-test-result', r => { saves++; return r.fulfill({json:{success:true}}); });
  await answerAndSave(page);
  await page.reload();
  await expect(page.getByRole('button',{name:'Kaldığım yerden devam et'})).toBeVisible();
  await expect(page.locator('#questionArea')).toBeHidden();
  await page.getByRole('button',{name:'Kaldığım yerden devam et'}).click();
  await expect(page.locator('.test-counter')).toHaveText('Soru 2 / 10');
  await page.locator('#previousQuestion').click();
  await expect(page.locator('[data-choice="0"]')).toHaveAttribute('aria-pressed','true');
  for(let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  await expect(page.getByRole('heading',{name:'Çalışmanı tamamladın'})).toBeVisible();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
  expect(saves).toBe(0);
});

test('a different account cannot see the stored answers', async ({ page }) => {
  let scope=scopeA;
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scope}}));
  await answerAndSave(page);
  scope=scopeB;
  await page.reload();
  await expect(page.locator('.learning-resume')).toContainText('eski kayıt temizlendi');
  await expect(page.getByRole('button',{name:'Kaldığım yerden devam et'})).toHaveCount(0);
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('session outage or a legacy session without scope never restores answers', async ({ page }) => {
  let state='valid';
  await page.route('**/api/session', r => state==='valid' ? r.fulfill({json:{success:true,resumeScope:scopeA}}) :
    state==='legacy' ? r.fulfill({json:{success:true,user:{studentName:'Student'}}}) : r.fulfill({status:503,json:{success:false}}));
  await answerAndSave(page);
  state='legacy'; await page.reload();
  await expect(page.locator('.learning-resume')).toContainText('yalnız doğrulanmış oturumda');
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
  state='valid'; await answerAndSave(page);
  state='outage'; await page.reload();
  await expect(page.locator('.learning-resume')).toContainText('yalnız doğrulanmış oturumda');
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('changed image bytes invalidate the content fingerprint', async ({ page }) => {
  let changed=false;
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scopeA}}));
  await page.route('**/images/tests/g4-fraction-beyond-two.svg', async route => {
    const response=await route.fetch();
    const body=await response.text();
    await route.fulfill({response,body:changed ? body+'\n<!-- updated -->' : body});
  });
  await answerAndSave(page);
  changed=true; await page.reload();
  await expect(page.locator('.learning-resume')).toContainText('eski kayıt temizlendi');
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('changed question text with the same identifier invalidates the record', async ({ page }) => {
  let changed=false;
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scopeA}}));
  await page.route('**/data/tests/4-z-gemini-vetted.js', async route => {
    const response=await route.fetch();
    const body=await response.text();
    const edited=body.replace('Dört yarışmacının bitiş çizgisine','Dört sporcunun bitiş çizgisine');
    expect(edited).not.toBe(body);
    await route.fulfill({response,body:changed ? edited : body});
  });
  await answerAndSave(page);
  changed=true; await page.reload();
  await expect(page.locator('.learning-resume')).toContainText('eski kayıt temizlendi');
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('an opted-in session hides and clears answers if session verification becomes unavailable', async ({ page }) => {
  let available=true;
  await page.route('**/api/session', route => available ? route.fulfill({json:{success:true,resumeScope:scopeA}}) : route.fulfill({status:503,json:{success:false}}));
  await answerAndSave(page);
  available=false;
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {configurable:true, value:true});
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'hidden', {configurable:true, value:false});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('.learning-resume')).toContainText('doğrulanamadı');
  await expect(page.locator('#questionArea')).toBeHidden();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
  await page.getByRole('button',{name:'Yeni çalışma başlat'}).click();
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
});

test('logout in another tab hides and clears previous answers', async ({ context, page }) => {
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scopeA}}));
  await answerAndSave(page);
  const other=await context.newPage();
  await other.goto('/');
  await other.evaluate(() => localStorage.setItem('testcoz-resume-auth-epoch-v1','logout-epoch'));
  await expect(page.locator('.learning-resume')).toContainText('Oturum değişti');
  await expect(page.locator('#questionArea')).toBeHidden();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
  await page.getByRole('button',{name:'Yeni çalışma başlat'}).click();
  await expect(page.locator('[aria-pressed="true"]')).toHaveCount(0);
  await other.close();
});

test('scope changes while the resume confirmation is open are rejected', async ({ page }) => {
  let scope=scopeA;
  await page.route('**/api/session', r => r.fulfill({json:{success:true,resumeScope:scope}}));
  await answerAndSave(page);
  await page.reload();
  await expect(page.getByRole('button',{name:'Kaldığım yerden devam et'})).toBeVisible();
  scope=scopeB;
  await page.getByRole('button',{name:'Kaldığım yerden devam et'}).click();
  await expect(page.locator('.learning-resume')).toContainText('doğrulanamadı');
  await expect(page.locator('#questionArea')).toBeHidden();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('anonymous learning and normal tests do not write resume state', async ({ page }) => {
  await page.route('**/api/session', r => r.fulfill({status:401,json:{success:false}}));
  await page.goto(learn);
  await expect(page.locator('.learning-resume')).toContainText('yalnız doğrulanmış oturumda');
  await page.locator('[data-choice="0"]').click();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
  await page.goto(learn.replace('&mod=ogrenme',''));
  await expect(page.locator('.learning-resume')).toHaveCount(0);
  await page.locator('[data-choice="0"]').click();
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('a delayed opt-in cannot recreate a completed learning attempt', async ({ page }) => {
  let requests=0, release;
  const gate=new Promise(resolve => { release=resolve; });
  await page.route('**/api/session', async route => {
    requests++;
    if (requests===2) await gate;
    await route.fulfill({json:{success:true,resumeScope:scopeA}}).catch(() => {});
  });
  await page.goto(learn);
  await page.getByRole('button',{name:'Bu sekmede kaldığım yeri hatırla'}).click();
  await expect.poll(() => requests).toBeGreaterThanOrEqual(2);
  for(let i=0;i<10;i++) await page.locator('#skipQuestion').click();
  await expect(page.getByRole('heading',{name:'Çalışmanı tamamladın'})).toBeVisible();
  release();
  await expect.poll(() => requests).toBeGreaterThanOrEqual(3);
  await expect(page.locator('.learning-resume')).toContainText('Çalışma tamamlandı');
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('without opt-in an outage and tab visibility changes do not erase current answers', async ({ page }) => {
  let available=true, requests=0;
  await page.route('**/api/session', route => {
    requests++;
    return available ? route.fulfill({json:{success:true,resumeScope:scopeA}}) : route.fulfill({status:503,json:{success:false}});
  });
  await page.goto(learn);
  await expect(page.getByRole('button',{name:'Bu sekmede kaldığım yeri hatırla'})).toBeVisible();
  await page.locator('[data-choice="0"]').click();
  available=false;
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {configurable:true, value:true});
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'hidden', {configurable:true, value:false});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('[data-choice="0"]')).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#questionArea')).toBeVisible();
  expect(requests).toBe(1);
  expect(await page.evaluate(k => sessionStorage.getItem(k), key)).toBeNull();
});

test('without opt-in an account change does not interrupt the ordinary learning session', async ({ context, page }) => {
  await page.route('**/api/session', route => route.fulfill({json:{success:true,resumeScope:scopeA}}));
  await page.goto(learn);
  await expect(page.getByRole('button',{name:'Bu sekmede kaldığım yeri hatırla'})).toBeVisible();
  await page.locator('[data-choice="0"]').click();
  const other=await context.newPage();
  await other.goto('/');
  await other.evaluate(() => localStorage.setItem('testcoz-resume-auth-epoch-v1','new-login'));
  await expect(page.locator('.learning-resume')).toContainText('hatırlama kapalı');
  await expect(page.locator('[data-choice="0"]')).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#questionArea')).toBeVisible();
  await expect(page.getByRole('button',{name:'Bu sekmede kaldığım yeri hatırla'})).toHaveCount(0);
  await other.close();
});
