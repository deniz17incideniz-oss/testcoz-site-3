import {test,expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

test('The data question provides its table and worked sum on mobile',async({page,request})=>{
 const t=tests.find(x=>x.slug==='4-sinif-matematik-veri-kolay-test-1'),q=t.questions[0];
 expect(q.id).toBe('4-sinif-matematik-veri-kolay-test-1-soru-1');
 expect(q.choices[q.correctAnswer]).toBe('22');
 expect(q.visual.data.rows.map(x=>x.value)).toEqual([6,9,7]);
 await page.route('https://**/*',r=>r.abort());await page.setViewportSize({width:320,height:850});
 await page.goto('/test.html?sinif=4&ders=matematik&konu=veri&zorluk=kolay&test=1');
 const img=page.locator('#questionArea img');await expect(img).toBeVisible();await expect(img).toHaveAttribute('alt',q.imageAlt);await expect.poll(()=>img.evaluate(e=>e.complete&&e.naturalWidth>0)).toBeTruthy();
 const response=await request.get('/'+q.image);expect(response.status()).toBe(200);const svg=await response.text();
 for(const text of ['Pazartesi','Salı','Çarşamba','>6<','>9<','>7<'])expect(svg).toContain(text);
 const out=await page.evaluate(markup=>{const el=document.createElement('div');el.style='position:fixed;left:-2000px;width:360px';el.innerHTML=markup;document.body.append(el);const s=el.querySelector('svg'),v=s.viewBox.baseVal;const n=[...s.querySelectorAll('text,rect')].filter(e=>{const b=e.getBBox();return b.x<0||b.y<0||b.x+b.width>v.width||b.y+b.height>v.height}).length;el.remove();return n},svg);expect(out).toBe(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.locator('[data-choice="0"]').click();await page.locator('#nextQuestion').click();for(let i=0;i<9;i++)await page.locator('#skipQuestion').click();
 const review=page.locator('.wrong-item').first();await expect(review).toContainText('6 + 9 + 7 = 22');await expect(review).toContainText('22');
});
