(function () {
  'use strict';
  const catalog = window.TESTCOZ_CATALOG;
  const manifest = window.TESTCOZ_QUICK_TESTS;
  const params = new URLSearchParams(location.search);
  const controls = ['grade', 'subject', 'topic', 'difficulty', 'testNumber'].map(id => document.getElementById(id));
  const [gradeSelect, subjectSelect, topicSelect, difficultySelect, numberSelect] = controls;
  const status = document.getElementById('status');
  const labels = { kolay: 'Kolay', orta: 'Orta', zor: 'Zor' };
  const initial = [params.get('sinif'), params.get('ders'), params.get('konu'), params.get('zorluk') || 'kolay', params.get('test') || '1'];
  const extraTopics = document.getElementById('extraTopics');
  const questionLimit = document.getElementById('questionLimit');
  const rawLimit = params.get('soruSayisi');
  if (rawLimit && /^(?:[1-9]|10)$/.test(rawLimit)) questionLimit.value = rawLimit;

  function setOptions(select, options, preferred) {
    select.replaceChildren();
    options.forEach(([value, label]) => select.add(new Option(label, String(value))));
    if (options.some(([value]) => String(value) === String(preferred))) select.value = String(preferred);
  }
  function unique(items) { return [...new Set(items)]; }
  function updateSelectors(start, preferred) {
    if (start <= 0) setOptions(gradeSelect, unique(manifest.map(t => t.classLevel)).sort().map(g => [g, catalog.grades[g].name]), preferred[0]);
    const grade = Number(gradeSelect.value);
    const gradeTests = manifest.filter(t => t.classLevel === grade);
    const gradeInfo = catalog.grades[grade];
    if (start <= 1) setOptions(subjectSelect, gradeInfo.subjects.filter(s => gradeTests.some(t => t.subject === s.id)).map(s => [s.id, s.name]), preferred[1]);
    const subject = gradeInfo.subjects.find(s => s.id === subjectSelect.value);
    const subjectTests = gradeTests.filter(t => t.subject === subject.id);
    if (start <= 2) setOptions(topicSelect, subject.topics.filter(t => subjectTests.some(item => item.topic === t.id)).map(t => [t.id, t.name]), preferred[2]);
    const topicTests = subjectTests.filter(t => t.topic === topicSelect.value);
    if (start <= 3) setOptions(difficultySelect, ['kolay', 'orta', 'zor'].filter(d => topicTests.some(t => t.difficulty === d)).map(d => [d, labels[d]]), preferred[3]);
    if (start <= 4) setOptions(numberSelect, unique(topicTests.filter(t => t.difficulty === difficultySelect.value).map(t => t.testNumber)).sort((a, b) => a - b).map(n => [n, 'Test ' + n]), preferred[4]);
  }
  const levels = document.getElementById('levels');
  const overrides = new Map();
  const counts = params.has('adetler') ? params.get('adetler').split(',') : null;
  (params.get('ekKonular') || '').split(',').forEach((id,i) => {
    if (counts?.[i]) overrides.set(id, counts[i]);
  });
  function renderExtra(preferred) {
    levels.replaceChildren();
    for (const option of gradeSelect.options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option.text;
      button.setAttribute('aria-pressed',String(option.selected));
      button.onclick = () => {
        if (gradeSelect.value === option.value) return;
        gradeSelect.value = option.value;
        gradeSelect.dispatchEvent(new Event('change',{bubbles:true}));
        levels.children[gradeSelect.selectedIndex].focus();
      };
      levels.append(button);
    }
    extraTopics.replaceChildren();
    const grade = Number(gradeSelect.value);
    const subject = catalog.grades[grade]?.subjects.find(item => item.id === subjectSelect.value);
    if (!subject) return;
    const available = subject.topics.filter(topic => topic.id !== topicSelect.value && manifest.some(test =>
      test.classLevel === grade && test.subject === subject.id && test.topic === topic.id && test.difficulty === difficultySelect.value && test.testNumber === Number(numberSelect.value)));
    available.forEach(topic => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox'; input.value = topic.id; input.checked = preferred.includes(topic.id);
      label.append(input, document.createTextNode(topic.name));
      const count = document.createElement('input');
      count.type = 'number'; count.min = 1; count.max = 10;
      count.setAttribute('aria-label',topic.name + ' soru sayısı');
      count.placeholder = questionLimit.value;
      count.value = overrides.get(topic.id) || '';
      count.hidden = count.disabled = !input.checked;
      input.onchange = () => {count.hidden = count.disabled = !input.checked;};
      count.oninput = () => overrides.set(topic.id, count.value);
      const row = document.createElement('div');
      row.append(label,count);
      extraTopics.append(row);
    });
    if (!available.length) extraTopics.textContent = 'Bu seçim için başka uygun konu bulunmuyor.';
  }
  updateSelectors(0, initial);
  renderExtra((params.get('ekKonular') || '').split(',').filter(Boolean));
  controls.forEach((control, index) => control.addEventListener('change', () => {
    if (index <= 1) overrides.clear();
    const selected = index <= 1 ? [] : [...extraTopics.querySelectorAll('input:checked')].map(input => input.value);
    if (index < 4) updateSelectors(index + 1, []);
    renderExtra(selected);
  }));
  document.getElementById('selector').addEventListener('submit', event => {
    event.preventDefault();
    const next = new URLSearchParams({ sinif: gradeSelect.value, ders: subjectSelect.value, konu: topicSelect.value, zorluk: difficultySelect.value, test: numberSelect.value });
    const limit = Number(questionLimit.value);
    if (!Number.isInteger(limit) || limit < 1 || limit > 10) { status.textContent = 'Her konu için 1 ile 10 arasında soru seç.'; questionLimit.focus(); return; }
    const selected = [...extraTopics.querySelectorAll('input:checked')].map(input => input.value);
    if (selected.length) next.set('ekKonular', selected.join(','));
    if (limit !== 10) next.set('soruSayisi', String(limit));
    if (selected.some(id => overrides.get(id))) next.set('adetler',selected.map(id => overrides.get(id) || '').join(','));
    for (const id of ['includeAnswers','includeExplanations']) {
      if (document.getElementById(id).checked) next.set(id,'1');
    }
    const target = new URL('calisma-kagidi.html?' + next.toString() + '#preview', location.href);
    if (target.pathname === location.pathname && target.search === location.search) {
      history.replaceState(null, '', target);
      location.reload();
    } else {
      location.assign(target);
    }
  });

  questionLimit.oninput = () => extraTopics.querySelectorAll('input[type=number]').forEach(el => {el.placeholder = questionLimit.value;});
  const form = document.getElementById('selector');
  const summary = document.getElementById('selectionSummary');
  function summarize() {
    const base = questionLimit.value;
    const entries = [[topicSelect.selectedOptions[0]?.text, base]];
    for (const checkbox of extraTopics.querySelectorAll('input:checked')) {
      entries.push([checkbox.parentElement.textContent, checkbox.closest('div').querySelector('input[type=number]').value || base]);
    }
    summary.replaceChildren();
    const title = document.createElement('strong');
    const valid = entries.every(([name,n]) => name && /^(?:[1-9]|10)$/.test(n));
    title.textContent = valid
      ? entries.length + ' konu · ' + entries.reduce((sum, [,n]) => sum + Number(n), 0) + ' soru'
      : 'Soru sayısını kontrol et';
    summary.append(title);
    if (valid) for (const [name,n] of entries) {
      const tag = document.createElement('span');
      tag.textContent = name + ' × ' + n;
      summary.append(tag);
    }
  }
  form.addEventListener('input', summarize);
  form.addEventListener('change', summarize);
  summarize();
  const print = document.getElementById('printButton');
  document.getElementById('selector').addEventListener('input', event => {
    if (event.target.closest('.print-controls')) return;
    document.getElementById('sheet').hidden = true;
    document.getElementById('blank').hidden = false;
    print.disabled = true;
    status.textContent = 'Yeni seçimi görmek için “Testi göster” düğmesine bas.';
  });
  gradeSelect.addEventListener('change', () => gradeSelect.dispatchEvent(new Event('input',{bubbles:true})));
  if (!params.has('sinif') || !document.getElementById('questions')) {
    status.textContent = 'Bir test seçerek çalışma kâğıdını hazırlayabilirsin.';
    return;
  }
  const tests = window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS || []);
  const grade = Number(params.get('sinif'));
  const difficulty = params.get('zorluk') || 'kolay';
  const testNumber = Number(params.get('test') || 1);
  const extras = (params.get('ekKonular') || '').split(',').filter(Boolean);
  const requestedTopics = [params.get('konu'), ...extras];
  const testFor = id => tests.find(t => t.classLevel === grade && t.subject === params.get('ders') && t.topic === id && t.difficulty === difficulty && t.testNumber === testNumber);
  const selectedTests = requestedTopics.map(testFor);
  const gradeInfo = catalog.grades[grade];
  const subject = gradeInfo && gradeInfo.subjects.find(s => s.id === params.get('ders'));
  const topic = subject && subject.topics.find(t => t.id === params.get('konu'));
  if ((counts && (counts.length !== extras.length || counts.some(n => n && !/^(?:[1-9]|10)$/.test(n)))) || !gradeInfo || !subject || !topic || new Set(requestedTopics).size !== requestedTopics.length || extras.length > subject.topics.length || (rawLimit !== null && !/^(?:[1-9]|10)$/.test(rawLimit)) || selectedTests.some(test => !test || !test.questions.length)) {
    status.textContent = 'Bu test bulunamadı. Yukarıdan mevcut bir test seçebilirsin.';
    return;
  }
  const limit = rawLimit ? Number(rawLimit) : 10;
  const limits = [limit, ...extras.map((_,i) => Number(counts?.[i] || limit))];
  const seen = new Set();
  const selectedQuestions = selectedTests.flatMap((test,i) => test.questions.slice(0, limits[i])).filter(question => {
    if (seen.has(question.id)) return false;
    seen.add(question.id); return true;
  });

  if (selectedQuestions.length !== limits.reduce((sum,n) => sum+n,0)) {
    status.textContent = 'Yeterli sayıda farklı soru bulunamadı. Soru sayısını azalt.';
    return;
  }
  document.getElementById('blank').hidden = true;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function formatted(tag, className, value) {
    const node = element(tag, className);
    const parts = String(value || '').split(/(\*\*[^*\n]+\*\*)/g);
    parts.forEach(part => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) node.append(element('strong', '', part.slice(2, -2)));
      else node.append(document.createTextNode(part));
    });
    return node;
  }
  const questions = document.getElementById('questions');
  const answerList = document.getElementById('answerList');
  const explanationList = document.getElementById('explanationList');
  const images = [];
  const letters = ['A', 'B', 'C', 'D', 'E'];
  selectedQuestions.forEach(question => {
    const item = element('li');
    item.append(formatted('p', 'question-text', question.question));
    if (question.image) {
      const image = element('img', 'question-image');
      const url = new URL(question.image, location.href);
      // Only render local question assets; never load external content from data.
      if (url.origin === location.origin && url.pathname.startsWith(new URL('images/tests/', location.href).pathname)) image.src = url.href;
      image.alt = question.imageAlt || 'Soru görseli';
      item.append(image);
      images.push(image);
    }
    const choices = element('ol', 'choices');
    question.choices.forEach((choice, index) => {
      const option = element('li');
      option.append(element('span', 'choice-letter', letters[index] + ')'), formatted('span', 'choice-text', choice));
      choices.append(option);
    });
    item.append(choices);
    questions.append(item);
    answerList.append(element('li', '', letters[question.correctAnswer] || 'Belirtilmemiş'));
    explanationList.append(formatted('li', 'explanation-text', question.explanation || 'Bu soru için açıklama bulunmuyor.'));
  });
  const topicNames = requestedTopics.map(id => subject.topics.find(item => item.id === id)?.name || '');
  document.getElementById('testTitle').textContent = topicNames.join(' + ') + ' · ' + labels[difficulty] + ' Test ' + testNumber;
  document.getElementById('testSubtitle').textContent = gradeInfo.name + ' · ' + subject.name + ' · ' + selectedQuestions.length + ' soru';
  document.getElementById('sheet').hidden = false;
  ['Answers', 'Explanations'].forEach(name => {
    const checkbox = document.getElementById('include' + name);
    const section = document.getElementById(name.toLowerCase());
    checkbox.checked = params.get(checkbox.id) === '1';
    section.hidden = !checkbox.checked;
    checkbox.addEventListener('change', () => { section.hidden = !checkbox.checked; });
  });
  const printButton = document.getElementById('printButton');
  printButton.addEventListener('click', () => window.print());
  status.textContent = images.length ? 'Soru görselleri yükleniyor…' : 'Çalışma kâğıdı hazır.';
  Promise.all(images.map(image => new Promise(resolve => {
    if (image.complete) return resolve(image.naturalWidth > 0);
    image.addEventListener('load', () => resolve(true), { once: true });
    image.addEventListener('error', () => resolve(false), { once: true });
  }))).then(results => {
    if (document.getElementById('sheet').hidden) return;
    if (results.every(Boolean)) { status.textContent = 'Çalışma kâğıdı hazır.'; printButton.disabled = false; }
    else status.textContent = 'Bir veya daha fazla soru görseli yüklenemedi. Eksik görselle yazdırmamak için bağlantını kontrol edip sayfayı yenile.';
  });
})();
