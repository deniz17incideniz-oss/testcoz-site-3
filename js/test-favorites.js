(function () {
  'use strict';
  const KEY = 'testcoz-test-favorites-v1';
  const EPOCH = 'testcoz-resume-auth-epoch-v1';
  const allowed = window.TESTCOZ_QUICK_TESTS || [];
  const catalog = window.TESTCOZ_CATALOG;
  const safeMessages = new Set(['Oturum doğrulanamadı.', 'Bu özellik için yeniden giriş yapmalısın.', 'Favoriler okunamadı.', 'Oturum değişti. Favorileri yeniden aç.', 'En fazla 200 test kaydedebilirsin.']);
  const messageFor = (error, fallback) => safeMessages.has(error?.message) ? error.message : fallback;
  const identity = item => [Number(item.classLevel), item.subject, item.topic, item.difficulty, Number(item.testNumber)].join('|');
  const known = new Map(allowed.map(item => [identity(item), item]));

  async function getScope() {
    const response = await fetch('/api/session', { cache:'no-store', credentials:'same-origin', headers:{Accept:'application/json'} });
    if (response.status === 401) return 'guest';
    if (!response.ok) throw new Error('Oturum doğrulanamadı.');
    const result = await response.json();
    if (!result.success || !/^[A-Za-z0-9_-]{43}$/.test(result.resumeScope || '')) throw new Error('Bu özellik için yeniden giriş yapmalısın.');
    return result.resumeScope;
  }
  function getList(scope) {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return [];
    const saved = JSON.parse(raw);
    if (!saved || saved.scope !== scope) { sessionStorage.removeItem(KEY); return []; }
    const list = saved.items;
    if (!Array.isArray(list) || list.length > 200 || !list.every(value => typeof value === 'string' && known.has(value))) throw new Error('Favoriler okunamadı.');
    return [...new Set(list)];
  }
  function writeList(scope, list) {
    sessionStorage.setItem(KEY, JSON.stringify({scope, items:list}));
    if (JSON.stringify(getList(scope)) !== JSON.stringify(list)) throw new Error('Favoriler kaydedilemedi.');
  }
  function url(item) {
    return '/test.html?' + new URLSearchParams({sinif:item.classLevel, ders:item.subject, konu:item.topic, zorluk:item.difficulty, test:item.testNumber});
  }
  function label(item) {
    const grade = catalog.grades[item.classLevel];
    const subject = grade && grade.subjects.find(s => s.id === item.subject);
    const topic = subject && subject.topics.find(t => t.id === item.topic);
    if (!grade || !subject || !topic) return null;
    return grade.name + ' · ' + subject.name + ' · ' + topic.name + ' · ' + item.difficulty + ' · Test ' + item.testNumber;
  }
  function start({container, current}) {
    let scope = null, serial = 0, busy = false;
    const status = document.createElement('p');
    status.setAttribute('role','status');
    const controls = document.createElement('div');
    container.append(status,controls);
    function hide(message) { controls.replaceChildren(); status.textContent = message; }
    function button(text, action) {
      const element = document.createElement('button');
      element.type = 'button'; element.className = 'btn btn-outline btn-sm'; element.textContent = text;
      element.addEventListener('click', action); return element;
    }
    async function checked(attempt) {
      const next = await getScope();
      if (attempt !== serial) throw new Error('Doğrulama yenilendi.');
      let changed = false;
      if (scope !== null && scope !== next) {
        sessionStorage.removeItem(KEY);
        changed = true;
      }
      scope = next;
      return changed;
    }
    async function mutate(update, fallback) {
      if (busy) return;
      busy = true;
      controls.querySelectorAll('button').forEach(item => { item.disabled = true; });
      const attempt = ++serial;
      try {
        if (await checked(attempt)) throw new Error('Oturum değişti. Favorileri yeniden aç.');
        const next = update(getList(scope));
        if (next.length > 200) throw new Error('En fazla 200 test kaydedebilirsin.');
        writeList(scope, next);
        if (attempt === serial) render(next);
      } catch (error) {
        if (attempt === serial) hide(messageFor(error, fallback));
      } finally {
        busy = false;
        if (attempt === serial) controls.querySelectorAll('button').forEach(item => { item.disabled = false; });
      }
    }
    function render(list) {
      controls.replaceChildren();
      const mode = scope === 'guest' ? 'Misafir' : 'Oturum';
      status.textContent = mode + ' favorileri bu sekmeye özeldir; uzun süreli saklama için kullanma.';
      if (current) {
        const id = identity(current);
        if (!known.has(id)) return hide('Bu test favorilere eklenemiyor.');
        const saved = list.includes(id);
        controls.append(button(saved ? 'Favoriden çıkar' : 'Bu testi favorilere ekle', function () {
          mutate(fresh => fresh.includes(id) ? fresh.filter(key => key !== id) : [...fresh, id], 'Favoriler kaydedilemedi. Tarayıcı depolamasını kontrol et.');
        }));
        const link = document.createElement('a'); link.className = 'btn btn-outline btn-sm'; link.href='/favoriler.html'; link.textContent='Favorilerim'; controls.append(' ',link);
      } else {
        if (!list.length) { const empty=document.createElement('p'); empty.textContent='Henüz favori testin yok. Bir testte “Bu testi favorilere ekle” seçeneğini kullanabilirsin.'; controls.append(empty); return; }
        const ul=document.createElement('ul'); ul.className='favorite-list';
        list.forEach(id => {
          const item=known.get(id), text=label(item); if (!text) return;
          const li=document.createElement('li'), a=document.createElement('a'); a.href=url(item); a.textContent=text;
          const remove=button('Kaldır',function () {
            mutate(fresh => fresh.filter(key=>key!==id), 'Favori kaldırılamadı. Tarayıcı depolamasını kontrol et.');
          });
          remove.setAttribute('aria-label',text + ' favorisini kaldır'); li.append(a,remove); ul.append(li);
        }); controls.append(ul);
      }
    }
    async function load() {
      const attempt=++serial; hide('Favoriler kontrol ediliyor…');
      try { await checked(attempt); const list=getList(scope); if (attempt===serial) render(list); }
      catch (error) { if (attempt===serial) hide(messageFor(error, 'Favoriler şu anda kullanılamıyor.')); }
    }
    window.addEventListener('storage', event => { if (event.key===EPOCH) { ++serial; hide('Oturum değişti. Favoriler yenileniyor…'); load(); } });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
    load();
  }
  window.TestCozFavorites = { start };
})();
