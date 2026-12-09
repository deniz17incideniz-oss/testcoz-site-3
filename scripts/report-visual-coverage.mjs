import { existsSync } from 'node:fs';
import { tests } from './load-bank.mjs';

const count = () => ({ questions:0, illustrated:0, tests:0, testsWithIllustrations:0 });
const totals = count(), grades = new Map(), topics = new Map(), missingAssets = [], emptyAlt = [];
for (const test of tests) {
  const grade = test.classLevel;
  const key = [grade,test.subject,test.topic].join('/');
  if (!grades.has(grade)) grades.set(grade,count());
  if (!topics.has(key)) topics.set(key,count());
  const illustrated = test.questions.filter(q => q.image);
  for (const q of illustrated) {
    if (!existsSync(q.image)) missingAssets.push({id:q.id,image:q.image});
    if (!String(q.imageAlt ?? '').trim()) emptyAlt.push(q.id);
  }
  for (const row of [totals,grades.get(grade),topics.get(key)]) {
    row.tests++;
    row.questions += test.questions.length;
    row.illustrated += illustrated.length;
    row.testsWithIllustrations += Number(illustrated.length !== 0);
  }
}
console.log(JSON.stringify({
  totals, grades:Object.fromEntries(grades), topics:Object.fromEntries(topics),
  missingAssets, emptyAlt,
  note:'Coverage shows the presence of an image, not its pedagogical quality or whether its description is sufficient.'
},null,2));
if (missingAssets.length || emptyAlt.length) process.exitCode = 1;
