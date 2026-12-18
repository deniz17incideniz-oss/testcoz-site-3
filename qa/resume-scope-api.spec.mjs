import { test, expect } from '@playwright/test';
import crypto from 'node:crypto';
import session from '../api/session.js';
import { resultVersion } from "../js/result-version.js";
import saveResult from '../api/save-test-result.js';
import { signSession, verifySession, sessionResumeScope } from '../api/_lib/security.js';
import { loadTests } from '../api/_lib/test-data.js';

let originalFetch;
let previousEnv;
let appends;
const emailA = 'scope-a@example.test';
const emailB = 'scope-b@example.test';
const users = [
  ['date','name','class','goal','phone','email','hash','consent','source','status'],
  ['','Öğrenci A','4','10','',emailA,'','','','aktif'],
  ['','Öğrenci B','4','10','',emailB,'','','','aktif']
];

function response() {
  const out = { headers:{} };
  return { out, res:{ setHeader(name, value) { out.headers[name] = value; }, status(code) { out.status = code; return this; }, json(value) { out.body = value; return this; } } };
}
async function call(handler, {method='GET', cookie='', body={}}={}) {
  const {out,res} = response();
  await handler({method, body, headers:{cookie,origin:'https://testcoz.pro','x-forwarded-for':crypto.randomUUID()},socket:{}},res);
  return out;
}
function cookie(token) { return `testcoz_session=${encodeURIComponent(token)}`; }

test.beforeAll(() => {
  previousEnv = Object.fromEntries(['JWT_SECRET','GOOGLE_SHEETS_CLIENT_EMAIL','GOOGLE_SHEETS_PRIVATE_KEY','GOOGLE_SHEETS_SPREADSHEET_ID','GOOGLE_SHEETS_REGISTER_SHEET_NAME'].map(k=>[k,process.env[k]]));
  const {privateKey} = crypto.generateKeyPairSync('rsa', {modulusLength:2048});
  process.env.JWT_SECRET = crypto.randomBytes(32).toString('hex');
  process.env.GOOGLE_SHEETS_CLIENT_EMAIL = 'scope@example.iam.gserviceaccount.com';
  process.env.GOOGLE_SHEETS_PRIVATE_KEY = privateKey.export({type:'pkcs8',format:'pem'});
  process.env.GOOGLE_SHEETS_SPREADSHEET_ID = 'scope-test';
  process.env.GOOGLE_SHEETS_REGISTER_SHEET_NAME = 'Kayitlar';
  originalFetch = globalThis.fetch;
  appends = 0;
  globalThis.fetch = async (url, options={}) => {
    const address = String(url);
    if (address.includes('oauth2.googleapis.com')) return new Response(JSON.stringify({access_token:'fixture-token'}), {status:200});
    if (!address.includes('sheets.googleapis.com')) throw new Error('Unexpected network request');
    if (options.method === 'POST') { appends++; return new Response('{}', {status:200}); }
    return new Response(JSON.stringify({values:decodeURIComponent(address).includes("'Kayitlar'") ? users : []}), {status:200});
  };
});
test.afterAll(() => {
  globalThis.fetch = originalFetch;
  for (const [key,value] of Object.entries(previousEnv)) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
});

test('only verified sessions receive distinct opaque scopes, including a fresh login', async () => {
  const tokenA = signSession(emailA, process.env.JWT_SECRET);
  const freshTokenA = signSession(emailA, process.env.JWT_SECRET);
  const tokenB = signSession(emailB, process.env.JWT_SECRET);
  expect(tokenA).not.toBe(freshTokenA);
  expect(verifySession(tokenA, process.env.JWT_SECRET).jti).not.toBe(verifySession(freshTokenA, process.env.JWT_SECRET).jti);
  const a = await call(session,{cookie:cookie(tokenA)});
  const again = await call(session,{cookie:cookie(tokenA)});
  const relogin = await call(session,{cookie:cookie(freshTokenA)});
  const b = await call(session,{cookie:cookie(tokenB)});
  expect(a.status).toBe(200);
  expect(a.headers['Cache-Control']).toBe('no-store');
  expect(a.body.resumeScope).toMatch(/^[A-Za-z0-9_-]{43}$/);
  expect(a.body.resumeScope).toBe(again.body.resumeScope);
  expect(a.body.resumeScope).not.toBe(relogin.body.resumeScope);
  expect(a.body.resumeScope).not.toBe(b.body.resumeScope);
  expect(JSON.stringify(a.body)).not.toContain(tokenA);
  expect(JSON.stringify(a.body)).not.toContain(emailA);
  expect((await call(session)).status).toBe(401);
  expect((await call(session,{cookie:'testcoz_session=broken'})).status).toBe(401);
  expect(sessionResumeScope('broken', process.env.JWT_SECRET)).toBeNull();
});

test('session service configuration failures do not issue a scope', async () => {
  const token = signSession(emailA, process.env.JWT_SECRET);
  const secret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;
  try {
    const result = await call(session,{cookie:cookie(token)});
    expect(result.status).toBe(503);
    expect(result.body.resumeScope).toBeUndefined();
  } finally { process.env.JWT_SECRET = secret; }
});

test('a legacy session remains valid for normal results but has no resume scope', async () => {
  const now = Math.floor(Date.now()/1000);
  const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${part({alg:'HS256',typ:'JWT'})}.${part({sub:emailA,iat:now,exp:now+3600})}`;
  const token = `${unsigned}.${crypto.createHmac('sha256',process.env.JWT_SECRET).update(unsigned).digest('base64url')}`;
  const result = await call(session,{cookie:cookie(token)});
  expect(result.status).toBe(200);
  expect(result.body.user.studentName).toBe('Öğrenci A');
  expect(result.body.resumeScope).toBeUndefined();
  expect(sessionResumeScope(token,process.env.JWT_SECRET)).toBeNull();
  const fixture = loadTests().tests[0];
  const before = appends;
  const saved = await call(saveResult,{method:'POST',cookie:cookie(token),body:{testSlug:fixture.slug,resultVersion:await resultVersion(fixture.questions),answers:fixture.questions.map(question=>question.correctAnswer)}});
  expect(saved.status).toBe(200);
  expect(saved.body.result.correctCount).toBe(10);
  expect(appends).toBe(before+1);
});

test('a signed session with an invalid nonce cannot enable resume', async () => {
  const now = Math.floor(Date.now()/1000);
  const part = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${part({alg:'HS256',typ:'JWT'})}.${part({sub:emailA,iat:now,exp:now+3600,jti:'invalid'})}`;
  const token = `${unsigned}.${crypto.createHmac('sha256',process.env.JWT_SECRET).update(unsigned).digest('base64url')}`;
  const result = await call(session,{cookie:cookie(token)});
  expect(result.status).toBe(200);
  expect(result.body.resumeScope).toBeUndefined();
  expect(sessionResumeScope(token,process.env.JWT_SECRET)).toBeNull();
});
