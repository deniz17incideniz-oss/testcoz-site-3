import { test, expect } from '@playwright/test';

const url='/test.html?sinif=4&ders=matematik&konu=kesirler&zorluk=zor&test=1';
test('reads only question and choices with a local voice, and stops when advancing', async ({page}) => {
  await page.addInitScript(() => {
    window.audioCalls=[];
    const listeners = new Map();
    const synth={ getVoices:()=>[{lang:'tr-TR',localService:true},{lang:'en-US',localService:true},{lang:'en-GB',localService:false}], cancel:()=>window.audioCalls.push({type:'cancel'}), speak:u=>window.audioCalls.push({type:'speak',text:u.text,voice:u.voice.lang}), addEventListener:(n,f)=>listeners.set(n,f), removeEventListener:n=>listeners.delete(n) };
    Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});
    window.SpeechSynthesisUtterance=class { constructor(text){this.text=text;} };
  });
  await page.goto(url);
  await expect(page.getByRole('button',{name:'Soruyu ve seçenekleri oku'})).toBeVisible();
  await expect(page.getByLabel('Okuma dili').locator('option')).toHaveCount(2);
  await page.getByRole('button',{name:'Soruyu ve seçenekleri oku'}).click();
  const spoken=await page.evaluate(()=>window.audioCalls.find(x=>x.type==='speak'));
  expect(spoken.voice).toBe('tr-TR');
  expect(spoken.text).toContain('Dört yarışmacının');
  expect(spoken.text).not.toContain('Çözüm:');
  await page.getByLabel('Okuma dili').selectOption('en');
  await page.getByRole('button',{name:'Soruyu ve seçenekleri oku'}).click();
  expect(await page.evaluate(()=>window.audioCalls.filter(x=>x.type==='speak').at(-1).voice)).toBe('en-US');
  const before=await page.evaluate(()=>window.audioCalls.filter(x=>x.type==='cancel').length);
  await page.locator('#nextQuestion').click();
  expect(await page.evaluate(()=>window.audioCalls.filter(x=>x.type==='cancel').length)).toBeGreaterThan(before);
});

test('does not offer a cloud-only or unsupported voice', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'tr-TR',localService:false}],cancel(){},addEventListener(){},removeEventListener(){}},configurable:true});
    window.SpeechSynthesisUtterance=class {};
  });
  await page.goto(url);
  await expect(page.locator('.question-text')).toBeVisible();
  await expect(page.getByRole('button',{name:'Soruyu ve seçenekleri oku'})).toHaveCount(0);
});
