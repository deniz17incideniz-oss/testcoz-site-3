(function () {
  const utils = window.TestCozUtils;
  const catalog = window.TESTCOZ_CATALOG;
  const params = utils.getParams();
  const learningMode = params.mod === "ogrenme";
  const classLevel = Number(params.sinif);
  const testNumber = Number(params.test || 1);
  const difficulty = params.zorluk || "kolay";
  const tests = window.TestCozTestNormalizer
    ? window.TestCozTestNormalizer.normalizeAllTests(window.TESTCOZ_TESTS || [])
    : (window.TESTCOZ_TESTS || []);
  const test = tests.find(function (item) {
    return item.classLevel === classLevel && item.subject === params.ders && item.topic === params.konu && item.difficulty === difficulty && item.testNumber === testNumber;
  });
  const grade = catalog.grades[classLevel];
  const subject = grade && grade.subjects.find(function (item) { return item.id === params.ders; });
  const topic = subject && subject.topics.find(function (item) { return item.id === params.konu; });
  const letters = ["A", "B", "C", "D", "E"];
  let currentIndex = 0;
  let answers = test ? new Array(test.questions.length).fill(null) : [];
  let resumeControl = null;

  // Some authored questions use paired ** markers for emphasis. Escape the
  // content first so that markup in question data can never become HTML.
  function formatQuestionText(value) {
    return utils.escapeHtml(value).replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  }

  function labelDifficulty() {
    return difficulty.charAt(0).toLocaleUpperCase("tr-TR") + difficulty.slice(1);
  }

  function topicUrl() {
    return "ders/" + classLevel + "-sinif-" + encodeURIComponent(params.ders || "") + ".html";
  }

  function renderBreadcrumb() {
    if (!grade || !subject || !topic) return;
    document.getElementById("breadcrumb").innerHTML = '<a href="index.html">Ana Sayfa</a><span class="breadcrumb-sep">›</span>' +
      '<a href="sinif-' + classLevel + '.html">' + utils.escapeHtml(grade.name) + '</a><span class="breadcrumb-sep">›</span>' +
      '<a href="' + topicUrl() + '">' + utils.escapeHtml(subject.name) + '</a><span class="breadcrumb-sep">›</span>' +
      '<span class="breadcrumb-current">' + utils.escapeHtml(topic.name) + '</span>';
  }

  function renderPurpose() {
    const box = document.getElementById("testPurposeBox");
    if (!box || !grade || !subject || !topic) return;
    const label = labelDifficulty();
    box.innerHTML = learningMode
      ? '<details><summary>Öğrenme modu hakkında</summary><p>Bir cevap seçtiğinde geri bildirim ve çözümü görürsün. İstersen yeniden deneyebilirsin. Bu çalışma normal test sonuçlarına kaydedilmez.</p></details>'
      : '<details><summary>Bu test hakkında</summary><p>' + utils.escapeHtml(topic.name) + ' konusunu ' + utils.escapeHtml(label.toLocaleLowerCase("tr-TR")) + ' seviyede çalış. 10 soruyu kendi hızında çöz; sonunda yanlış ve boş soruların açıklamalarını incele.</p></details>';
  }

  function showUnavailable() {
    document.getElementById("testTitle").textContent = "Test bulunamadı";
    document.getElementById("testSubtitle").textContent = "Konu sayfasına dönerek geçerli bir test seçebilirsiniz.";
    const purpose = document.getElementById("testPurposeBox");
    if (purpose) purpose.style.display = "none";
    const box = document.getElementById("comingSoonBox");
    box.style.display = "";
    box.querySelector("a").href = grade && subject ? topicUrl() : "index.html";
  }

  function updateProgress() {
    const progress = Math.round(((currentIndex + 1) / test.questions.length) * 100);
    const bar = document.getElementById("testBarFill");
    bar.style.width = progress + "%";
    bar.closest("[role=progressbar]").setAttribute("aria-valuenow", String(progress));
    document.querySelector(".test-counter").textContent = "Soru " + (currentIndex + 1) + " / " + test.questions.length;
    document.querySelector(".test-score").textContent = answers.filter(function (answer) { return answer !== null; }).length + " Cevaplandı";
  }

  function renderQuestion(focusQuestion = true) {
    window.TestCozQuestionAudio?.dispose();
    const question = test.questions[currentIndex];
    const selected = answers[currentIndex];
    const image = question.image
      ? '<img class="question-image" src="' + utils.escapeHtml(question.image) + '" alt="' + utils.escapeHtml(question.imageAlt || "Soru görseli") + '" width="720" height="' + (window.TESTCOZ_IMAGE_DIMENSIONS?.[question.image]?.[1] || 320) + '" decoding="async">'
      : "";
    const choices = question.choices.map(function (choice, index) {
      const selectedClass = selected === index ? " is-selected" : "";
      return '<button type="button" class="option-btn' + selectedClass + '" data-choice="' + index + '" aria-pressed="' + (selected === index) + '">' +
        '<span class="option-letter">' + letters[index] + '</span><span>' + formatQuestionText(choice) + '</span></button>';
    }).join("");

    document.getElementById("questionArea").innerHTML = '<div class="question-card">' + image +
      '<p class="question-text" tabindex="-1">' + formatQuestionText(question.question) + '</p><div class="question-audio" role="group" aria-label="Sesli okuma"></div><div class="options-grid">' + choices + '</div>' +
      (learningMode ? '<div id="learningFeedback" role="status" aria-live="polite"></div>' : '') +
      '<a class="report-question" href="mailto:iletisim@testcoz.pro?subject=' + encodeURIComponent('Soruda hata bildirimi') + '&amp;body=' + encodeURIComponent('Sınıf: '+classLevel+'\nDers: '+subject.name+'\nKonu: '+topic.name+'\nZorluk: '+difficulty+'\nTest: '+testNumber+'\nSoru: '+(currentIndex+1)+'\nSoru kimliği: '+question.id+'\nHata açıklaması: ') + '">Soruda hata mı var?</a>' +
      '<div class="test-nav"><button type="button" class="btn btn-outline btn-sm" id="previousQuestion"' + (currentIndex === 0 ? " disabled" : "") + '>← Önceki</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="skipQuestion">Geç</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="nextQuestion">' + (currentIndex === test.questions.length - 1 ? "Testi Bitir" : "Sonraki Soru →") + '</button></div></div>';
    updateProgress();
    window.TestCozQuestionAudio?.mount(document.querySelector('.question-audio'), question);
    if (learningMode && selected !== null) showLearningFeedback(question, selected);
    if (focusQuestion) document.querySelector(".question-text").focus({preventScroll:true});

    document.querySelectorAll("[data-choice]").forEach(function (button) {
      button.addEventListener("click", function () {
        answers[currentIndex] = Number(button.dataset.choice);
        document.querySelectorAll("[data-choice]").forEach(function(option) {
          const active = option === button;
          option.classList.toggle("is-selected", active);
          option.setAttribute("aria-pressed", String(active));
        });
        updateProgress();
        if (learningMode) showLearningFeedback(question, answers[currentIndex]);
        if (resumeControl) resumeControl.save();
      });
    });
    document.getElementById("previousQuestion").addEventListener("click", function () {
      if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
        if (resumeControl) resumeControl.save();
      }
    });
    document.getElementById("skipQuestion").addEventListener("click", function (event) { if(event.detail > 1)return; answers[currentIndex] = null; goNext(); });
    document.getElementById("nextQuestion").addEventListener("click", function(event) { if(event.detail <= 1)goNext(); });
  }

  function showLearningFeedback(question, selected) {
    const feedback = document.getElementById("learningFeedback");
    const correct = selected === question.correctAnswer;
    feedback.className = "explanation-box";
    feedback.innerHTML = '<strong>' + (correct ? 'Doğru, güzel ilerliyorsun!' : 'Bu cevap doğru değil. Bir kez daha deneyebilirsin.') + '</strong><p><strong>Çözüm:</strong> ' + formatQuestionText(question.explanation) + '</p>';
  }

  function showLearningResult() {
    if (resumeControl) resumeControl.finish();
    document.getElementById("questionArea").style.display = "none";
    document.getElementById("testBarFill").style.width = "100%";
    document.querySelector("[role=progressbar]").setAttribute("aria-valuenow", "100");
    document.querySelector(".test-counter").textContent = "Çalışma tamamlandı";
    document.querySelector(".test-score").textContent = "Öğrenme modu";
    const resultArea = document.getElementById("resultArea");
    resultArea.style.display = "";
    resultArea.setAttribute("tabindex", "-1");
    resultArea.innerHTML = '<div class="result-card"><h2>Çalışmanı tamamladın</h2><p>Çözümleri inceleyerek tekrar yapabilirsin. Bu çalışma normal test sonuçlarına kaydedilmez.</p><div class="result-actions"><button type="button" class="btn btn-primary" id="restartLearning">Yeniden Çalış</button>' + continuationLinks() + '</div></div>';
    document.getElementById("restartLearning").addEventListener("click", function () {
      answers = new Array(test.questions.length).fill(null);
      currentIndex = 0;
      resultArea.style.display = "none";
      document.getElementById("questionArea").style.display = "";
      renderQuestion();
      if (resumeControl) resumeControl.reset();
    });
    resultArea.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:"smooth"});
  }

  function goNext() {
    if (currentIndex < test.questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
      if (resumeControl) resumeControl.save();
    } else {
      window.TestCozQuestionAudio?.dispose();
      if (learningMode) showLearningResult();
      else showResult();
    }
  }

  // Work only with the questions and answers from this result. Never submit a second score.
  function attachRetry(resultArea, reviewIndexes) {
    if (!reviewIndexes.length) return;
    const review = resultArea.querySelector('#wrongReview');
    const entries = [...review.querySelectorAll('.wrong-item')];
    const panel = document.createElement('div');
    panel.className = 'retry-panel';
    const status = document.createElement('p');
    status.setAttribute('role','status');
    status.textContent = 'Yalnız bu sonuç ekranında tekrar yapabilirsin. İlk puanın değişmez.';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'btn btn-outline';
    toggle.textContent = 'Yanlış ve boş soruları tekrar çöz';
    panel.append(toggle, status);
    review.querySelector('h2').after(panel);
    let active = false;
    const completed = new Set();
    const update = () => {
      status.textContent = 'Tekrarda doğru çözülen soru sayısı ' + completed.size + ' / ' + entries.length + '. İlk puanın değişmez.';
    };
    const groups = entries.map((entry,i) => {
      const question = test.questions[reviewIndexes[i]];
      const group = document.createElement('div');
      group.className = 'retry-choices';
      group.hidden = true;
      const message = document.createElement('p');
      message.setAttribute('role','status');
      question.choices.forEach((choice,index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-outline';
        button.textContent = String.fromCharCode(65 + index) + ') ' + choice.replaceAll('**','');
        button.addEventListener('click', () => {
          if (completed.has(i)) return;
          if (index !== question.correctAnswer) {
            message.textContent = 'Bu seçenek doğru değil. Bir kez daha dene.';
            return;
          }
          completed.add(i);
          message.textContent = 'Doğru! ' + question.explanation.replaceAll('**','');
          group.querySelectorAll('button').forEach(b => b.disabled = true);
          update();
        });
        group.append(button);
      });
      group.append(message);
      entry.append(group);
      return group;
    });
    toggle.addEventListener('click', () => {
      active = !active;
      groups.forEach((group,i) => {
        entries[i].querySelectorAll(':scope > dl, :scope > p').forEach(node => node.hidden = active);
        group.hidden = !active;
      });
      toggle.textContent = active ? 'İlk cevaplarımı ve çözümleri göster' : 'Yanlış ve boş soruları tekrar çöz';
      update();
    });
  }

  async function saveResultIfPossible(summary) {
    const statusBox = document.getElementById("resultSaveStatus");
    if (!statusBox || !test || !test.slug) return;
    try {
      const submittedAnswers = answers.slice();
      const { resultVersion } = await import("./result-version.js");
      const version = await resultVersion(test.questions);
      const response = await fetch("/api/save-test-result", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          testSlug: test.slug,
          resumeScope: summary.resumeScope,
          classLevel: test.classLevel,
          subject: test.subject,
          topic: test.topic,
          difficulty: test.difficulty,
          answers: submittedAnswers,
          resultVersion: version,
          correctCount: summary.correct,
          wrongCount: summary.wrong,
          blankCount: summary.empty,
          wrongQuestionIds: summary.wrongQuestionIds,
          blankQuestionIds: summary.blankQuestionIds,
          wrongSkills: summary.wrongSkills,
          blankSkills: summary.blankSkills,
          wrongQuestionTypes: summary.wrongQuestionTypes,
          blankQuestionTypes: summary.blankQuestionTypes
        })
      });
      const result = await response.json().catch(function () { return {}; });
      if (response.status === 409 && result?.code === "CONTENT_CHANGED") {
        statusBox.textContent = "Sorular güncellendi. Bu sonuç yalnızca ekranda gösteriliyor. Yeni sorular için sayfayı yenileyebilirsin.";
        return;
      }
      if (response.status === 401) {
        statusBox.className = "result-save-note";
        statusBox.innerHTML = 'Sonuçlarınızı kaydetmek ve eksiklerinize göre kişiye özel testler almak için isteğe bağlı olarak <a href="giris.html">giriş yapabilirsiniz</a>.';
        return;
      }
      if (!response.ok) throw new Error(result.message || "Sonuç kaydedilemedi.");
      statusBox.className = "result-save-note success";
      statusBox.textContent = result.message || "Sonuçlarınız kaydedildi. Eksiklerinize göre kişiye özel test önerileri panelinizde güncellendi.";
    } catch (error) {
      statusBox.className = "result-save-note";
      statusBox.textContent = "Test sonucunuz ekranda gösterildi. Kalıcı kayıt şu anda tamamlanamadı; test çözmeye devam edebilirsiniz.";
    }
  }

  function continuationLinks() {
    const nextLevel = {kolay:"orta", orta:"zor"}[difficulty];
    const next = tests.find(t => t.classLevel === classLevel && t.subject === test.subject && t.topic === test.topic && t.difficulty === nextLevel);
    const similar = tests.find(t => t.classLevel === classLevel && t.subject === test.subject && t.topic !== test.topic && t.difficulty === difficulty);
    const workshop = window.TestCozLearningLinks && window.TestCozLearningLinks.workshop(classLevel, test.subject, test.topic);
    const worksheet = 'calisma-kagidi.html?' + new URLSearchParams({sinif:classLevel, ders:test.subject, konu:test.topic, zorluk:difficulty, test:testNumber});
    return (workshop ? '<a class="btn btn-outline" href="' + utils.escapeHtml(workshop) + '">Konuyu atölyede keşfet</a>' : '') +
      '<a class="btn btn-outline" href="' + utils.escapeHtml(worksheet) + '">Bu testin çalışma kâğıdı</a>' +
      (next ? '<a class="btn btn-outline" href="'+utils.escapeHtml(next.pageUrl)+'">Bir Üst Seviyeyi Dene</a>' : '') +
      (similar ? '<a class="btn btn-outline" href="'+utils.escapeHtml(similar.pageUrl)+'">Benzer Test Çöz</a>' : '') +
      '<a class="btn btn-outline" href="'+utils.escapeHtml(test.pageUrl)+'">Konuya Dön</a>';
  }

  function showResult() {
    const resumeScope = resumeControl?.activeScope();
    resumeControl?.finish();
    const correct = answers.filter(function (answer, index) { return answer === test.questions[index].correctAnswer; }).length;
    const wrongIndexes = answers.map(function (answer, index) { return answer !== null && answer !== test.questions[index].correctAnswer ? index : -1; }).filter(function (index) { return index >= 0; });
    const reviewIndexes = answers.map(function (answer, index) { return answer === null || answer !== test.questions[index].correctAnswer ? index : -1; }).filter(function (index) { return index >= 0; });
    const empty = answers.filter(function (answer) { return answer === null; }).length;
    const wrongQuestionIds = wrongIndexes.map(function (index) { return test.questions[index].id; });
    const blankQuestionIds = answers.map(function (answer, index) { return answer === null ? test.questions[index].id : ""; }).filter(Boolean);
    const wrongSkills = wrongIndexes.map(function (index) { return test.questions[index].skill; }).filter(Boolean);
    const blankSkills = answers.map(function (answer, index) { return answer === null ? test.questions[index].skill : ""; }).filter(Boolean);
    const wrongQuestionTypes = wrongIndexes.map(function (index) { return test.questions[index].questionType; }).filter(Boolean);
    const blankQuestionTypes = answers.map(function (answer, index) { return answer === null ? test.questions[index].questionType : ""; }).filter(Boolean);
    const percentage = Math.round((correct / test.questions.length) * 100);
    const reviews = reviewIndexes.length
      ? '<section class="wrong-review" id="wrongReview" tabindex="-1"><h2>Yanlışlarını Öğren</h2>' + reviewIndexes.map(function (index) {
        const question = test.questions[index];
        const isEmpty = answers[index] === null;
        return '<article class="wrong-item"><div class="wrong-item-number">' + (index + 1) + '. Soru</div><h3>' + formatQuestionText(question.question) + '</h3>' +
          (question.image ? '<img class="question-image" src="' + utils.escapeHtml(question.image) + '" alt="' + utils.escapeHtml(question.imageAlt || 'Soru görseli') + '" width="720" height="' + (window.TESTCOZ_IMAGE_DIMENSIONS?.[question.image]?.[1] || 320) + '" loading="lazy" decoding="async">' : '') +
          '<dl><div><dt>Senin cevabın</dt><dd class="' + (isEmpty ? "val-empty" : "val-wrong") + '">' + (isEmpty ? "Bu soruyu boş bıraktın." : formatQuestionText(question.choices[answers[index]])) + '</dd></div>' +
          '<div><dt>Doğru cevap</dt><dd class="val-correct">' + formatQuestionText(question.choices[question.correctAnswer]) + '</dd></div></dl>' +
          '<p><strong>Çözüm:</strong> ' + formatQuestionText(question.explanation) + '</p></article>';
      }).join("") + '</section>'
      : '<div class="all-correct">🎉 Harika! İncelenecek yanlış veya boş soru bulunmuyor.</div>';

    document.getElementById("questionArea").style.display = "none";
    document.getElementById("testBarFill").style.width = "100%";
    document.querySelector(".test-counter").textContent = "Test Tamamlandı";
    document.querySelector(".test-score").textContent = correct + " / " + test.questions.length + " Doğru";
    const resultArea = document.getElementById("resultArea");
    resultArea.style.display = "";
    document.querySelector("[role=progressbar]").setAttribute("aria-valuenow", "100");
    resultArea.setAttribute("tabindex", "-1");
    const motivation = percentage >= 80 ? "Harika ilerliyorsun!" : percentage >= 60 ? "Güzel gidiyor, biraz daha çalışmayla çok daha iyi olacak!" : "Her deneme öğrenmenin bir parçası; yeniden deneyebilirsin!";
    resultArea.innerHTML = '<div class="result-card"><div class="result-emoji"><img src="/images/studio/chart.svg" alt="" width="96" height="68"></div>' +
      '<div class="result-score">%' + percentage + '</div><div class="result-label">' + motivation + '</div>' +
      '<div class="result-stats"><div class="result-stat"><div class="result-stat-val val-correct">' + correct + '</div><div class="result-stat-lbl">Doğru</div></div>' +
      '<div class="result-stat"><div class="result-stat-val val-wrong">' + wrongIndexes.length + '</div><div class="result-stat-lbl">Yanlış</div></div>' +
      '<div class="result-stat"><div class="result-stat-val val-empty">' + empty + '</div><div class="result-stat-lbl">Boş / Geçilen</div></div></div>' +
      '<p>' + correct + ' doğru yaptın. Toplam ' + test.questions.length + ' sorudan ' + reviewIndexes.length + ' soruyu yeniden inceleyebilirsin.</p>' +
      '<div class="result-actions">' + (reviewIndexes.length ? '<a class="btn btn-primary" href="#wrongReview" id="reviewAnswers">Yanlışlarını Öğren</a>' : '') + '<button type="button" class="btn btn-primary" id="restartTest">Testi Tekrar Çöz</button>' +
      continuationLinks() + '<a href="index.html" class="btn btn-outline">Ana Sayfaya Dön</a><a href="' + topicUrl() + '" class="btn btn-outline">Ders Sayfasına Dön</a></div></div>' + reviews;
    attachRetry(resultArea,reviewIndexes);
    resultArea.insertAdjacentHTML("afterbegin", '<div id="resultSaveStatus" class="result-save-note">Sonuç kaydı kontrol ediliyor…</div>');
    saveResultIfPossible({ resumeScope, correct, wrong: wrongIndexes.length, empty, wrongQuestionIds, blankQuestionIds, wrongSkills, blankSkills, wrongQuestionTypes, blankQuestionTypes });
    document.getElementById("restartTest").addEventListener("click", function () {
      resumeControl?.reset();
      answers = new Array(test.questions.length).fill(null);
      currentIndex = 0;
      resultArea.style.display = "none";
      document.getElementById("questionArea").style.display = "";
      renderQuestion();
    });
    resultArea.focus({preventScroll:true});
    const reviewLink = document.getElementById("reviewAnswers");
    if (reviewLink) reviewLink.addEventListener("click", function () { document.getElementById("wrongReview").focus(); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initialize() {
    document.getElementById("testPending")?.remove();
    renderBreadcrumb();
    if (!test || !grade || !subject || !topic || test.questions.length !== 10) {
      showUnavailable();
      return;
    }
    document.title = grade.name + " " + subject.name + " – " + topic.name + " | TestÇöz";
    document.getElementById("testTitle").textContent = grade.name + " " + subject.name + " – " + topic.name;
    document.getElementById("testSubtitle").textContent = "10 soru · " + labelDifficulty() + " seviye · Test " + testNumber;
    const back = document.getElementById("testBackLink");
    if (back) back.href = topicUrl();
    renderPurpose();
    if (!learningMode && window.TestCozFavorites) {
      const favoriteBox = document.createElement('section');
      favoriteBox.className = "test-favorite-slot";
      favoriteBox.setAttribute('aria-label', 'Test favorileri');
      document.getElementById('testPurposeBox').after(favoriteBox);
      window.TestCozFavorites.start({container:favoriteBox, current:test});
    }
    if (learningMode) {
      const infoText = document.querySelector(".test-wrapper > .info-box:not(.test-purpose-box) p");
      if (infoText && infoText.firstChild && infoText.firstChild.nodeType === Node.TEXT_NODE) {
        infoText.firstChild.textContent = "Her cevaptan sonra çözümü inceleyebilir ve tekrar deneyebilirsin. Soru öneri ve geri bildirimlerin için ";
      }
    }
    const modeBox = document.createElement("p");
    modeBox.className = "test-mode-choice";
    const modeLink = document.createElement("a");
    const modeParams = new URLSearchParams(location.search);
    if (learningMode) modeParams.delete("mod");
    else modeParams.set("mod", "ogrenme");
    modeLink.href = "test.html?" + modeParams.toString();
    modeLink.textContent = learningMode ? "Normal test moduna geç" : "Öğrenme moduna geç";
    modeBox.append(document.createTextNode(learningMode ? "Öğrenme modu açık. " : "Normal test modu açık. "), modeLink, document.createTextNode(" · Mod değişince bu çalışma baştan başlar."));
    document.getElementById("testPurposeBox").after(modeBox);
    renderQuestion();
    if (window.TestCozLearningResume) {
      resumeControl = window.TestCozLearningResume.start({
        normal: !learningMode,
        test: test,
        container: modeBox,
        questionArea: document.getElementById('questionArea'),
        getState: function () { return { index:currentIndex, answers:answers.slice() }; },
        restore: function (record) { currentIndex = record.index; answers = record.answers.slice(); renderQuestion(); },
        clearAnswers: function () { currentIndex = 0; answers = new Array(test.questions.length).fill(null); renderQuestion(false); }
      });
    }
  }
  if(document.readyState === "loading")document.addEventListener("DOMContentLoaded", initialize);
  else initialize();
})();
