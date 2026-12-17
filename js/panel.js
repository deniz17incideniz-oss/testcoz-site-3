(function () {
  const esc = value => String(value ?? "").replace(/[&<>"\']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "\'":"&#39;"})[char]);
  const name = document.getElementById("panelName");
  const classLevel = document.getElementById("panelClass");
  const goal = document.getElementById("panelGoal");
  const welcome = document.getElementById("welcomeText");
  const start = document.getElementById("startTests");
  const logout = document.getElementById("logoutButton");
  const status = document.getElementById("panelStatus");
  const recentTests = document.getElementById("recentTests");
  const weaknessList = document.getElementById("weaknessList");
  const createButton = document.getElementById("createPersonalTest");
  const hint = document.getElementById("personalTestHint");
  const progressSummary = document.getElementById("progressSummary");
  const subjectProgress = document.getElementById("subjectProgress");
  const goalProgress = document.getElementById("goalProgress");

  function renderProgress(progress, user) {
    if (!progress || !Array.isArray(progress.entries)) {
      progressSummary.textContent = "Çalışma özeti şu anda kullanılamıyor.";
      subjectProgress.textContent = "Konu bilgileri şu anda kullanılamıyor.";
      return;
    }
    const cards = [["Bugün çözülen", progress.todayAnswered + " soru"], ["Son 7 günde", progress.weekAnswered + " soru"], ["Tamamlanan test", progress.completedTests], ["Doğru cevap oranı", progress.accuracy === null ? "Henüz veri yok" : "%" + progress.accuracy]];
    progressSummary.innerHTML = cards.map(([label, value]) => '<div class="progress-card"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></div>').join('');
    const target = Number(user.dailyGoal);
    goalProgress.textContent = Number.isFinite(target) && target > 0 ? (progress.todayAnswered >= target ? "Bugünkü " + target + " soruluk hedefine ulaştın." : "Bugünkü " + target + " soruluk hedefine ulaşmak için " + (target - progress.todayAnswered) + " soru daha çözebilirsin.") : "Günlük hedef bilgisi bulunamadı.";
    const grade = window.TESTCOZ_CATALOG && window.TESTCOZ_CATALOG.grades[Number(user.classLevel)];
    if (!grade) { subjectProgress.textContent = "Sınıf konuları bulunamadı."; return; }
    subjectProgress.innerHTML = grade.subjects.map(function (subject) {
      const entries = progress.entries.filter(item => item.classLevel === Number(user.classLevel) && item.subject === subject.id);
      const studied = new Set(entries.map(item => item.topic).filter(id => subject.topics.some(topic => topic.id === id)));
      const topics = subject.topics.map(function (topic) {
        const workshop = window.TestCozLearningLinks && window.TestCozLearningLinks.workshop(user.classLevel, subject.id, topic.id);
        const paperQuery = new URLSearchParams({sinif:user.classLevel,ders:subject.id,konu:topic.id,zorluk:'kolay',test:'1'});
        const paperLink = ' <a href="calisma-kagidi.html?' + esc(paperQuery.toString()) + '">Kolay çalışma kâğıdı</a>';
        const workshopLink = workshop ? ' <a href="' + esc(workshop) + '">Atölyede keşfet →</a>' : '';
        const results = entries.filter(item => item.topic === topic.id);
        if (!results.length) return '<li><strong>' + esc(topic.name) + '</strong><span>Henüz çalışılmadı</span>' + workshopLink + paperLink + '</li>';
        const answered = results.reduce((total, item) => total + item.correctCount + item.wrongCount, 0);
        const last = results[0];
        const total = last.correctCount + last.wrongCount + last.blankCount;
        const latest = total ? Math.round(100 * last.correctCount / total) : 0;
        const date = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', dateStyle: 'medium' }).format(new Date(last.date));
        const note = results.length < 2 ? 'Çalışmaya başlandı; değerlendirme için daha fazla sonuç gerekli' : latest < 60 ? 'Tekrar yapmayı deneyebilirsin' : 'Son test sonucu';
        const link = last.testSlug ? '<a href="tests/' + encodeURIComponent(last.testSlug) + '.html">Son teste git →</a>' : '';
        return '<li><strong>' + esc(topic.name) + '</strong><span>' + esc(note) + ' · ' + answered + ' soru · ' + results.length + ' test · Son test %' + latest + ' · ' + esc(date) + '</span>' + link + workshopLink + paperLink + '</li>';
      }).join('');
      return '<details class="subject-progress"><summary><strong>' + esc(subject.name) + '</strong><span>' + studied.size + ' / ' + subject.topics.length + ' konuda çalışma</span></summary><ul>' + topics + '</ul><a href="ders/' + encodeURIComponent(user.classLevel) + '-sinif-' + encodeURIComponent(subject.id) + '.html">Ders testlerine git →</a></details>';
    }).join('');
  }

  function show(message, type) {
    status.textContent = message;
    status.className = "form-status " + type;
  }

  function renderRecent(items) {
    if (!items.length) {
      recentTests.innerHTML = "<p>Henüz kayıtlı test sonucunuz yok. Birkaç konu testi çözerek çalışma geçmişinizi oluşturabilirsiniz.</p>";
      return;
    }
    recentTests.innerHTML = items.map(function (item) {
      return '<article class="panel-list-item"><strong>' + esc(item.subject) + " / " + esc(item.topic) + '</strong><span>%'
        + esc(item.percentage) + " başarı · " + esc(item.correctCount) + " doğru · " + esc(item.wrongCount) + " yanlış · " + esc(item.blankCount) + " boş</span></article>";
    }).join("");
  }

  function renderWeaknesses(items) {
    if (!items.length) {
      weaknessList.innerHTML = "<p>Henüz kişiye özel test oluşturmak için yeterli çözüm geçmişi yok. Önce birkaç konu testi çözerek eksiklerini belirleyebilirsin.</p>";
      hint.textContent = "Kişiye özel test için önce en az bir test sonucunun kaydedilmesi gerekir.";
      return;
    }
    weaknessList.innerHTML = items.map(function (item) {
      return '<article class="panel-list-item"><strong>' + esc(item.skill) + '</strong><span>' + esc(item.subject) + " / " + esc(item.topic) + " · " + esc(item.questionType) + " · ağırlık " + esc(item.weight) + "</span></article>";
    }).join("");
    hint.textContent = "Yeterli çözüm geçmişi var. Kişiye özel test oluşturabilirsiniz.";
  }

  async function loadPanel() {
    try {
      const response = await fetch("/api/student-weaknesses", { headers: { Accept: "application/json" } });
      const result = await response.json();
      if (response.status === 401) { window.location.replace("giris.html"); return; }
      if (!response.ok) throw new Error(result.message || "Panel şu anda yüklenemedi.");
      const user = result.user;
      name.textContent = user.studentName;
      classLevel.textContent = user.classLevel + ". Sınıf";
      goal.textContent = user.dailyGoal + " soru";
      welcome.textContent = "Hoş geldin, " + user.studentName + "! Bugünkü çalışma hedefin hazır.";
      start.href = "sinif-" + user.classLevel + ".html";
      renderProgress(result.progress, user);
      renderRecent(result.recentTests || []);
      renderWeaknesses(result.weaknesses || []);
    } catch (error) {
      show(error.message || "Panel şu anda yüklenemedi. Lütfen sayfayı yenileyin.", "error");
    }
  }

  createButton.addEventListener("click", async function () {
    createButton.disabled = true;
    createButton.textContent = "Test hazırlanıyor...";
    try {
      const response = await fetch("/api/create-personal-test", { method: "POST", headers: { Accept: "application/json" } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      window.location.href = result.redirectUrl;
    } catch (error) {
      show(error.message || "Kişiye özel test oluşturulamadı.", "error");
      createButton.disabled = false;
      createButton.textContent = "Kişiye Özel Test Oluştur";
    }
  });

  logout.addEventListener("click", async function () {
    logout.disabled = true;
    try {
      const response = await fetch("/api/logout", { method: "POST", headers: { "Content-Type": "application/json" } });
      if (!response.ok) throw new Error("Çıkış tamamlanamadı.");
      try {
        localStorage.setItem('testcoz-resume-auth-epoch-v1', String(Date.now()) + '-' + Math.random());
        sessionStorage.removeItem('testcoz-learning-resume-v1');sessionStorage.removeItem('testcoz-normal-resume-v1');
        sessionStorage.removeItem('testcoz-test-favorites-v1');
      } catch (_) { /* Keeping the session in memory is not required for logout. */ }
      window.location.replace("index.html");
    } catch {
      show("Çıkış işlemi tamamlanamadı. Lütfen tekrar deneyin.", "error");
      logout.disabled = false;
    }
  });

  loadPanel();
})();
