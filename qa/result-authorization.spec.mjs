import { test, expect } from '@playwright/test';
import crypto from 'node:crypto';
import { resultVersion } from "../js/result-version.js";
import saveResult from '../api/save-test-result.js';
import { signSession } from '../api/_lib/security.js';
import { loadTests } from '../api/_lib/test-data.js';

let originalFetch, oldEnv, writes, personalRows;
const account = 'fixture-a@example.test', other = 'fixture-b@example.test';
const users = [['date','name','grade','goal','phone','email','hash','consent','source','status'],['','Fixture A','4','10','',account,'','','','aktif'],['','Fixture B','4','10','',other,'','','','aktif']];
const baseTest = loadTests().tests.find(item => item.classLevel === 4 && item.questions.length === 10);
const ids = baseTest.questions.map(q => q.id);
const personalId = 'kisisel-fixture-123';

function response() {
  const out = {headers:{}};
  return {out, res:{setHeader(name,value){out.headers[name]=value;},status(code){out.status=code;return this;},json(body){out.body=body;return this;}}};
}
async function submit(body, user = account) {
  const {out,res} = response();
  body = {resultVersion:await resultVersion(baseTest.questions), ...body};
  const token = signSession(user, process.env.JWT_SECRET);
  await saveResult({method:'POST',headers:{origin:'https://testcoz.pro',cookie:`testcoz_session=${encodeURIComponent(token)}`,'x-forwarded-for':crypto.randomUUID()},body,socket:{}},res);
  return out;
}
test.beforeAll(() => {
  const keys=['JWT_SECRET','GOOGLE_SHEETS_CLIENT_EMAIL','GOOGLE_SHEETS_PRIVATE_KEY','GOOGLE_SHEETS_SPREADSHEET_ID','GOOGLE_SHEETS_REGISTER_SHEET_NAME','GOOGLE_SHEETS_PERSONAL_TESTS_SHEET_NAME'];
  oldEnv=Object.fromEntries(keys.map(key=>[key,process.env[key]]));
  const {privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048});
  Object.assign(process.env,{JWT_SECRET:crypto.randomBytes(32).toString('hex'),GOOGLE_SHEETS_CLIENT_EMAIL:'test@example.iam.gserviceaccount.com',GOOGLE_SHEETS_PRIVATE_KEY:privateKey.export({type:'pkcs8',format:'pem'}),GOOGLE_SHEETS_SPREADSHEET_ID:'fixture',GOOGLE_SHEETS_REGISTER_SHEET_NAME:'Kayitlar',GOOGLE_SHEETS_PERSONAL_TESTS_SHEET_NAME:'KisiselTestler'});
  originalFetch=globalThis.fetch;
  globalThis.fetch=async (url,options={})=>{
    const address=decodeURIComponent(String(url));
    if(address.includes('oauth2.googleapis.com')) return new Response(JSON.stringify({access_token:'fixture'}),{status:200});
    if(!address.includes('sheets.googleapis.com')) throw new Error('Unexpected network request');
    if(options.method==='POST'){writes++;return new Response('{}',{status:200});}
    const values=address.includes("'Kayitlar'")?users:address.includes("'KisiselTestler'")?personalRows:[];
    return new Response(JSON.stringify({values}),{status:200});
  };
});
test.beforeEach(()=>{writes=0;personalRows=[['date','email','id','grade','subject','topics','skills','ids','status'],['',account,personalId,'4. Sınıf','karma','','',ids.join(','),'Aktif']];});
test.afterAll(()=>{globalThis.fetch=originalFetch;for(const [key,value] of Object.entries(oldEnv)) if(value===undefined) delete process.env[key]; else process.env[key]=value;});

test('a personal result is accepted only for its authenticated owner and saved question order',async()=>{
  const correct=baseTest.questions.map(q=>q.correctAnswer);
  const valid=await submit({personalTestId:personalId,questionIds:ids,answers:correct});
  expect(valid.status).toBe(200);expect(valid.body.result.correctCount).toBe(10);expect(writes).toBe(1);
  writes=0;
  expect((await submit({personalTestId:personalId,questionIds:ids,answers:correct},other)).status).toBe(404);
  expect((await submit({personalTestId:'not-owned',questionIds:ids,answers:correct})).status).toBe(404);
  expect((await submit({personalTestId:personalId,questionIds:[...ids].reverse(),answers:correct})).status).toBe(409);
  expect((await submit({personalTestId:personalId,testSlug:baseTest.slug,answers:correct})).status).toBe(400);
  expect(writes).toBe(0);
});

test('bad answer arrays and invalid saved question references never write a result',async()=>{
  for(const answers of [null,[],Array(9).fill(null),Array(10).fill('0'),Array(10).fill(-1),Array(10).fill(99),Array(10).fill(1.5)]) {
    expect((await submit({testSlug:baseTest.slug,answers})).status).toBe(400);
    expect((await submit({personalTestId:personalId,questionIds:ids,answers})).status).toBe(400);
  }
  personalRows[1][7]=Array(10).fill(ids[0]).join(',');
  expect((await submit({personalTestId:personalId,answers:Array(10).fill(null)})).status).toBe(409);
  expect(writes).toBe(0);
});

test('normal and personal tests still accept blank answers and score using server choices',async()=>{
  const answers=baseTest.questions.map((q,index)=>index===0?null:q.correctAnswer);
  const normal=await submit({testSlug:baseTest.slug,answers});
  expect(normal.status).toBe(200);expect(normal.body.result.blankCount).toBe(1);expect(normal.body.result.correctCount).toBe(9);
  const personal=await submit({personalTestId:personalId,questionIds:ids,answers});
  expect(personal.status).toBe(200);expect(personal.body.result.blankCount).toBe(1);expect(personal.body.result.correctCount).toBe(9);
});

test('changed session cannot save a resumed result', async()=>{
  const answers=baseTest.questions.map(q=>q.correctAnswer);
  const rejected=await submit({testSlug:baseTest.slug,answers,resumeScope:'X'.repeat(43)});
  expect(rejected.status).toBe(409);
  expect(writes).toBe(0);
});

test('old tabs and changed options cannot be saved against a new answer key', async()=>{
  const answers=baseTest.questions.map(q=>q.correctAnswer);
  const changed=baseTest.questions.map((q,i)=>i===0?{...q,choices:[...q.choices].reverse()}:q);
  for(const version of [undefined,await resultVersion(changed)]){
    for(const target of [{testSlug:baseTest.slug},{personalTestId:personalId,questionIds:ids}]){
      const result=await submit({...target,answers,resultVersion:version});
      expect(result.status).toBe(409);
      expect(result.body.code).toBe('CONTENT_CHANGED');
    }
  }
  expect(writes).toBe(0);
});
