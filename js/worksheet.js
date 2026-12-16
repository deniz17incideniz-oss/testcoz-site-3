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
  function renderExtra(preferred) {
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
      label.append(input, document.createTextNode(topic.name)); extraTopics.append(label);
    });
    if (!available.length) extraTopics.textContent = 'Bu seçim için başka uygun konu bulunmuyor.';
  }
  updateSelectors(0, initial);
  renderExtra((params.get('ekKonular') || '').split(',').filter(Boolean));
  controls.forEach((control, index) => control.addEventListener('change', () => {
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
    location.href = 'calisma-kagidi.html?' + next.toString();
  });

  if (!params.has('sinif')) {
    status.textContent = 'Yukarıdan bir test seçerek çalışma kâğıdını hazırlayabilirsin.';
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
  if (!gradeInfo || !subject || !topic || new Set(requestedTopics).size !== requestedTopics.length || extras.length > subject.topics.length || (rawLimit !== null && !/^(?:[1-9]|10)$/.test(rawLimit)) || selectedTests.some(test => !test || !test.questions.length)) {
    status.textContent = 'Bu test bulunamadı. Yukarıdan mevcut bir test seçebilirsin.';
    return;
  }
  const limit = rawLimit ? Number(rawLimit) : 10;
  const seen = new Set();
  const selectedQuestions = selectedTests.flatMap(test => test.questions.slice(0, limit)).filter(question => {
    if (seen.has(question.id)) return false;
    seen.add(question.id); return true;
  });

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
    if (results.every(Boolean)) { status.textContent = 'Çalışma kâğıdı hazır.'; printButton.disabled = false; }
    else status.textContent = 'Bir veya daha fazla soru görseli yüklenemedi. Eksik görselle yazdırmamak için bağlantını kontrol edip sayfayı yenile.';
  });
})();
