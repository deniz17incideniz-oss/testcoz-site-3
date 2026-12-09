import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({page}) => { await page.goto('/ogren/index.html'); });

test('accessibility scan of exploration and practice', async ({page}) => {
  for (const tool of ['fraction','clock','multiply','numberline','place']) {
    await page.locator(`[data-tool=${tool}]`).click();
    await expect.poll(async () => (await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);
    await page.locator('#practice-mode').click();
    await expect.poll(async () => (await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()).violations).toEqual([]);
    await page.locator('#explore-mode').click();
  }
});

test('fraction models clamp input, show equivalent parts and hide the answer in practice', async ({page}) => {
  await page.locator('#whole').fill('6');
  await page.locator('#whole').dispatchEvent('change');
  await page.locator('#part').fill('5');
  await page.locator('#part').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('5/6');
  for (const model of ['circle','pizza','chocolate','rectangle']) {
    await page.locator('#fraction-model').selectOption(model);
    await expect(page.locator('.visual svg')).toHaveAttribute('aria-label','6 eş parçadan 5 tanesi boyalı');
  }
  await page.locator('#part').fill('12');
  await page.locator('#part').dispatchEvent('change');
  await expect(page.locator('#part')).toHaveValue('6');
  await page.locator('#practice-mode').click();
  await expect(page.locator('.visual')).not.toContainText('3 / 4');
  await page.locator('#answer').fill('1/4');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('Bir daha');
  await page.locator('#answer').fill('3/4');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('doğru');
});

test('exploration controls preserve keyboard focus without trapping Tab', async ({page}) => {
  const whole=page.locator('#whole');
  await whole.focus();
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.summary')).toContainText('3/5');
  await expect(page.locator('#whole')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('.summary')).toContainText('3/6');
  await expect(page.locator('#whole')).toHaveValue('6');
  await page.locator('#whole').fill('7');
  await page.keyboard.press('Tab');
  await expect(page.locator('.summary')).toContainText('3/7');
  await expect(page.locator('#part')).toBeFocused();
  await page.locator('#fraction-model').focus();
  await page.locator('#fraction-model').selectOption('circle');
  await expect(page.locator('.visual svg path')).toHaveCount(7);
  await expect(page.locator('#fraction-model')).toBeFocused();
});

test('clock hands move accurately using inputs and dragging', async ({page}) => {
  await page.locator('[data-tool=clock]').click();
  await page.locator('#minute').fill('45');
  await page.locator('#minute').dispatchEvent('change');
  await expect(page.locator('[data-hand=hour]')).toHaveAttribute('transform','rotate(112.5 140 140)');
  await expect(page.locator('[data-hand=minute]')).toHaveAttribute('transform','rotate(270 140 140)');
  const svg=page.locator('.visual svg');await svg.scrollIntoViewIfNeeded();const box=await svg.boundingBox();
  const hand=await page.locator('[data-hand=minute]').boundingBox();
  await page.mouse.move(hand.x+hand.width*.7,hand.y+hand.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width*.5,box.y+box.height*.17,{steps:5});
  await page.mouse.up();
  await expect(page.locator('#minute')).toHaveValue('0');
  await expect(page.locator('.summary')).toContainText('03:00');
  await page.locator('#practice-mode').click();
  await page.locator('#answer').fill('3:30');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('doğru');
});

test('multiplication, number line and place value practice produce correct results', async ({page}) => {
  await page.locator('[data-tool=multiply]').click();
  await expect(page.locator('.summary')).toContainText('12');
  await page.locator('#practice-mode').click();
  await page.locator('#answer').fill('12');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('doğru');
  await page.locator('[data-tool=numberline]').click();
  await page.locator('#next').click();
  await expect(page.locator('.visual')).toContainText('?');
  await page.locator('#answer').fill('17');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('doğru');
  await page.locator('[data-tool=place]').click();
  await expect(page.locator('.visual svg')).toHaveAttribute('aria-label','2 yüzlük, 4 onluk, 3 birlik');
  await page.locator('#answer').fill('243');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('doğru');
  await page.locator('#explore-mode').click();
  await page.locator('#hundreds').fill('0');
  await page.locator('#hundreds').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('43');
  await page.locator('#reset-tool').click();
  await expect(page.locator('.summary')).toContainText('243');
});

test('each activity gives feedback, resets, and remains keyboard operable', async ({page}) => {
  for (const [tool,correct] of [['fraction','3/4'],['clock','03:30'],['multiply','12'],['numberline','4'],['place','243']]) {
    await page.locator(`[data-tool=${tool}]`).focus();
    await page.keyboard.press('Enter');
    await page.locator('#practice-mode').click();
    await page.locator('#answer').fill('999');
    await page.locator('#check').click();
    await expect(page.locator('#feedback')).toContainText('İpucu');
    await page.locator('#answer').fill(correct);
    await page.locator('#check').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#feedback')).toContainText('doğru');
    await page.locator('#reset-tool').click();
    await expect(page.locator('#answer')).toHaveValue('');
    await expect(page.locator('#feedback')).toHaveText('');
  }
});

for (const width of [320,375,768,1440]) {
  test(`usable without horizontal overflow at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    for (const tool of ['fraction','clock','multiply','numberline','place']) {
      await page.locator(`[data-tool=${tool}]`).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    }
    await expect(page.locator('script[src*="adsbygoogle"]')).toHaveCount(0);
  });
}
