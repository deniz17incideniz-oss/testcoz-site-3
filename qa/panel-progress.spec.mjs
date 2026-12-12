import { test, expect } from '@playwright/test';
import { buildPanelProgress } from '../api/_lib/panel-progress.js';

test('summary isolates accounts, excludes personal tests and exact duplicates, and uses Istanbul calendar days', () => {
  const tests = new Map([['t1', { slug: 't1', classLevel: 4, subject: 'matematik', topic: 'kesirler', questions: Array(10) }]]);
  const row = ['2026-12-11T22:30:00Z', 'one@example.com', 'Student', '4. Sınıf', 'matematik', 'kesirler', 'zor', 't1', 4, 3, 3];
  const other = [...row]; other[1] = 'other@example.com';
  const personal = [...row]; personal[7] = 'personal-id';
  const invalid = [...row]; invalid[8] = 50;
  const data = buildPanelProgress([[], row, row, other, personal, invalid], 'one@example.com', tests, new Date('2026-12-12T08:00:00Z'));
  expect(data.todayAnswered).toBe(7);
  expect(data.weekAnswered).toBe(7);
  expect(data.completedTests).toBe(1);
  expect(data.accuracy).toBe(57);
  expect(data.entries).toHaveLength(1);
});

test('panel displays catalogue topics and does not claim mastery from one result', async ({ page }) => {
  await page.route('**/api/student-weaknesses', route => route.fulfill({ json: {
    user: { studentName: 'Deneme', classLevel: 4, dailyGoal: 10 }, weaknesses: [], recentTests: [],
    progress: { todayAnswered: 7, weekAnswered: 7, completedTests: 1, accuracy: 57, entries: [{ classLevel: 4, subject: 'matematik', topic: 'kesirler', date: '2026-12-11T22:30:00Z', correctCount: 4, wrongCount: 3, blankCount: 3 }] }
  } }));
  await page.goto('/panel.html');
  await expect(page.getByRole('heading', { name: 'Çalışma Panelim' })).toBeVisible();
  await expect(page.locator('#goalProgress')).toContainText('3 soru daha');
  await page.locator('.subject-progress').filter({ hasText: 'Matematik' }).locator('summary').click();
  const topic = page.locator('.subject-progress li').filter({ hasText: 'Kesirler' });
  await expect(topic).toContainText('daha fazla sonuç gerekli');
  await expect(topic).toContainText('7 soru');
  await expect(topic.getByRole('link', { name:'Atölyede keşfet' })).toHaveAttribute('href', /arac=fraction.*konu=kesirler/);
  await expect(page.locator('.subject-progress li').filter({ hasText: 'Doğal Sayılar' })).toContainText('Henüz çalışılmadı');
});
