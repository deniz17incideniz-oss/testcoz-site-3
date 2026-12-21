import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { renderLearningVisual } from "./render-learning-visual.mjs";
import { getTopicMeta } from "../data/topic-meta.mjs";

const links = {window:{}};
vm.runInNewContext(fs.readFileSync("js/learning-links.js", "utf8"), {...links, URLSearchParams});
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync("data/test-normalizer.js", "utf8"), context);
for (const file of fs.readdirSync("data/tests").filter((name) => name.endsWith(".js")).sort()) {
  vm.runInContext(fs.readFileSync(path.join("data/tests", file), "utf8"), context);
}
const tests = context.window.TestCozTestNormalizer.normalizeAllTests(context.window.TESTCOZ_TESTS || []).filter((test) => test.classLevel <= 4);
const imageDir = path.resolve("images/tests");
const pageDir = path.resolve("tests");
fs.mkdirSync(imageDir, { recursive: true });
fs.mkdirSync(pageDir, { recursive: true });

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]);
}

function shape(kind, x, y, size, color = "#2563EB", rotate = 0) {
  if (kind === "star") { const points=Array.from({length:10},(_,i)=>{const r=size*(i%2?.22:.5),a=-Math.PI/2+i*Math.PI/5;return `${x+Math.cos(a)*r},${y+Math.sin(a)*r}`;}).join(" ");return `<polygon points="${points}" fill="${color}"/>`; }
  if (kind === "key" || kind === "key-small") { const scale=kind==="key-small"?.6:1;return `<g transform="translate(${x} ${y}) scale(${scale})"><circle cx="-15" cy="0" r="15" fill="none" stroke="${color}" stroke-width="7"/><path d="M0 0h40m-12 0v14m12-14v14" stroke="${color}" stroke-width="7"/></g>`; }
  const transform = `transform="rotate(${rotate} ${x} ${y})"`;
  if (kind === "circle") return `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="${color}"/>`;
  if (kind === "triangle") return `<polygon points="${x},${y - size / 2} ${x - size / 2},${y + size / 2} ${x + size / 2},${y + size / 2}" fill="${color}" ${transform}/>`;
  if (kind === "rectangle") return `<rect x="${x - size * .65}" y="${y - size * .4}" width="${size * 1.3}" height="${size * .8}" rx="8" fill="${color}" ${transform}/>`;
  return `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" rx="8" fill="${color}" ${transform}/>`;
}

function flattenData(data) {
  if (!data) return [];
  if (data.text) return [data.text];
  if (data.labeled) return data.labeled.map((item) => `${item.label}: ${item.value} TL`);
  if (data.values) return data.values.map((value) => `${value} TL`);
  if (data.groups) return data.groups.map((item) => `${item.label}: ${item.count}`);
  if (data.items && data.items.every((item) => typeof item === "object" && "value" in item)) return data.items.map((item) => `${item.label}: ${item.value}`);
  if (data.left && data.right) return [`${data.left.label}: ${data.left.value}`, `${data.right.label}: ${data.right.value}`];
  if (data.steps) return data.steps.map((step, index) => `${index + 1}. ${step}`);
  if (data.first || data.second) return [data.first, data.second].filter(Boolean);
  if (data.large || data.small) return [`Büyük birim: ${data.large}`, `Küçük birim: ${data.small}`];
  return Object.entries(data).filter(([, value]) => ["string", "number"].includes(typeof value)).map(([key, value]) => `${key}: ${value}`);
}

