// Normal test results only: personal practice and learning-mode work are not mixed in.
export function buildPanelProgress(rows, email, testsBySlug, now = new Date()) {
  const unique = new Set();
  const entries = [];
  const owner = String(email || '').trim().toLowerCase();
  for (const row of rows.slice(1)) {
    if (String(row[1] || '').trim().toLowerCase() !== owner) continue;
    const test = testsBySlug.get(String(row[7] || ''));
    const time = Date.parse(row[0]);
    const counts = [row[8], row[9], row[10]].map(Number);
    if (!test || !Number.isFinite(time) || time > now.getTime() || counts.some(n => !Number.isInteger(n) || n < 0) || counts.reduce((a, b) => a + b, 0) !== test.questions.length) continue;
    const key = JSON.stringify(row);
    if (unique.has(key)) continue;
    unique.add(key);
    entries.push({ date: new Date(time).toISOString(), classLevel: Number(test.classLevel), subject: test.subject, topic: test.topic, testSlug: test.slug, correctCount: counts[0], wrongCount: counts[1], blankCount: counts[2] });
  }
  entries.sort((a, b) => b.date.localeCompare(a.date));
  const day = date => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  const today = day(now);
  const daily = entries.filter(item => day(new Date(item.date)) === today);
  // Seven calendar days including today, calculated on Istanbul calendar dates.
  const threshold = new Date(`${today}T00:00:00+03:00`).getTime() - 6 * 86400000;
  const weekly = entries.filter(item => Date.parse(item.date) >= threshold);
  const correct = entries.reduce((n, item) => n + item.correctCount, 0);
  const answered = entries.reduce((n, item) => n + item.correctCount + item.wrongCount, 0);
  return { todayAnswered: daily.reduce((n, i) => n + i.correctCount + i.wrongCount, 0), weekAnswered: weekly.reduce((n, i) => n + i.correctCount + i.wrongCount, 0), completedTests: entries.length, accuracy: answered ? Math.round(100 * correct / answered) : null, entries };
}
