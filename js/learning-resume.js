(function () {
  'use strict';

  const EPOCH = 'testcoz-resume-auth-epoch-v1';
  const MAX_AGE = 24 * 60 * 60 * 1000;

  async function digest(bytes) {
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async function fingerprint(test) {
    const images = [...new Set(test.questions.map(question => question.image).filter(Boolean))];
    const imageHashes = await Promise.all(images.map(async image => {
      const url = new URL(image, location.href);
      if (url.origin !== location.origin) throw new Error('external image');
      const response = await fetch(url.href, { cache:'no-store', credentials:'same-origin' });
      if (!response.ok) throw new Error('image unavailable');
      return [image, await digest(await response.arrayBuffer())];
    }));
    const questions = test.questions.map(question => [
      question.id, question.question, question.choices, question.correctAnswer,
      question.explanation, question.image || '', question.imageAlt || ''
    ]);
    return digest(new TextEncoder().encode(JSON.stringify([1, test.slug, questions, imageHashes])));
  }

  function validRecord(record, test, mode) {
    return record && record.version === 1 && record.slug === test.slug && record.mode === mode &&
      typeof record.scope === 'string' && typeof record.fingerprint === 'string' &&
      Number.isFinite(record.updatedAt) && Date.now() >= record.updatedAt && Date.now() - record.updatedAt <= MAX_AGE &&
      Number.isInteger(record.index) && record.index >= 0 && record.index < test.questions.length &&
      Array.isArray(record.answers) && record.answers.length === test.questions.length &&
      record.answers.every((answer, index) => answer === null ||
        (Number.isInteger(answer) && answer >= 0 && answer < test.questions[index].choices.length));
  }

  function start(options) {
    const normal = options.normal === true;
    const mode = normal ? 'normal' : 'learning';
    const KEY = normal ? 'testcoz-normal-resume-v1' : 'testcoz-learning-resume-v1';
    const { test, container, getState, restore, clearAnswers, questionArea } = options;
    const box = document.createElement('section');
    box.className = normal ? 'normal-resume' : 'learning-resume';
    box.setAttribute('aria-label', 'Kaldığın yerden devam');
    container.after(box);
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    const controls = document.createElement('div');
    box.append(message, controls);
    let scope = null, version = null, enabled = false, suspended = false, serial = 0, lifecycle = 0;
    let observedEpoch = null;

    function forget() { try { sessionStorage.removeItem(KEY); } catch (_) {} }
    function readEpoch() { return localStorage.getItem(EPOCH) || ''; }
    function hideAnswers() { questionArea.hidden = true; }
    function showAnswers() { questionArea.hidden = false; }
    function button(label, action) {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'btn btn-outline btn-sm'; el.textContent = label;
      el.addEventListener('click', action); controls.append(el); return el;
    }
    function unavailable(text) {
      lifecycle++;
      enabled = false; scope = null; version = null; forget(); clearAnswers(); hideAnswers();
      controls.replaceChildren();
      message.textContent = text;
      button('Yeni çalışma başlat', function () {
        suspended = false; clearAnswers(); showAnswers(); controls.replaceChildren();
        message.textContent = 'Önceki cevaplar temizlendi. Bu çalışma otomatik kaydedilmiyor.';
      });
    }
    async function currentScope() {
      const response = await fetch('/api/session', { cache:'no-store', credentials:'same-origin', headers:{ Accept:'application/json' } });
      if (!response.ok) throw new Error('session unavailable');
      const data = await response.json();
      if (!data.success || !/^[A-Za-z0-9_-]{43}$/.test(data.resumeScope || '')) throw new Error('invalid scope');
      return data.resumeScope;
    }
    function save() {
      if (!enabled || suspended || !scope || !version) return;
      try {
        if (readEpoch() !== observedEpoch) return unavailable('Oturum değiştiği için bu sekmedeki kayıt temizlendi.');
        const state = getState();
        sessionStorage.setItem(KEY, JSON.stringify({ version:1, slug:test.slug, mode, scope,
          fingerprint:version, index:state.index, answers:state.answers, updatedAt:Date.now() }));
      } catch (_) { unavailable('Bu sekmede kayıt yapılamıyor. Önceki cevaplar temizlendi.'); }
    }
    function finish() {
      lifecycle++;
      const saved = enabled;
      enabled = false;
      if (!normal || saved) forget();
      controls.replaceChildren();
      message.textContent = normal && !saved ? '' : 'Çalışma tamamlandı; bu sekmedeki devam kaydı temizlendi.';
    }
    function reset() {
      lifecycle++;
      if (!normal || enabled) forget();
      enabled = false; version = null; controls.replaceChildren();
      message.textContent = 'Yeni çalışma başladı; kaldığın yeri hatırlatmak için tekrar seçim yapabilirsin.';
      offer();
    }
    async function verify(expected, expectedEpoch) {
      const mine = ++serial;
      const actual = await currentScope();
      if (mine !== serial || readEpoch() !== expectedEpoch || (expected && actual !== expected)) throw new Error('scope changed');
      return actual;
    }
    function offer() {
      controls.replaceChildren();
      button('Bu sekmede kaldığım yeri hatırla', async function () {
        const operation = ++lifecycle;
        controls.replaceChildren(); message.textContent = 'Oturum ve test içeriği kontrol ediliyor…';
        try {
          const epoch = readEpoch();
          const current = await verify(scope, epoch);
          const testVersion = await fingerprint(test);
          const checked = await verify(current, epoch);
          if (document.hidden) throw new Error('page hidden');
          if (operation !== lifecycle) return;
          scope = checked; version = testVersion; observedEpoch = epoch; enabled = true;
          message.textContent = 'Açık: Cevapların yalnız bu sekmede tutulur. Çıkışta, oturum veya test içeriği değişince silinir; 24 saat sonra yeniden açılmaz.';
          save();
        } catch (_) {
          if (operation !== lifecycle) return;
          scope = null; version = null; enabled = false; forget(); controls.replaceChildren();
          message.textContent = 'Oturum veya test içeriği doğrulanamadı. Kayıt açılmadı; çalışmana devam edebilirsin.';
        }
      });
    }
    async function initialize() {
      const operation = ++lifecycle;
      let record;
      try {
        if (!window.crypto || !crypto.subtle || typeof TextEncoder === 'undefined') throw new Error('unsupported');
        observedEpoch = readEpoch();
        const raw = sessionStorage.getItem(KEY);
        record = raw ? JSON.parse(raw) : null;
        if (normal && record?.slug !== test.slug && record?.mode === mode && Date.now() - record.updatedAt <= MAX_AGE) record = null;
        if (record && !validRecord(record, test, mode)) { forget(); record = null; }
        if (normal && !record) {
          message.textContent = 'Giriş yaptıysan bu testi 24 saat boyunca aynı sekmede sürdürebilirsin. Yeni bir normal test kaydı öncekini değiştirir.';
          offer();
          return;
        }
        if (record) { hideAnswers(); message.textContent = 'Önceki çalışmayı açmadan önce oturum doğrulanıyor…'; }
        scope = await verify(null, observedEpoch);
        if (operation !== lifecycle) return;
        if (!record) {
          message.textContent = 'İstersen öğrenme çalışmanı yalnız bu sekmede hatırlatabilirsin. Oturum açık olmalı; kayıt 24 saat sonra kullanılamaz.';
          offer(); return;
        }
        const currentVersion = await fingerprint(test);
        await verify(scope, observedEpoch);
        if (operation !== lifecycle) return;
        if (record.scope !== scope || record.fingerprint !== currentVersion) {
          forget(); showAnswers(); message.textContent = 'Oturum veya test içeriği değiştiği için eski kayıt temizlendi.'; offer(); return;
        }
        version = currentVersion;
        message.textContent = normal ? 'Bu sekmede yarım kalan bir test bulundu.' : 'Bu sekmede yarım kalan bir öğrenme çalışması bulundu. Devam edebilir veya yeniden başlayabilirsin.';
        button('Kaldığım yerden devam et', async function () {
          const operation = ++lifecycle;
          controls.replaceChildren(); message.textContent = 'Oturum yeniden doğrulanıyor…';
          try {
            await verify(record.scope, observedEpoch);
            if (Date.now() - record.updatedAt > MAX_AGE || await fingerprint(test) !== record.fingerprint) throw new Error('expired');
            await verify(record.scope, observedEpoch);
            if (document.hidden) throw new Error('page hidden');
            if (operation !== lifecycle) return;
            enabled = true; suspended = false; restore(record); showAnswers();
            message.textContent = 'Kaldığın yerden devam ediyorsun. Cevaplar yalnız bu sekmede tutulur; çıkışta veya içerik değişince silinir.';
            save();
          } catch (_) { if (operation === lifecycle) unavailable('Oturum veya test içeriği doğrulanamadı. Önceki cevaplar temizlendi.'); }
        });
        button('Yeniden başla', function () { forget(); clearAnswers(); showAnswers(); message.textContent = 'Yeni çalışma başladı.'; offer(); });
      } catch (_) {
        if (operation !== lifecycle) return;
        forget(); showAnswers();
        controls.replaceChildren();
        message.textContent = 'Kaldığın yeri hatırlama yalnız doğrulanmış oturumda kullanılabilir. Bu çalışmaya kaydetmeden devam edebilirsin.';
      }
    }

    window.addEventListener('storage', function (event) {
      if (event.key !== EPOCH) return;
      if (enabled || questionArea.hidden) {
        serial++; unavailable('Oturum değiştiği için bu sekmedeki kayıt temizlendi.');
      } else if (scope) {
        serial++; lifecycle++; scope = null; controls.replaceChildren(); forget();
        message.textContent = 'Oturum değişti. Kaldığın yeri hatırlama kapalı; çalışmana devam edebilirsin.';
      }
    });
    document.addEventListener('visibilitychange', async function () {
      if (!enabled) return;
      if (document.hidden) { suspended = true; hideAnswers(); return; }
      const operation = ++lifecycle;
      try {
        await verify(scope, observedEpoch);
        if (enabled && await fingerprint(test) !== version) throw new Error('content changed');
        await verify(scope, observedEpoch);
        if (operation !== lifecycle) return;
        suspended = false; showAnswers(); save();
      } catch (_) { if (operation === lifecycle) unavailable('Oturum veya test içeriği doğrulanamadı. Önceki cevaplar temizlendi.'); }
    });
    initialize();
    return { save, finish, reset, activeScope: () => enabled ? scope : undefined };
  }
  window.TestCozLearningResume = { start };
})();
