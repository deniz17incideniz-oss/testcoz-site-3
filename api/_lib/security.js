import crypto from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(crypto.scrypt);
const attempts = new Map();

export function clean(value, maxLength) { return String(value || "").replace(/[<>\u0000-\u001F]/g, "").trim().slice(0, maxLength); }
export function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value); }
export function validPhone(value) { return /^0?5\d{9}$/.test(String(value).replace(/\D/g, "")); }
export function bodyTooLarge(req) { return Number(req.headers["content-length"] || 0) > 20000 || JSON.stringify(req.body || {}).length > 20000; }
function configuredOrigins() {
  const origins = new Set(["https://testcoz.pro", "https://www.testcoz.pro"]);
  for (const value of String(process.env.ALLOWED_ORIGINS || "").split(",")) {
    const candidate = value.trim().replace(/\/$/, "");
    if (!candidate) continue;
    try {
      const parsed = new URL(candidate);
      const localHttp = parsed.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
      if ((parsed.protocol === "https:" || localHttp) && parsed.origin === candidate && !parsed.username && !parsed.password) origins.add(candidate);
    } catch {
      // Invalid entries are ignored instead of weakening the exact-origin check.
    }
  }
  return origins;
}
export function originAllowed(req) {
  const origin = String(req.headers.origin || "").replace(/\/$/, "");
  if (!origin || configuredOrigins().has(origin)) return true;
  // Preview pages submit to their own deployment hostname. Keep this exception
  // same-origin and Vercel-preview-only; production remains on the allowlist.
  if (process.env.VERCEL_ENV === "preview") {
    try {
      const url = new URL(origin);
      return url.protocol === "https:" && /^[a-z0-9-]+\.vercel\.app$/.test(url.hostname)
        && url.host === String(req.headers.host || "").toLowerCase();
    } catch { return false; }
  }
  return false;
}
export function rateLimited(req, limit=8, windowMs=15*60*1000) { const ip=String(req.headers["x-forwarded-for"]||req.socket?.remoteAddress||"unknown").split(",")[0].trim(); const now=Date.now(); const recent=(attempts.get(ip)||[]).filter(t=>now-t<windowMs); if(recent.length>=limit)return true; recent.push(now);attempts.set(ip,recent);return false; }
export async function hashPassword(password) { const salt=crypto.randomBytes(16).toString("hex"); const hash=await scrypt(password,salt,64,{N:16384,r:8,p:1,maxmem:64*1024*1024}); return `scrypt$${salt}$${Buffer.from(hash).toString("hex")}`; }
export async function verifyPassword(password, stored) { const [kind,salt,hex]=String(stored||"").split("$"); if(kind!=="scrypt"||!salt||!hex)return false; const expected=Buffer.from(hex,"hex"); const actual=Buffer.from(await scrypt(password,salt,expected.length,{N:16384,r:8,p:1,maxmem:64*1024*1024})); return expected.length===actual.length&&crypto.timingSafeEqual(expected,actual); }
function b64(value){return Buffer.from(typeof value==="string"?value:JSON.stringify(value)).toString("base64url");}
export function signSession(email,secret){const now=Math.floor(Date.now()/1000),header=b64({alg:"HS256",typ:"JWT"}),payload=b64({sub:email,iat:now,exp:now+7*24*60*60,jti:crypto.randomBytes(16).toString("base64url")});const unsigned=`${header}.${payload}`,sig=crypto.createHmac("sha256",secret).update(unsigned).digest("base64url");return `${unsigned}.${sig}`;}
export function verifySession(token,secret){try{const [header,payload,sig]=String(token||"").split(".");if(!header||!payload||!sig)return null;const expected=crypto.createHmac("sha256",secret).update(`${header}.${payload}`).digest();const actual=Buffer.from(sig,"base64url");if(expected.length!==actual.length||!crypto.timingSafeEqual(expected,actual))return null;const data=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));if(typeof data.sub!=="string"||!Number.isFinite(data.exp)||data.exp<=Math.floor(Date.now()/1000))return null;return data;}catch{return null;}}
// A domain-separated, opaque binding for a verified session. Never expose the
// cookie, email, or JWT claims to the resume feature.
export function sessionResumeScope(token, secret) {
  if (typeof secret !== "string" || secret.length < 32) return null;
  const data = verifySession(token, secret);
  // Legacy sessions remain usable, but cannot safely bind a new resume record.
  if (!data || typeof data.jti !== "string" || !/^[A-Za-z0-9_-]{22}$/.test(data.jti)) return null;
  return crypto.createHmac("sha256", secret).update("testcoz:resume-scope:v1\0").update(String(token)).digest("base64url");
}
export function cookieValue(req,name){const cookies=String(req.headers.cookie||"").split(";");for(const part of cookies){const [key,...rest]=part.trim().split("=");if(key===name){try{return decodeURIComponent(rest.join("="));}catch{return "";}}}return "";}
export function sessionCookie(token){return `testcoz_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`;}
export function clearSessionCookie(){return "testcoz_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT";}
