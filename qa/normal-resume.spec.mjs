import {test,expect} from '@playwright/test';
const path='/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1';
const key='testcoz-normal-resume-v1';
async function begin(page) {
  await page.goto(path);
  await page.locator('.normal-resume button').click();
  await expect(page.locator('.normal-resume')).toContainText('Açık:');
  await page.click('[data-choice="0"]');
  await page.click('#nextQuestion');
  await expect.poll(()=>page.evaluate(k=>JSON.parse(sessionStorage.getItem(k)).index,key)).toBe(1);
  await page.reload();
}
test('normal opt-in is isolated from learning, bound to the owner, and removed on finish',async({page})=>{
  const resumeScope='Z'.repeat(43);
  await page.route('**/api/session',r=>r.fulfill({json:{success:true,resumeScope}}));
  let posted;
  await page.route('**/api/save-test-result',r=>{posted=r.request().postDataJSON();return r.fulfill({status:401,json:{success:false}})});
  await begin(page);
  await page.getByRole('button',{name:'Kaldığım yerden devam et'}).click();
  await expect(page.locator('.test-counter')).toContainText('2 / 10');
  expect(await page.evaluate(()=>sessionStorage.getItem('testcoz-learning-resume-v1'))).toBeNull();
  for(let i=0;i<9;i++) await page.click('#skipQuestion');
  await expect.poll(()=>posted?.resumeScope).toBe(resumeScope);
  expect(posted.answers[0]).toBe(0);
  expect(await page.evaluate(k=>sessionStorage.getItem(k),key)).toBeNull();
});
test('changed session never sees saved choices',async({page})=>{
  let scope='X'.repeat(43);
  await page.route('**/api/session',r=>r.fulfill({json:{success:true,resumeScope:scope}}));
  await begin(page);
  const resume=page.getByRole('button',{name:'Kaldığım yerden devam et'});
  await expect(resume).toBeVisible();
  scope='Y'.repeat(43);
  await resume.click();
  await expect(page.locator('#questionArea')).toBeHidden();
  await expect(page.locator('.normal-resume')).toContainText('temizlendi');
  expect(await page.evaluate(k=>sessionStorage.getItem(k),key)).toBeNull();
});
test('restarting an unsaved second test keeps the first normal record',async({page})=>{
  await page.route('**/api/session',r=>r.fulfill({json:{success:true,resumeScope:'Z'.repeat(43)}}));
  await page.route('**/api/save-test-result',r=>r.fulfill({status:401,json:{success:false}}));
  await begin(page);
  await expect(page.getByRole('button',{name:'Kaldığım yerden devam et'})).toBeVisible();
  const saved=await page.evaluate(k=>sessionStorage.getItem(k),key);
  expect(saved).toBeTruthy();
  await page.goto(path.replace('kesirler','carpma'));
  for(let i=0;i<10;i++) await page.click('#skipQuestion');
  await page.click('#restartTest');
  expect(await page.evaluate(k=>sessionStorage.getItem(k),key)).toBe(saved);
});
