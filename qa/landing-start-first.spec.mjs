import {test,expect} from '@playwright/test';

const landing='/tests/4-sinif-matematik-veri-kolay-test-1.html';
const runner=/test\.html\?sinif=4&ders=matematik&konu=veri&zorluk=kolay&test=1/;
test('fractions start link is visible and opens the right test on mobile',async({page})=>{
 await page.setViewportSize({width:375,height:667});
 await page.goto('/tests/4-sinif-matematik-kesirler-zor-test-1.html');
 const start=page.getByRole('link',{name:'Teste Başla',exact:true});
 await expect(start).toBeVisible();const box=await start.boundingBox();
 expect(box.y+box.height).toBeLessThanOrEqual(667);
 await start.focus();await expect(start).toBeFocused();await page.keyboard.press('Enter');
 await expect(page).toHaveURL(/test\.html\?.*konu=kesirler/);
 await expect(page.locator('.test-counter')).toHaveText('Soru 1 / 10');
});
test('mobile landing offers test before study details',async({page})=>{
 await page.setViewportSize({width:375,height:667});
 await page.goto(landing);
 const start=page.getByRole('link',{name:'Teste Başla',exact:true});
 await expect(start).toHaveCount(1);
 const box=await start.boundingBox();
 expect(box.y).toBeLessThan(667);
 await expect(page.getByRole('heading',{name:'Çözümlü örnek sorular'})).toBeAttached();
 const example=page.locator('.practice-example');
 await example.locator(':scope > summary').click();
 await example.getByText('Çözümü gör',{exact:true}).click();
 await expect(example.getByText('Doğru cevap',{exact:true})).toBeVisible();
 await start.click(); await expect(page).toHaveURL(runner);
 await expect(page.locator('.test-counter')).toHaveText('Soru 1 / 10');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
test('landing links work without JavaScript',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:700}});
 const page=await context.newPage();await page.goto(landing);
 const start=page.getByRole('link',{name:'Teste Başla',exact:true});await expect(start).toBeVisible();
 await start.click();await expect(page).toHaveURL(runner);
 await context.close();
});
