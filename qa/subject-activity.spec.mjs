import { test,expect } from '@playwright/test';
import fs from 'node:fs';
import { load } from 'cheerio';
test('each subject has a unique practical activity, self-check and family discussion',()=>{
  const files=fs.readdirSync('ders').filter(f=>f.endsWith('.html'));
  expect(files).toHaveLength(19);
  const activities=new Set();
  for(const file of files){
    const $=load(fs.readFileSync('ders/'+file,'utf8'));
    expect($('.activity-link a').attr('href')).toBe('#activity');
    expect($('#activity')).toHaveLength(1);
    expect($('.subject-activity > p')).toHaveLength(2);
    expect($('.subject-activity details p').text().trim()).toBeTruthy();
    activities.add($('#activity').text());
  }
  expect(activities.size).toBe(files.length);
});
test('open the fraction strip activity with a keyboard on a phone',async({page})=>{
  await page.setViewportSize({width:320,height:568});
  await page.goto('/ders/4-sinif-matematik.html');
  await page.locator('.activity-link a').press('Enter');
  await expect(page.locator('#activity')).toBeInViewport();
  await page.locator('.subject-activity summary').press('Enter');
  await expect(page.locator('.subject-activity details p')).toContainText('3/4 ile 6/8');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});