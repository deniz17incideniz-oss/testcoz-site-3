import {test, expect} from '@playwright/test';
import {tests} from '../scripts/load-bank.mjs';

test('habitat protection question explains why habitats matter', async ({page}) => {
  const q=tests.find(t=>t.slug==='3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1').questions[5];
  expect(q.id).toBe('3-sinif-hayat-bilgisi-doga-ve-cevre-orta-test-1-soru-6');
  expect(q.choices).toHaveLength(4);
  expect(q.choices[q.correctAnswer]).toContain('su, besin ve barınak');
  await page.route('https://**/*', route=>route.abort());
  await page.setViewportSize({width:320,height:850});
  await page.goto('/test.html?sinif=3&ders=hayat-bilgisi&konu=doga-ve-cevre&zorluk=orta&test=1');
  for(let i=0;i<5;i++) await page.locator('#skipQuestion').click();
  await expect(page.locator('.question-text')).toContainText('yaşam alanlarını');
  await page.locator('[data-choice="1"]').click();
  await page.locator('#nextQuestion').click();
  for(let i=6;i<10;i++) await page.locator('#skipQuestion').click();
  const review=page.locator('.wrong-item').filter({hasText:'yaşam alanlarını'});
  await expect(review).toContainText('su, besin ve barınak');
  await expect(review).toContainText('ihtiyaçlarını karşılamasına');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