function renderSvg(question) {
  const { type, title, data } = question.visual;
  const colors = ["#2563EB", "#F59E0B", "#10B981", "#EF4444", "#8B5CF6"];
  const namedColor = (label, fallback) => { const text=String(label).toLocaleLowerCase("tr-TR"); return Object.entries({mavi:"#2563eb",sarı:"#d97706",kırmızı:"#dc2626",yeşil:"#059669",mor:"#7c3aed"}).find(([name])=>text.includes(name))?.[1] || fallback; };
  let art = "";
  const special = renderLearningVisual(type, data, esc, shape);
  const height = special?.height || 300;
  const visualWidth = special?.width || 720;

  if (special) { art = special.art; } else if (["chart", "bars"].includes(type) && data.items) {
    const max = Math.max(...data.items.map((item) => item.value), 1);
    art = data.items.map((item, index) => {
      const x = 70 + index * (560 / data.items.length);
      const height = 125 * item.value / max;
      return `<rect x="${x}" y="${235 - height}" width="${Math.min(90, 440 / data.items.length)}" height="${height}" rx="10" fill="${namedColor(item.label, colors[index % colors.length])}"/><text x="${x + 35}" y="${255}" text-anchor="middle" class="label">${esc(item.label)}</text><text x="${x + 35}" y="${225 - height}" text-anchor="middle" class="value">${item.value}</text>`;
    }).join("");
  } else if (type === "dots" && data.groups) {
    art = data.groups.map((group, groupIndex) => {
      const startX = 70 + groupIndex * (580 / data.groups.length);
      const dots = group.label === "?" ? `<text x="${startX+25}" y="145" class="equation">?</text>` : Array.from({ length: group.count }, (_, index) => `<circle cx="${startX + (index % 6) * 24}" cy="${120 + Math.floor(index / 6) * 24}" r="8" fill="${namedColor(group.label, colors[groupIndex % colors.length])}"/>`).join("");
      return `${dots}<text x="${startX + 55}" y="215" text-anchor="middle" class="label">${esc(group.label)}</text>`;
    }).join("");
  } else if (type === "numberLine") {
    const start = data.start ?? 0;
    const end = data.end ?? 20;
    const width = 570;
    art = `<line x1="75" y1="175" x2="645" y2="175" stroke="#334155" stroke-width="4"/>` +
      Array.from({ length: end - start + 1 }, (_, index) => {
        const value = start + index;
        const x = 75 + width * index / (end - start);
        return `<line x1="${x}" y1="165" x2="${x}" y2="185" stroke="#334155" stroke-width="2"/><text x="${x}" y="210" text-anchor="middle" class="small">${value}</text>`;
      }).join("") +
      (data.arrow || []).map((value, index) => `<circle cx="${75 + width * (value - start) / (end - start)}" cy="150" r="10" fill="${colors[index % colors.length]}"/>`).join("");
  } else if (type === "coins") {
    const values = data.values || (data.labeled || []).map((item) => item.value);
    art = values.map((value, index) => {
      const x = 100 + index * (520 / Math.max(values.length - 1, 1));
      const label = data.labeled?.[index]?.label;
      return `<circle cx="${x}" cy="155" r="48" fill="#FEF3C7" stroke="#D97706" stroke-width="5"/><text x="${x}" y="162" text-anchor="middle" class="coin">${value} TL</text>${label ? `<text x="${x}" y="225" text-anchor="middle" class="label">${esc(label)}</text>` : ""}`;
    }).join("");
  } else if (["equation"].includes(type)) {
    art = `<rect x="105" y="105" width="510" height="105" rx="22" fill="#EFF6FF" stroke="#60A5FA" stroke-width="4"/><text x="360" y="173" text-anchor="middle" class="equation">${esc(data.text)}</text>`;
  } else if (["pattern", "shapes", "shapeSet", "shapePattern", "rotatedShapes"].includes(type)) {
    const source = data.shapes || data.items || data.labeled || [];
    art = source.map((item, index) => {
      const kind = typeof item === "string" ? item : (item.shape || item.kind);
      const x = 85 + index * (550 / Math.max(source.length - 1, 1));
      if (kind === "?") return `<text x="${x}" y="180" text-anchor="middle" class="equation">?</text>`;
      if (["red", "blue", "green", "yellow"].includes(kind)) return `<rect x="${x - 28}" y="127" width="56" height="56" rx="12" fill="${kind}"/>`;
      return `${shape(kind, x, 155, 60, colors[index % colors.length], item.rotate || 0)}${item.label || item.id ? `<text x="${x}" y="225" text-anchor="middle" class="label">${esc(item.label || item.id)}</text>` : ""}`;
    }).join("");
  } else if (type === "pictograph" && data.items) {
    art = data.items.map((item, row) => {
      const dots = Array.from({ length: item.symbols }, (_, index) => `<circle cx="${235 + index * 65}" cy="${130 + row * 75}" r="20" fill="${colors[row % colors.length]}"/>`).join("");
      return `<text x="185" y="${137 + row * 75}" text-anchor="end" class="label">${esc(item.label)}</text>${dots}`;
    }).join("") + `<text x="360" y="275" text-anchor="middle" class="small">Her simge ${data.unit} veriyi gösterir.</text>`;
  } else if (type === "balance" && data.left && data.right) {
    art = `<line x1="360" y1="115" x2="360" y2="235" stroke="#475569" stroke-width="8"/><line x1="170" y1="145" x2="550" y2="145" stroke="#475569" stroke-width="7"/><circle cx="170" cy="180" r="55" fill="#DBEAFE"/><circle cx="550" cy="180" r="55" fill="#FEF3C7"/><text x="170" y="176" text-anchor="middle" class="value">${esc(data.left.label)}</text><text x="170" y="200" text-anchor="middle" class="small">${data.left.value}</text><text x="550" y="176" text-anchor="middle" class="value">${esc(data.right.label)}</text><text x="550" y="200" text-anchor="middle" class="small">${data.right.value}</text>`;
  } else {
    const lines = flattenData(data).slice(0, 6);
    art = lines.map((line, index) => `<rect x="${80 + (index % 3) * 195}" y="${105 + Math.floor(index / 3) * 80}" width="170" height="58" rx="14" fill="${colors[index % colors.length]}18" stroke="${colors[index % colors.length]}" stroke-width="3"/><text x="${165 + (index % 3) * 195}" y="${140 + Math.floor(index / 3) * 80}" text-anchor="middle" class="label">${esc(line)}</text>`).join("");
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${visualWidth} ${height}" role="img" aria-labelledby="title desc"><title id="title">${esc(title)}</title><desc id="desc">${esc(question.question)}</desc><style>.title{font:700 24px Arial,sans-serif;fill:#1E3A8A}.label{font:600 15px Arial,sans-serif;fill:#334155}.small{font:500 14px Arial,sans-serif;fill:#475569}.value{font:700 17px Arial,sans-serif;fill:#1E293B}.coin{font:700 18px Arial,sans-serif;fill:#92400E}.equation{font:700 36px Arial,sans-serif;fill:#1E3A8A}</style><rect width="${visualWidth}" height="${height}" rx="24" fill="#F8FAFC"/><rect x="18" y="18" width="${visualWidth-36}" height="${height-36}" rx="20" fill="#fff" stroke="#DBEAFE" stroke-width="3"/><text x="${visualWidth/2}" y="65" text-anchor="middle" class="title">${esc(title)}</text>${art}</svg>`;
}

function pageHtml(test) {
  const meta = getTopicMeta(test, test.questions);
  const related = tests.filter(t => t.classLevel === test.classLevel && t.subject === test.subject && t.topic === test.topic && t.slug !== test.slug);
  const minutes = Math.ceil(test.questions.reduce((sum,q) => sum + q.estimatedTimeSeconds, 0) / 60);
  const query = `sinif=${test.classLevel}&ders=${test.subject}&konu=${test.topic}&zorluk=${test.difficulty}&test=${test.testNumber}`;
  const label = test.difficulty.charAt(0).toLocaleUpperCase("tr-TR") + test.difficulty.slice(1);
  const lower = label.toLocaleLowerCase("tr-TR");
  const skills = meta.skills.slice(0, 2).map(skill => '“' + skill + '”').join(' ve ');
  const action = test.testNumber > 1 ? 'İkinci sette farklı sorular çöz, açıklamaları karşılaştır.'
    : { kolay: 'Temel bilgilerini kontrol et.', orta: 'İpuçlarını karşılaştır, çözümünü kontrol et.', zor: 'Zorlandığın soruların çözümünü incele.' }[test.difficulty];
  const runnerUrl = `../test.html?${query.replaceAll("&", "&amp;")}`;
  const workshop = links.window.TestCozLearningLinks.workshop(test.classLevel,test.subject,test.topic);
  const workshopLink = workshop ? ' <a href="' + workshop.replaceAll('&','&amp;') + '">Atölyede keşfet</a>' : '';
  const worksheetUrl = `../calisma-kagidi.html?${query.replaceAll("&", "&amp;")}`;
  const subjectUrl = `../ders/${test.classLevel}-sinif-${test.subject}.html`;
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${test.classLevel}. Sınıf ${esc(test.subjectName)} – ${esc(test.topicName)} ${label} Test ${test.testNumber} | TestÇöz</title>
  <meta name="description" content="${test.classLevel}. sınıf ${esc(test.subjectName)} · ${esc(test.topicName)} – ${test.questions.length} soruluk ${lower} test. ${esc(skills)} üzerine çalış. ${esc(action)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://testcoz.pro/${test.pageUrl}">
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <header class="site-header"><div class="header-inner"><a href="../index.html" class="logo"><span class="logo-icon">T</span><span class="logo-text">Test<span>Çöz</span></span></a><nav class="main-nav"><a href="../index.html">Ana Sayfa</a><a href="../sinif-${test.classLevel}.html">Sınıf</a><a href="${subjectUrl}">Ders</a><a href="../rehber/ilkokulda-duzenli-test-cozme.html">Rehber</a></nav><button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menüyü aç veya kapat" aria-expanded="false"><span></span><span></span><span></span></button></div></header>
  <nav class="mobile-nav" id="mobileMenu"><a href="../index.html">Ana Sayfa</a><a href="../sinif-${test.classLevel}.html">${test.classLevel}. Sınıf</a><a href="${subjectUrl}">${esc(test.subjectName)}</a><a href="../rehber/ilkokulda-duzenli-test-cozme.html">Rehber</a></nav>
  <main>
    <div class="container"><nav class="breadcrumb"><a href="../index.html">Ana Sayfa</a><span>›</span><a href="../sinif-${test.classLevel}.html">${test.classLevel}. Sınıf</a><span>›</span><a href="${subjectUrl}">${esc(test.subjectName)}</a><span>›</span><span>${esc(test.topicName)} · ${esc(label)} Test ${test.testNumber}</span></nav></div>
    <section class="section test-landing-section"><div class="container"><article class="study-content test-landing">
      <span class="eyebrow">${test.classLevel}. Sınıf ${esc(test.subjectName)} • ${label} Seviye • ${test.questions.length} Soru</span>
      <h1>${test.classLevel}. Sınıf ${esc(test.subjectName)} ${esc(test.topicName)} ${label} Test ${test.testNumber}</h1>
      <div class="test-landing-actions"><a class="btn btn-primary btn-lg" href="${runnerUrl}">Teste Başla</a><a class="btn btn-secondary btn-lg" href="${subjectUrl}">Konuya Geri Dön</a></div>
      <p class="study-access-links"><a href="${runnerUrl}&amp;mod=ogrenme">Öğrenme modunda çöz</a> <a href="${worksheetUrl}">Çalışma kâğıdını hazırla</a>${workshopLink}</p>
      <p>${esc(meta.description)}</p>
      <h2>Bu testte neler var?</h2>
      <ul><li>Soru sayısı: ${test.questions.length}</li><li>Seviye: ${label}</li><li>Ders: ${esc(test.subjectName)}</li><li>Konu: ${esc(test.topicName)}</li><li>Yaklaşık süre: ${minutes} dakika; bu bir süre sınırı değildir.</li></ul>
      <h2>Bu test hangi becerileri geliştirir?</h2>
      <ul>${meta.skills.map(skill => `<li>${esc(skill)}</li>`).join("")}</ul>
      <h2>Öğrenme hedefleri</h2><ul>${meta.learningGoals.map(goal => `<li>${esc(goal)}</li>`).join("")}</ul>
      <h2>Sık yapılan hatalar</h2><ul>${meta.commonMistakes.map(mistake => `<li>${esc(mistake)}</li>`).join("")}</ul>
      <h2>Teste başlamadan önce</h2><p>${esc(meta.preparationTip)}</p>
      <details class="sample-question"><summary>Bu seviyeden örnek bir soruyu incele</summary><p>${esc(test.questions[0].question)}</p>${test.questions[0].image ? `<img src="../${esc(test.questions[0].image)}" alt="${esc(test.questions[0].imageAlt)}" width="720" height="320" loading="lazy" class="question-image">` : ""}<ul>${test.questions[0].choices.map(c=>`<li>${esc(c)}</li>`).join("")}</ul><details><summary>Çözümü gör</summary><p>${esc(test.questions[0].explanation)}</p></details></details>
      <h2>Testi bitirdikten sonra ne yapmalısın?</h2><p>${esc(meta.afterTestTip)}</p><h3>Veliler için kısa öneri</h3><p>${esc(meta.parentTip)}</p><p>Sonuç ekranındaki Yanlışlarını Öğren bağlantısıyla boş ve yanlış sorularına dön. Açıklamayı okuduktan sonra çözüm yolunu kendi sözlerinle anlat.</p>
      <nav aria-label="Aynı konunun diğer seviyeleri" class="difficulty-actions">${related.map(t=>`<a class="difficulty-link" href="../${t.pageUrl}">${esc(t.difficulty)} · Test ${t.testNumber}</a>`).join("")}</nav>
      <p class="study-note">Öğrenme alanı: ${esc(test.topicName)}. Buradaki beceriler çalışma odağını anlatır; resmî MEB öğrenme çıktısı kodları değildir. testcoz.pro, Millî Eğitim Bakanlığı’nın resmî sitesi değildir.</p>
      <p class="study-note">Testleri kayıt olmadan çözebilirsiniz. İsteğe bağlı kayıt, günlük hedef ve öğrenci paneli gibi ek özellikler için sunulur.</p>
    </article></div></section>
  </main>
  <footer class="site-footer"><div class="container"><div class="footer-bottom"><p>© 2026 testcoz.pro. Tüm hakları saklıdır.</p><div class="footer-bottom-links"><a href="../gizlilik-politikasi.html">Gizlilik</a><a href="../kullanim-sartlari.html">Şartlar</a><a href="../iletisim.html">İletişim</a></div></div></div></footer>
  <script src="../js/main.js"></script>
</body>
</html>
`;
}

let imageCount = 0;
for (const test of tests) {
  const html = pageHtml(test)
    .replace("<head>", `<head>\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1287455375559097" crossorigin="anonymous"></script>`);
  fs.writeFileSync(test.pageUrl, html, "utf8");
  for (const question of test.questions) {
    if (!question.image || !question.visual) continue;
    fs.writeFileSync(question.image, renderSvg(question), "utf8");
    imageCount += 1;
  }
}

console.log(`✓ ${tests.length} test sayfası ve ${imageCount} SVG oluşturuldu.`);
