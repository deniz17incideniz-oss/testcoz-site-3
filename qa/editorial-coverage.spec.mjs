import {test, expect} from '@playwright/test';
import fs from 'node:fs';
import {tests} from '../scripts/load-bank.mjs';

test('a translated heading cannot mask identical question, choices and answer',()=>{
  const seen=new Map();
  for (const t of tests) for (const q of t.questions) {
    const stem=q.question.replace(/^\d\. sınıf .+? — [^:]+: /u,'').trim().toLocaleLowerCase('tr-TR');
    const signature=JSON.stringify([stem,[...q.choices].sort(),q.choices[q.correctAnswer]]);
    if(seen.has(signature)) throw Error(q.id+' duplicates '+seen.get(signature));
    seen.set(signature,q.id);
    if(q.options.join('|')!==q.choices.join('|'))throw Error('Stale options '+q.id);
  }
});

test('numbered reading boards have matching accessible text and fit their frames', async({page})=>{
  const boards=tests.flatMap(t=>t.questions).filter(q=>q.visual?.type==='readingBoard');
  expect(boards.length).toBeGreaterThan(0);
  for(let offset=0;offset<boards.length;offset+=30){
    const batch=boards.slice(offset,offset+30);
    for(const q of batch){
      const lines=q.visual.data.lines;
      expect(q.imageAlt,q.id).toBe(lines.map((line,i)=>(i+1)+'. '+line).join(' '));
      expect(lines.length,q.id).toBeLessThanOrEqual(4);
    }
    await page.setContent(batch.map(q=>fs.readFileSync(q.image,'utf8')).join(''));
    const rendered=await page.locator('svg').evaluateAll(elements=>elements.map(svg=>{
      const labels=[...svg.querySelectorAll('text[x="103"]')];
      return {
        text:labels.map(node=>node.textContent).join(' '),
        overflow:labels.some(node=>{const b=node.getBBox();return b.x+b.width>506 || b.y+b.height>svg.viewBox.baseVal.height-20;})
      };
    }));
    expect(rendered).toEqual(batch.map(q=>({text:q.visual.data.lines.join(' '),overflow:false})));
  }
});

test('mixed Turkish reading and English dialogue answers follow their clues',()=>{
  for (const t of tests) for (const q of t.questions) {
    if(q.visual?.type!=='readingBoard')continue;
    const {title,data:{lines}}=q.visual;
    const correct=q.choices[q.correctAnswer];
    if(title==='Karışık olaylar'){
      const order=correct.split(' → ').map(Number);
      expect([...order].sort(),q.id).toEqual([1,2,3]);
      const positions=order.map(i=>q.explanation.indexOf(lines[i-1]));
      expect(positions[0],q.id).toBeGreaterThanOrEqual(0);
      expect(positions,q.id).toEqual([...positions].sort((a,b)=>a-b));
    }
    if(title==='Seçim listesi'){
      const word=q.question.split('“')[1].split('”')[0];
      const n=lines.findIndex(x=>x.endsWith(' → '+word));
      expect(n,q.id).toBeGreaterThanOrEqual(0);
      const current=lines[n].split(' → ')[0];
      const next=lines[(n+1)%lines.length].split(' → ')[0];
      const asksForBoth=/ikiliyi|sırayla bul|adlarını okuma/.test(q.question);
      expect(correct,q.id).toBe(asksForBoth ? current+' ve '+next : next);
    }
    if(title==='Dialogue'){
      expect(lines[2],q.id).toContain('Me too!');
      expect(q.explanation,q.id).toContain(lines[1].split(': I ')[1].slice(0,-1));
    }
  }
});

test('reading clues are distinct within a test and counting frames match their captions',()=>{
  for(const t of tests){
    const seen=new Set();
    for(const q of t.questions){
      if(q.visual?.type==='readingBoard'){
        const signature=JSON.stringify([...q.visual.data.lines].sort());
        expect(seen.has(signature),q.id).toBe(false);
        seen.add(signature);
      }
      if(q.visual?.type==='countFrame'){
        const {count,empty}=q.visual.data;
        const svg=fs.readFileSync(q.image,'utf8');
        const marks=svg.match(empty ? /<rect [^>]*width="60" height="60"/g : /<circle [^>]* r="29"/g);
        expect(marks?.length,q.id).toBe(count);
        expect(q.choices[q.correctAnswer],q.id).toBe(({2:'iki',5:'five',7:'seven',10:'ten'})[count]);
        expect(q.imageAlt,q.id).toBeTruthy();
      }
    }
  }
});
