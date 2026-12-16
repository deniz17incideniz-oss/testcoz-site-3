(function () {
  'use strict';
  const synthesis = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  let cleanup = function () {};
  function stop() { if (synthesis) synthesis.cancel(); }
  function mount(container, question) {
    cleanup();
    if (!container || !synthesis || typeof Utterance !== 'function' || typeof synthesis.getVoices !== 'function') return;
    let active = true;
    const refresh = function () {
      if (!active) return;
      let voices;
      try { voices = synthesis.getVoices().filter(voice => voice.localService === true && typeof voice.lang === 'string'); }
      catch (_) { container.replaceChildren(); return; }
      const supported = ['tr', 'en'].map(lang => ({lang, voice:voices.find(v => v.lang.toLowerCase().split('-')[0] === lang)})).filter(x => x.voice);
      container.replaceChildren();
      if (!supported.length) return;
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'Okuma dili');
      supported.forEach(({lang}) => { const option=document.createElement('option'); option.value=lang; option.textContent=lang === 'tr' ? 'Türkçe' : 'English'; select.append(option); });
      const read = document.createElement('button'); read.type='button'; read.className='btn btn-outline btn-sm'; read.textContent='Soruyu ve seçenekleri oku';
      const halt = document.createElement('button'); halt.type='button'; halt.className='btn btn-ghost btn-sm'; halt.textContent='Okumayı durdur';
      read.addEventListener('click', function () {
        const voice = supported.find(item => item.lang === select.value)?.voice;
        if (!voice || voice.localService !== true) return;
        stop();
        const clean = value => String(value || '').replace(/\*\*/g, '');
        const text = [clean(question.question), ...question.choices.map((choice, i) => String.fromCharCode(65+i) + '. ' + clean(choice))].join('. ');
        const utterance = new Utterance(text); utterance.voice=voice; utterance.lang=voice.lang; synthesis.speak(utterance);
      });
      halt.addEventListener('click', stop);
      container.append(select, read, halt);
    };
    const onHidden = () => { if (document.hidden) stop(); };
    synthesis.addEventListener?.('voiceschanged', refresh);
    document.addEventListener('visibilitychange', onHidden);
    window.addEventListener('pagehide', stop);
    cleanup = function () { active=false; stop(); synthesis.removeEventListener?.('voiceschanged', refresh); document.removeEventListener('visibilitychange', onHidden); window.removeEventListener('pagehide', stop); };
    refresh();
  }
  function dispose() { cleanup(); cleanup=function () {}; }
  window.TestCozQuestionAudio = { mount, dispose };
})();
