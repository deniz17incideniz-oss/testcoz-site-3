(function () {
  'use strict';
  const catalog = window.TESTCOZ_CATALOG;
  const manifest = window.TESTCOZ_QUICK_TESTS;
  if (!catalog || !catalog.grades || !Array.isArray(manifest) || !manifest.length) return;

  const app = document.getElementById('search-app');
  const form = document.getElementById('search-form');
  const query = document.getElementById('query');
  const grade = document.getElementById('grade');
  const subject = document.getElementById('subject');
  const topic = document.getElementById('topic');
  const difficulty = document.getElementById('difficulty');
  const count = document.getElementById('result-count');
  const list = document.getElementById('results-list');
  const more = document.getElementById('more');
  const suggestions = document.getElementById('tool-suggestions');
  const toolLinks = document.getElementById('tool-links');
  const labels = { kolay:'Kolay', orta:'Orta', zor:'Zor' };
  const pageSize = 12;
  let visible = pageSize;
  let matching = [];

  function normalize(value) {
    return String(value).toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  const records = manifest.map(function (entry) {
    const gradeInfo = catalog.grades[entry.classLevel];
    const subjectInfo = gradeInfo && gradeInfo.subjects.find(item => item.id === entry.subject);
    const topicInfo = subjectInfo && subjectInfo.topics.find(item => item.id === entry.topic);
    if (!gradeInfo || !subjectInfo || !topicInfo || !labels[entry.difficulty]) return null;
    const title = `${gradeInfo.name} ${subjectInfo.name} · ${topicInfo.name}`;
    const words = normalize(`${gradeInfo.name} ${subjectInfo.name} ${subjectInfo.id} ${topicInfo.name} ${topicInfo.id} ${labels[entry.difficulty]} test ${entry.testNumber}`).split(' ');
    const topicWords = normalize(`${topicInfo.name} ${topicInfo.id}`).split(' ');
    return { ...entry, gradeName:gradeInfo.name, subjectName:subjectInfo.name, topicName:topicInfo.name, title, words, topicWords };
  }).filter(Boolean);
  if (!records.length) return;

  function option(select, value, label) { select.add(new Option(label, String(value))); }
  function fillSelect(select, defaultLabel, items) {
    const old = select.value;
    select.replaceChildren(new Option(defaultLabel, ''));
    items.forEach(([value, label]) => option(select, value, label));
    if (items.some(([value]) => String(value) === old)) select.value = old;
  }
  function choicesFrom(entries, key, labelKey) {
    const seen = new Map();
    entries.forEach(item => seen.set(item[key], item[labelKey]));
    return [...seen].sort((a,b) => String(a[1]).localeCompare(String(b[1]), 'tr'));
  }
  fillSelect(grade, 'Tüm sınıflar', choicesFrom(records, 'classLevel', 'gradeName'));
  function refreshFilters() {
    const gradeRecords = records.filter(item => !grade.value || String(item.classLevel) === grade.value);
    fillSelect(subject, 'Tüm dersler', choicesFrom(gradeRecords, 'subject', 'subjectName'));
    const subjectRecords = gradeRecords.filter(item => !subject.value || item.subject === subject.value);
    fillSelect(topic, 'Tüm konular', choicesFrom(subjectRecords, 'topic', 'topicName'));
  }
  refreshFilters();

  // A single insertion, deletion or substitution is accepted for longer words.
  function oneEdit(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else { i++; j++; }
    }
    return edits + (i < a.length || j < b.length ? 1 : 0) <= 1;
  }
  const aliases = { saat:['saat','zaman'], aile:['aile','family'], carpim:['carpim','carpma'], ingilizce:['ingilizce','english'] };
  function tokenMatches(token, words) {
    const terms = aliases[token] || [token];
    return terms.some(term => words.some(word => /^\d+$/.test(term) ? word === term : word.includes(term) || (term.length >= 5 && oneEdit(term, word))));
  }

  function parseQuery(value) {
    const grades = [];
    const testNumbers = [];
    const remainder = normalize(value)
      .replace(/\b(\d+)\s+sinif\b/g, (_, number) => { grades.push(Number(number)); return ' '; })
      .replace(/\bsinif\s+(\d+)\b/g, (_, number) => { grades.push(Number(number)); return ' '; })
      .replace(/\btest\s+(\d+)\b/g, (_, number) => { testNumbers.push(Number(number)); return ' '; })
      .replace(/\b(\d+)\s+test\b/g, (_, number) => { testNumbers.push(Number(number)); return ' '; });
    return { grades, testNumbers, tokens: remainder.split(' ').filter(Boolean) };
  }

  function link(text, href) { const node = document.createElement('a'); node.textContent = text; node.href = href; return node; }
  function appendCard(item) {
    const li = document.createElement('li'); li.className = 'result-card';
    const heading = document.createElement('h3'); heading.textContent = item.title;
    const meta = document.createElement('p'); meta.className = 'result-meta'; meta.textContent = `${labels[item.difficulty]} · Test ${item.testNumber}`;
    const actions = document.createElement('div'); actions.className = 'result-actions';
    const slug = `${item.classLevel}-sinif-${item.subject}-${item.topic}-${item.difficulty}-test-${item.testNumber}`;
    const params = new URLSearchParams({ sinif:String(item.classLevel), ders:item.subject, konu:item.topic, zorluk:item.difficulty, test:String(item.testNumber) });
    const workshop = window.TestCozLearningLinks?.workshop(item.classLevel,item.subject,item.topic);
    if (workshop) actions.append(link('Atölyede keşfet',workshop));
    actions.append(link('Teste git', `tests/${slug}.html`), link('Çalışma kâğıdı', `calisma-kagidi.html?${params}`));
    li.append(heading, meta, actions); list.append(li);
  }

  function showTools() {
    const names = new Set();
    matching.forEach(function (item) {
      if (item.subject !== 'matematik') return;
      const name = normalize(item.topicName);
      if (name.includes('kesir')) names.add('kesirler');
      if (name.includes('zaman')) names.add('saatler');
      if (name.includes('carpma')) names.add('çarpma');
      if (name.includes('sayilar')) { names.add('sayı doğrusu'); names.add('basamak değeri'); }
    });
    // Atölye sayfasında seçimi kullanıcı yapar; doğrudan açılmış gibi gösterme.
    const selected = [...names];
    suggestions.hidden = !selected.length;
    toolLinks.replaceChildren();
    if (selected.length) {
      toolLinks.append(document.createTextNode(`Bu konular için ${selected.join(', ')} modellerini `), link('Öğrenme Atölyesi’nde', 'ogren/index.html'), document.createTextNode(' seçebilirsin.'));
    }
  }
  function render() {
    list.replaceChildren();
    count.textContent = `${matching.length} test bulundu`;
    if (!matching.length) {
      const empty = document.createElement('li'); empty.className = 'empty';
      const message = document.createElement('p'); message.textContent = 'Bu seçimle eşleşen test bulunamadı. Farklı bir kelime deneyebilir veya filtreleri temizleyebilirsin.';
      empty.append(message); list.append(empty);
    } else matching.slice(0, visible).forEach(appendCard);
    more.hidden = visible >= matching.length;
    showTools();
  }
  function update() {
    const parsed = parseQuery(query.value);
    matching = records.filter(item =>
      (!grade.value || String(item.classLevel) === grade.value) &&
      (!subject.value || item.subject === subject.value) &&
      (!topic.value || item.topic === topic.value) &&
      (!difficulty.value || item.difficulty === difficulty.value) &&
      parsed.grades.every(value => item.classLevel === value) &&
      parsed.testNumbers.every(value => item.testNumber === value) &&
      parsed.tokens.every(token => /^\d+$/.test(token) ? item.topicWords.includes(token) : tokenMatches(token, item.words))
    );
    visible = pageSize;
    render();
  }
  grade.addEventListener('change', function () { refreshFilters(); update(); });
  subject.addEventListener('change', function () { refreshFilters(); update(); });
  topic.addEventListener('change', update);
  difficulty.addEventListener('change', update);
  query.addEventListener('input', update);
  form.addEventListener('submit', function (event) { event.preventDefault(); update(); });
  document.getElementById('clear-filters').addEventListener('click', function () {
    form.reset(); refreshFilters(); update(); query.focus();
  });
  more.addEventListener('click', function () {
    const previousCount = visible;
    visible += pageSize;
    render();
    const firstNewLink = list.children[previousCount]?.querySelector('a');
    if (firstNewLink) firstNewLink.focus();
  });
  update();
  document.getElementById('search-fallback').hidden = true;
  app.hidden = false;
})();
