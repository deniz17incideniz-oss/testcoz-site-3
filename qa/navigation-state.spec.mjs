import { test, expect } from '@playwright/test';

test('home and guide navigation identify the correct destination', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const nav = page.locator('.main-nav');
  await expect(nav.getByRole('link', { name: 'Test Çöz', exact: true })).not.toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'Öğrenme Atölyesi', exact: true })).not.toHaveClass(/\bactive\b/);
  await expect(nav.getByRole('link', { name: 'Rehberler', exact: true })).not.toHaveClass(/\bactive\b/);
  await page.evaluate(() => { location.hash = 'siniflar'; });
  await expect(nav.getByRole('link', { name: 'Test Çöz', exact: true })).toHaveAttribute('aria-current', 'location');
  await page.evaluate(() => { location.hash = 'rehberler'; });
  await expect(nav.getByRole('link', { name: 'Test Çöz', exact: true })).not.toHaveClass(/\bactive\b/);

  await page.goto('/rehber/index.html');
  await expect(nav.getByRole('link', { name: 'Rehberler', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(nav.getByRole('link', { name: 'Öğrenme Atölyesi', exact: true })).not.toHaveClass(/\bactive\b/);
  await expect(nav.locator('a.active')).toHaveCount(1);
});

test('resizing an open mobile menu to desktop closes it and preserves focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const button = page.locator('#mobileMenuBtn');
  const menu = page.locator('#mobileMenu');
  await button.click();
  await expect(menu.getByRole('link', { name: 'Ana Sayfa', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(menu.locator('a[aria-current]')).toHaveCount(1);
  await page.evaluate(() => { location.hash = 'siniflar'; });
  await expect(menu.getByRole('link', { name: 'Test Çöz', exact: true })).toHaveAttribute('aria-current', 'location');
  await expect(menu.locator('a[aria-current]')).toHaveCount(1);
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await menu.getByRole('link', { name: 'Çalışma Kâğıtları', exact: true }).focus();
  await page.setViewportSize({ width: 1200, height: 900 });
  await expect(menu).toBeHidden();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.main-nav a').first()).toBeFocused();
});
