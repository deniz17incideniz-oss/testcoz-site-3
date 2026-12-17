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
      expect(correct,q.id).toBe(lines[(n+1)%lines.length].split(' → ')[0]);
    }
    if(title==='Dialogue'){
      expect(lines[2],q.id).toContain('Me too!');
      expect(q.explanation,q.id).toContain(lines[1].split(': I ')[1].slice(0,-1));
    }
  }
});
