import { test, expect } from '@playwright/test';

test('every catalog test can be selected and printed with its images', async ({ browser, baseURL }) => {
  test.setTimeout(240000);
  const context = await browser.newContext({baseURL});
  const seed = await context.newPage();
  await seed.goto('/calisma-kagidi.html');
  const entries = await seed.evaluate(() => window.TESTCOZ_QUICK_TESTS);
  expect(entries).toHaveLength(520);
  await seed.close();
  const failures = [];
  let next = 0;
  await Promise.all(Array.from({length:8}, async () => {
    const page = await context.newPage();
    while (next < entries.length) {
      const entry = entries[next++];
      const query = new URLSearchParams({sinif:String(entry.classLevel), ders:entry.subject, konu:entry.topic, zorluk:entry.difficulty, test:String(entry.testNumber)});
      try {
        await page.goto('/calisma-kagidi.html?' + query.toString());
        await expect(page.locator('#printButton')).toBeEnabled({timeout:8000});
        expect(await page.locator('#questions > li').count()).toBe(10);
        const selected = await page.evaluate(() => ['grade', 'subject', 'topic', 'difficulty', 'testNumber'].map(id => document.getElementById(id).value));
        expect(selected).toEqual([String(entry.classLevel), entry.subject, entry.topic, entry.difficulty, String(entry.testNumber)]);
        const mismatches = await page.evaluate(() => {
          const p = new URLSearchParams(location.search);
          const source = window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS).find(t => t.classLevel === Number(p.get('sinif')) && t.subject === p.get('ders') && t.topic === p.get('konu') && t.difficulty === p.get('zorluk') && t.testNumber === Number(p.get('test')));
          const items = [...document.querySelectorAll('#questions > li')];
          const clean = text => String(text || '').replace(/\*\*/g, '');
          return source.questions.flatMap((q, i) => {
            const li = items[i];
            const issues = [];
            if (li.querySelector('.question-text').textContent !== clean(q.question)) issues.push('question ' + (i + 1));
            if (JSON.stringify([...li.querySelectorAll('.choice-text')].map(c => c.textContent)) !== JSON.stringify(q.choices.map(clean))) issues.push('choices ' + (i + 1));
            if (document.querySelectorAll('#answerList > li')[i].textContent !== 'ABCDE'[q.correctAnswer]) issues.push('answer ' + (i + 1));
            if (document.querySelectorAll('#explanationList > li')[i].textContent !== clean(q.explanation)) issues.push('explanation ' + (i + 1));
            const image = li.querySelector('img');
            if (!!image !== !!q.image || (image && !image.src.endsWith(q.image))) issues.push('image ' + (i + 1));
            return issues;
          });
        });
        expect(mismatches).toEqual([]);
      } catch (error) { failures.push(query.toString() + ': ' + error.message.split('\n')[0]); }
    }
    await page.close();
  }));
  await context.close();
  expect(failures).toEqual([]);
});
