// Application interactive — Formation DeFi 100% Gratuite (Équivalent Dauphine-PSL 54h)
(function () {
  const STORAGE_KEY = 'defi_psl_free_state_v1';
  const MODULES = [...(window.DEFI_MODULES_1_5 || []), ...(window.DEFI_MODULES_6_10 || [])];
  const EXTRAS = window.DEFI_EXTRAS || {};
  const ALL_QUIZ_COUNT = MODULES.reduce((acc, m) => acc + (m.quiz?.length || 0), 0);

  const defaultState = {
    view: 'dashboard',
    activeModuleId: 'm1',
    moduleSubTab: 'cours', // cours | resources | lab | quiz
    dashboardFilter: 'all',
    readLessons: {},       // { 'm1-l1': true }
    doneResources: {},     // { 'm1-r1': true }
    doneWeeks: {},         // { 1: true }
    quizScores: {},        // { m1: { score: 5, total: 6, answers: {} } }
    fcStatus: {},          // { fc1: 'mastered' | 'review' }
    fcFilter: 'all',
    fcIndex: 0,
    fcFlipped: false,
    examMode: false,
    examQuestions: [],
    examAnswers: {},
    examSubmitted: false,
    examTimerSec: 0,
    labTab: 'amm',         // amm | lending | tax
    wpTitle: 'Mon Protocole DeFi',
    wpSections: {},
    wpRubric: {}
  };

  let state = loadState();
  let examTimerInterval = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Object.assign({}, defaultState, saved, {
        examMode: false,
        examTimerInterval: null
      });
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    const toSave = {
      readLessons: state.readLessons,
      doneResources: state.doneResources,
      doneWeeks: state.doneWeeks,
      quizScores: state.quizScores,
      fcStatus: state.fcStatus,
      wpTitle: state.wpTitle,
      wpSections: state.wpSections,
      wpRubric: state.wpRubric
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)); } catch {}
    updateHeaderProgress();
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getProgressStats() {
    const totalLessons = MODULES.reduce((a, m) => a + m.lessons.length, 0);
    const doneLessons = MODULES.reduce((a, m) => a + m.lessons.filter(l => state.readLessons[l.id]).length, 0);
    const totalRes = MODULES.reduce((a, m) => a + m.resources.length, 0);
    const doneRes = MODULES.reduce((a, m) => a + m.resources.filter(r => state.doneResources[r.id]).length, 0);
    const totalQuiz = MODULES.length;
    const passedQuiz = MODULES.filter(m => state.quizScores[m.id] && (state.quizScores[m.id].score / state.quizScores[m.id].total) >= 0.6).length;
    const wpFilled = (EXTRAS.whitepaperSections || []).filter(s => (state.wpSections[s.key] || '').trim().length > 25).length;
    const wpTotal = (EXTRAS.whitepaperSections || []).length || 10;

    // Pondération équilibrée : Cours 40%, Ressources 25%, Quiz 20%, Whitepaper 15%
    const pct = Math.round(
      (doneLessons / Math.max(1, totalLessons)) * 40 +
      (doneRes / Math.max(1, totalRes)) * 25 +
      (passedQuiz / Math.max(1, totalQuiz)) * 20 +
      (wpFilled / Math.max(1, wpTotal)) * 15
    );
    return { pct, totalLessons, doneLessons, totalRes, doneRes, totalQuiz, passedQuiz, wpFilled, wpTotal };
  }

  function getModuleProgress(m) {
    const lDone = m.lessons.filter(l => state.readLessons[l.id]).length;
    const rDone = m.resources.filter(r => state.doneResources[r.id]).length;
    const q = state.quizScores[m.id];
    const qScore = q ? q.score / q.total : 0;
    return Math.round((lDone / Math.max(1, m.lessons.length)) * 50 + (rDone / Math.max(1, m.resources.length)) * 25 + qScore * 25);
  }

  function updateHeaderProgress() {
    const { pct } = getProgressStats();
    const bar = document.getElementById('header-progress-bar');
    const txt = document.getElementById('header-progress-pct');
    if (bar) bar.style.width = `${pct}%`;
    if (txt) txt.textContent = `${pct}%`;
  }

  function updateNavHighlight() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const active = btn.dataset.nav === state.view;
      btn.className = `nav-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
        active ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800'
      }`;
    });
    document.querySelectorAll('.mnav-btn').forEach(btn => {
      const active = btn.dataset.mnav === state.view;
      btn.className = `mnav-btn flex flex-col items-center py-1 rounded-lg text-[10px] font-semibold ${
        active ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
      }`;
    });
  }

  function refreshIconsAndMath() {
    if (window.lucide) lucide.createIcons();
    // Délimiteurs KaTeX STRICTEMENT \\( ... \\) et \\[ ... \\] pour ne JAMAIS casser $USDC, $ETH ou $10 000 !
    if (window.renderMathInElement) {
      const main = document.getElementById('app-main');
      if (main) {
        try {
          renderMathInElement(main, {
            delimiters: [
              { left: '\\[', right: '\\]', display: true },
              { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false,
            ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
          });
        } catch {}
      }
    }
  }

  // API globale exposée aux handlers HTML
  window.navigate = function (view, opts = {}) {
    if (view !== 'flashcards' && examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
    state.view = view;
    if (opts.moduleId) state.activeModuleId = opts.moduleId;
    if (opts.subTab) state.moduleSubTab = opts.subTab;
    if (opts.labTab) state.labTab = opts.labTab;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.setDashboardFilter = function (f) {
    state.dashboardFilter = f;
    render();
  };

  window.openModule = function (moduleId, subTab = 'cours') {
    window.navigate('modules', { moduleId, subTab });
  };

  window.toggleLessonRead = function (lessonId) {
    state.readLessons[lessonId] = !state.readLessons[lessonId];
    saveState();
    render();
  };

  window.toggleResourceDone = function (resId) {
    state.doneResources[resId] = !state.doneResources[resId];
    saveState();
    render();
  };

  window.toggleWeekDone = function (week) {
    state.doneWeeks[week] = !state.doneWeeks[week];
    saveState();
    render();
  };

  window.copyCode = function (btnId, codeId) {
    const el = document.getElementById(codeId);
    if (!el) return;
    navigator.clipboard?.writeText(el.textContent).then(() => {
      const btn = document.getElementById(btnId);
      if (btn) {
        const old = btn.innerHTML;
        btn.innerHTML = '✓ Copié';
        setTimeout(() => { btn.innerHTML = old; }, 1600);
      }
    });
  };

  window.answerModuleQuiz = function (moduleId, qIdx, optIdx) {
    if (!state.quizScores[moduleId]) state.quizScores[moduleId] = { score: 0, total: 0, answers: {} };
    state.quizScores[moduleId].answers[qIdx] = optIdx;
    const mod = MODULES.find(m => m.id === moduleId);
    if (mod) {
      let sc = 0;
      mod.quiz.forEach((q, i) => {
        if (state.quizScores[moduleId].answers[i] === q.correctIndex) sc++;
      });
      state.quizScores[moduleId].score = sc;
      state.quizScores[moduleId].total = mod.quiz.length;
    }
    saveState();
    render();
  };

  window.resetModuleQuiz = function (moduleId) {
    delete state.quizScores[moduleId];
    saveState();
    render();
  };

  // Flashcards & Examen blanc
  function getFilteredFlashcards() {
    const list = EXTRAS.flashcards || [];
    if (state.fcFilter === 'all') return list;
    if (state.fcFilter === 'review') return list.filter(c => state.fcStatus[c.id] !== 'mastered');
    return list.filter(c => c.module === state.fcFilter);
  }

  window.setFcFilter = function (f) {
    state.fcFilter = f;
    state.fcIndex = 0;
    state.fcFlipped = false;
    render();
  };

  window.flipCard = function () {
    state.fcFlipped = !state.fcFlipped;
    const inner = document.getElementById('fc-inner');
    if (inner) inner.classList.toggle('is-flipped', state.fcFlipped);
  };

  window.stepCard = function (delta) {
    const list = getFilteredFlashcards();
    if (!list.length) return;
    state.fcIndex = (state.fcIndex + delta + list.length) % list.length;
    state.fcFlipped = false;
    render();
  };

  window.markCard = function (id, status) {
    state.fcStatus[id] = status;
    saveState();
    window.stepCard(1);
  };

  window.startMockExam = function () {
    const pool = [];
    MODULES.forEach(m => {
      m.quiz.forEach(q => pool.push({ ...q, moduleNum: m.number, moduleShort: m.shortTitle }));
    });
    // Mélange Fisher-Yates et tirage de 25 questions représentatives
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.examQuestions = pool.slice(0, 25);
    state.examAnswers = {};
    state.examSubmitted = false;
    state.examMode = true;
    state.examTimerSec = 0;
    if (examTimerInterval) clearInterval(examTimerInterval);
    examTimerInterval = setInterval(() => {
      if (!state.examMode || state.examSubmitted) return;
      state.examTimerSec++;
      const tEl = document.getElementById('exam-timer');
      if (tEl) {
        const m = String(Math.floor(state.examTimerSec / 60)).padStart(2, '0');
        const s = String(state.examTimerSec % 60).padStart(2, '0');
        tEl.textContent = `${m}:${s}`;
      }
    }, 1000);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.exitMockExam = function () {
    state.examMode = false;
    if (examTimerInterval) { clearInterval(examTimerInterval); examTimerInterval = null; }
    render();
  };

  window.pickExamAnswer = function (idx, optIdx) {
    if (state.examSubmitted) return;
    state.examAnswers[idx] = optIdx;
    render();
  };

  window.submitMockExam = function () {
    state.examSubmitted = true;
    if (examTimerInterval) { clearInterval(examTimerInterval); examTimerInterval = null; }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Whitepaper V1
  window.applyWpPreset = function (presetId) {
    const p = (EXTRAS.whitepaperPresets || []).find(x => x.id === presetId);
    if (!p) return;
    state.wpTitle = p.title;
    if (!state.wpSections.execSummary) state.wpSections.execSummary = p.pitch;
    saveState();
    render();
  };

  window.updateWpField = function (key, val) {
    if (key === '__title') state.wpTitle = val;
    else state.wpSections[key] = val;
    saveState();
    const progEl = document.getElementById('wp-filled-count');
    if (progEl) {
      const filled = (EXTRAS.whitepaperSections || []).filter(s => (state.wpSections[s.key] || '').trim().length > 25).length;
      progEl.textContent = `${filled}/${(EXTRAS.whitepaperSections || []).length}`;
    }
  };

  window.updateWpRubric = function (id, val) {
    state.wpRubric[id] = Number(val);
    saveState();
    const sum = (EXTRAS.whitepaperRubric || []).reduce((a, r) => a + (Number(state.wpRubric[r.id]) || 0), 0);
    const totalEl = document.getElementById('wp-rubric-total');
    if (totalEl) totalEl.textContent = `${sum} / 100`;
  };

  window.downloadWhitepaperMd = function () {
    const lines = [
      `# ${state.wpTitle || 'Whitepaper V1 — Projet DeFi'}`,
      ``,
      `> Rédigé dans le cadre du parcours libre équivalent au Certificat Blockchain & DeFi (Dauphine-PSL).`,
      `> Date : ${new Date().toLocaleDateString('fr-FR')}`,
      ``
    ];
    (EXTRAS.whitepaperSections || []).forEach(sec => {
      lines.push(`## ${sec.title}`);
      lines.push(state.wpSections[sec.key] || '_À compléter…_');
      lines.push('');
    });
    const sum = (EXTRAS.whitepaperRubric || []).reduce((a, r) => a + (Number(state.wpRubric[r.id]) || 0), 0);
    lines.push(`---`);
    lines.push(`**Auto-évaluation (grille Dauphine) : ${sum} / 100**`);
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'whitepaper-defi-v1.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  window.exportProgress = function () {
    const data = localStorage.getItem(STORAGE_KEY) || '{}';
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'progression-formation-defi.json';
    a.click();
  };

  window.resetProgress = function () {
    if (!confirm('Voulez-vous vraiment réinitialiser toute votre progression (cours lus, ressources, quiz, flashcards et Whitepaper) ?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = { ...defaultState };
    render();
  };

  // =========================================================================
  // VUES
  // =========================================================================

  function renderDashboard() {
    const stats = getProgressStats();
    const filteredMods = state.dashboardFilter === 'all'
      ? MODULES
      : MODULES.filter(m => m.category === state.dashboardFilter);

    const catBadge = (cat) => {
      if (cat === 'tech') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">Tech &amp; Code</span>';
      if (cat === 'finance') return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">DeFi &amp; Finance</span>';
      return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">Droit, Web3 &amp; Fiscalité</span>';
    };

    const totalResources = MODULES.reduce((a, m) => a + m.resources.length, 0);

    return `
      <!-- HERO INSTITUTIONNEL -->
      <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#112238] to-[#064E3B] text-white p-6 sm:p-8 lg:p-10 mb-7 shadow-lg border border-slate-800">
        <div class="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"></div>
        <div class="absolute right-10 bottom-0 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"></div>
        <div class="relative z-10 grid lg:grid-cols-12 gap-7 items-center">
          <div class="lg:col-span-8">
            <div class="inline-flex flex-wrap items-center gap-2 bg-white/10 backdrop-blur border border-white/15 rounded-full px-3 py-1 text-[11px] font-semibold text-emerald-200 mb-4">
              <span>🎓 Équivalent Dauphine Executive Education – PSL</span>
              <span class="w-1 h-1 rounded-full bg-amber-400"></span>
              <span class="text-amber-300 font-bold">6 000 € → 0 € (100% Gratuit)</span>
            </div>
            <h1 class="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight mb-3">
              Certificat Blockchain &amp; Finance Décentralisée (DeFi)
            </h1>
            <p class="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed mb-5">
              Un programme autonome complet de <strong>54 heures sur 10 modules</strong> (plus un projet final <strong>Whitepaper V1</strong>) reproduisant fidèlement le syllabus de l'Université Paris Dauphine-PSL &amp; Institut Louis Bachelier, enrichi des meilleures ressources gratuites mondiales (MIT, Stanford, UC Berkeley, Cyfrin Updraft, AMF, ACPR, BOFiP).
            </p>
            <div class="flex flex-wrap gap-2.5">
              <button onclick="openModule('m1','cours')" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition flex items-center gap-2 shadow">
                <i data-lucide="play" class="w-4 h-4"></i> Démarrer le Module 1
              </button>
              <button onclick="navigate('lab')" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition flex items-center gap-2">
                <i data-lucide="flask-conical" class="w-4 h-4"></i> Ouvrir le Labo DeFi
              </button>
              <a href="https://executive-education.dauphine.psl.eu/formations/certificat/finance-decentralisee/programme" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/10 text-slate-200 font-semibold text-sm border border-white/15 transition flex items-center gap-1.5">
                Programme réf. Dauphine <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </div>
          <div class="lg:col-span-4 grid grid-cols-2 gap-3">
            <div class="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div class="text-2xl sm:text-3xl font-extrabold text-emerald-300">54h</div>
              <div class="text-[11px] text-slate-300 mt-0.5">10 modules • 12 semaines</div>
            </div>
            <div class="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div class="text-2xl sm:text-3xl font-extrabold text-amber-300">${totalResources}</div>
              <div class="text-[11px] text-slate-300 mt-0.5">Ressources gratuites</div>
            </div>
            <div class="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div class="text-2xl sm:text-3xl font-extrabold text-white">${ALL_QUIZ_COUNT}</div>
              <div class="text-[11px] text-slate-300 mt-0.5">Questions QCM + Exam</div>
            </div>
            <div class="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div class="text-2xl sm:text-3xl font-extrabold text-sky-300">3 + 1</div>
              <div class="text-[11px] text-slate-300 mt-0.5">Simulateurs &amp; Whitepaper</div>
            </div>
          </div>
        </div>
      </section>

      <!-- BARRE DE PROGRESSION GLOBALE -->
      <section class="card rounded-2xl p-5 mb-7">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-2">
            <i data-lucide="award" class="w-5 h-5 text-emerald-600"></i>
            <h2 class="font-bold text-slate-900">Votre avancement vers la maîtrise complète</h2>
          </div>
          <span class="text-sm font-extrabold text-emerald-700">${stats.pct}% complété</span>
        </div>
        <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-4 border border-slate-200">
          <div class="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 transition-all duration-500" style="width:${stats.pct}%"></div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
            <div class="text-slate-500 font-semibold">Leçons lues (40%)</div>
            <div class="text-lg font-extrabold text-slate-900 mt-0.5">${stats.doneLessons} / ${stats.totalLessons}</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
            <div class="text-slate-500 font-semibold">Ressources cochées (25%)</div>
            <div class="text-lg font-extrabold text-slate-900 mt-0.5">${stats.doneRes} / ${stats.totalRes}</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
            <div class="text-slate-500 font-semibold">Quiz validés ≥60% (20%)</div>
            <div class="text-lg font-extrabold text-slate-900 mt-0.5">${stats.passedQuiz} / ${stats.totalQuiz}</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
            <div class="text-slate-500 font-semibold">Sections Whitepaper (15%)</div>
            <div class="text-lg font-extrabold text-slate-900 mt-0.5">${stats.wpFilled} / ${stats.wpTotal}</div>
          </div>
        </div>
      </section>

      <!-- FILTRES & GRILLE DES 10 MODULES -->
      <section>
        <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-slate-900">Les 10 modules du programme</h2>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${[
              ['all', 'Tous (10)'],
              ['tech', 'Fondamentaux & Tech (3)'],
              ['finance', 'DeFi & Finance (3)'],
              ['regulation', 'Droit, Web3 & Fiscalité (4)']
            ].map(([k, lbl]) => `
              <button onclick="setDashboardFilter('${k}')" class="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition border ${
                state.dashboardFilter === k
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          ${filteredMods.map(m => {
            const p = getModuleProgress(m);
            const q = state.quizScores[m.id];
            return `
              <article onclick="openModule('${m.id}','cours')" class="card card-hover rounded-2xl p-5 cursor-pointer flex flex-col h-full">
                <div class="flex items-start justify-between gap-3 mb-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 rounded-xl bg-slate-900 text-white font-display font-bold text-base flex items-center justify-center shrink-0">
                      ${String(m.number).padStart(2, '0')}
                    </div>
                    <div>
                      <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
                        ${catBadge(m.category)}
                        <span class="text-[11px] font-bold text-slate-500">${m.sessions} (${m.hours}h)</span>
                      </div>
                      <div class="text-[11px] text-slate-500">Réf. : ${escHtml(m.dauphineRef)}</div>
                    </div>
                  </div>
                  <span class="text-xs font-extrabold ${p === 100 ? 'text-emerald-600' : 'text-slate-500'} tabular-nums">${p}%</span>
                </div>
                <h3 class="font-bold text-base text-slate-900 leading-snug mb-2">${escHtml(m.title)}</h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 flex-1">${escHtml(m.summary)}</p>
                <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                  <div class="h-full bg-emerald-500 transition-all" style="width:${p}%"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <div class="flex items-center gap-3">
                    <span>${m.lessons.length} leçons</span>
                    <span>${m.resources.length} liens gratuits</span>
                    <span>${q ? `Quiz: ${q.score}/${q.total}` : `${m.quiz.length} QCM`}</span>
                  </div>
                  <span class="text-emerald-700 font-bold inline-flex items-center gap-1">Ouvrir <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  function renderModulesView() {
    const mod = MODULES.find(m => m.id === state.activeModuleId) || MODULES[0];
    const qState = state.quizScores[mod.id] || { score: 0, total: mod.quiz.length, answers: {} };
    const answeredCount = Object.keys(qState.answers || {}).length;

    const subTabBtn = (key, label, icon, extra = '') => `
      <button onclick="openModule('${mod.id}','${key}')" class="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition border ${
        state.moduleSubTab === key
          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
      }">
        <i data-lucide="${icon}" class="w-3.5 h-3.5"></i> ${label} ${extra}
      </button>
    `;

    let innerHtml = '';
    if (state.moduleSubTab === 'cours') {
      innerHtml = `
        <div class="space-y-5">
          ${mod.lessons.map((l, idx) => {
            const read = !!state.readLessons[l.id];
            return `
              <article class="card rounded-2xl overflow-hidden">
                <div class="bg-slate-50 border-b border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Leçon ${idx + 1} • ${escHtml(l.duration)}</div>
                    <h3 class="font-bold text-slate-900 text-base sm:text-lg">${escHtml(l.title)}</h3>
                  </div>
                  <button onclick="toggleLessonRead('${l.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition border ${
                    read ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
                  }">
                    <i data-lucide="${read ? 'check-circle-2' : 'circle'}" class="w-3.5 h-3.5"></i>
                    ${read ? 'Lu' : 'Marquer comme lu'}
                  </button>
                </div>
                <div class="p-5 sm:p-6">
                  <div class="lesson-prose">${l.contentHtml}</div>
                  ${l.keyTakeaways?.length ? `
                    <div class="mt-5 rounded-xl bg-amber-50 border border-amber-200 p-4">
                      <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Points clés à retenir
                      </div>
                      <ul class="space-y-1.5 text-sm text-amber-950 list-disc pl-5">
                        ${l.keyTakeaways.map(k => `<li>${escHtml(k)}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}
                </div>
              </article>
            `;
          }).join('')}
          <div class="flex flex-wrap justify-between gap-3 pt-2">
            <button onclick="openModule('${mod.id}','resources')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2">
              Ressources gratuites (${mod.resources.length}) <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
            <button onclick="openModule('${mod.id}','lab')" class="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-sm flex items-center gap-2">
              Passer à l'Atelier / TP <i data-lucide="terminal" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      `;
    } else if (state.moduleSubTab === 'resources') {
      innerHtml = `
        <div class="card rounded-2xl p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 class="font-bold text-lg text-slate-900">Bibliothèque 100% gratuite — Module ${mod.number}</h3>
              <p class="text-xs text-slate-500">Cours universitaires, documentations officielles, livres open-source et rapports institutionnels vérifiés.</p>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              ${mod.resources.filter(r => state.doneResources[r.id]).length} / ${mod.resources.length} complétées
            </span>
          </div>
          <div class="space-y-3">
            ${mod.resources.map(r => {
              const done = !!state.doneResources[r.id];
              return `
                <div class="flex items-start gap-3 p-4 rounded-xl border transition ${done ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-slate-200 hover:border-slate-300'}">
                  <button onclick="toggleResourceDone('${r.id}')" class="mt-0.5 shrink-0 text-${done ? 'emerald-600' : 'slate-300 hover:text-emerald-500'}" aria-label="Cocher ressource">
                    <i data-lucide="${done ? 'check-square' : 'square'}" class="w-5 h-5"></i>
                  </button>
                  <div class="flex-1 min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5 mb-1">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 text-white">${escHtml(r.type)}</span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">${escHtml(r.lang)}</span>
                      <span class="text-[11px] text-slate-500 font-semibold">${escHtml(r.duration)}</span>
                    </div>
                    <a href="${escHtml(r.url)}" target="_blank" rel="noopener" class="font-bold text-slate-900 hover:text-emerald-700 inline-flex items-center gap-1.5 text-sm sm:text-base">
                      ${escHtml(r.title)} <i data-lucide="external-link" class="w-3.5 h-3.5 shrink-0 text-emerald-600"></i>
                    </a>
                    <div class="text-xs font-semibold text-slate-500 mt-0.5">${escHtml(r.provider)}</div>
                    <p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">${escHtml(r.description)}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    } else if (state.moduleSubTab === 'lab') {
      const lab = mod.lab;
      innerHtml = `
        <div class="card rounded-2xl p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold">Atelier Pratique • ${escHtml(lab.duration)}</span>
            <span class="font-mono-code text-xs font-semibold text-slate-500 uppercase">${escHtml(lab.language)}</span>
          </div>
          <h3 class="font-display font-bold text-xl text-slate-900 mb-2">${escHtml(lab.title)}</h3>
          <p class="text-sm text-slate-700 mb-4 leading-relaxed">${escHtml(lab.description)}</p>
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
            <div class="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">Objectif &amp; étapes guidées</div>
            <p class="text-xs text-slate-600 mb-2.5"><strong>Objectif :</strong> ${escHtml(lab.objective)}</p>
            <ol class="list-decimal pl-5 space-y-1.5 text-sm text-slate-800">
              ${lab.steps.map(s => `<li>${escHtml(s)}</li>`).join('')}
            </ol>
          </div>
          <div class="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A] mb-5">
            <div class="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
              <span class="font-mono-code">${escHtml(lab.language)}</span>
              <button id="copy-lab-btn" onclick="copyCode('copy-lab-btn','lab-code-block')" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition">Copier le code</button>
            </div>
            <pre class="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed text-emerald-200 font-mono-code"><code id="lab-code-block">${escHtml(lab.codeSnippet)}</code></pre>
          </div>
          <details class="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <summary class="font-bold text-sm text-emerald-900 cursor-pointer">Afficher les éléments de correction &amp; bonnes pratiques de production</summary>
            <p class="text-sm text-emerald-950 mt-2.5 leading-relaxed">${escHtml(lab.solutionNotes)}</p>
          </details>
          ${mod.id === 'm6' || mod.id === 'm10' ? `
            <div class="mt-4">
              <button onclick="navigate('lab',{labTab:'${mod.id === 'm10' ? 'tax' : 'amm'}'})" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm inline-flex items-center gap-2">
                <i data-lucide="flask-conical" class="w-4 h-4"></i> Ouvrir le simulateur interactif correspondant
              </button>
            </div>
          ` : ''}
        </div>
      `;
    } else {
      innerHtml = `
        <div class="card rounded-2xl p-5 sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 class="font-bold text-lg text-slate-900">Quiz de validation — Module ${mod.number}</h3>
              <p class="text-xs text-slate-500">Testez votre maîtrise avec des explications détaillées à chaque réponse.</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1.5 rounded-full text-xs font-extrabold ${
                answeredCount === mod.quiz.length
                  ? (qState.score / mod.quiz.length >= 0.7 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800')
                  : 'bg-slate-100 text-slate-700'
              }">Score : ${qState.score} / ${mod.quiz.length}</span>
              ${answeredCount > 0 ? `<button onclick="resetModuleQuiz('${mod.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200">Recommencer</button>` : ''}
            </div>
          </div>
          <div class="space-y-5">
            ${mod.quiz.map((q, qi) => {
              const chosen = qState.answers[qi];
              const isAnswered = chosen !== undefined;
              return `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div class="font-bold text-sm sm:text-base text-slate-900 mb-3">${qi + 1}. ${escHtml(q.question)}</div>
                  <div class="grid gap-2">
                    ${q.options.map((opt, oi) => {
                      let cls = 'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                      if (isAnswered) {
                        if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                        else if (oi === chosen) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                        else cls = 'bg-white border-slate-200 text-slate-400';
                      }
                      return `
                        <button onclick="answerModuleQuiz('${mod.id}', ${qi}, ${oi})" class="text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}">
                          <span class="font-bold mr-1.5">${String.fromCharCode(65 + oi)}.</span> ${escHtml(opt)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${isAnswered ? `
                    <div class="mt-3 p-3 rounded-lg text-xs sm:text-sm ${chosen === q.correctIndex ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-950 border border-amber-200'}">
                      <strong>${chosen === q.correctIndex ? 'Exact !' : 'À revoir :'}</strong> ${escHtml(q.explanation)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    const idxCurrent = MODULES.findIndex(m => m.id === mod.id);
    const prevMod = idxCurrent > 0 ? MODULES[idxCurrent - 1] : null;
    const nextMod = idxCurrent < MODULES.length - 1 ? MODULES[idxCurrent + 1] : null;

    return `
      <!-- Sélecteur horizontal des 10 modules -->
      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-4">
        ${MODULES.map(m => `
          <button onclick="openModule('${m.id}','${state.moduleSubTab}')" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition shrink-0 ${
            m.id === mod.id
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
          }">M${m.number} · ${escHtml(m.shortTitle)}</button>
        `).join('')}
      </div>

      <!-- En-tête module -->
      <section class="card rounded-2xl p-5 sm:p-6 mb-4 bg-gradient-to-r from-white to-slate-50">
        <div class="flex flex-wrap items-start justify-between gap-3 mb-2">
          <div class="flex items-center gap-2 text-xs font-bold">
            <span class="px-2.5 py-1 rounded-full bg-slate-900 text-white">Module ${mod.number} / 10</span>
            <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${mod.sessions} (${mod.hours}h)</span>
            <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">${escHtml(mod.level)}</span>
          </div>
          <span class="text-xs font-semibold text-slate-500">Intervenant réf. : ${escHtml(mod.dauphineRef)}</span>
        </div>
        <h2 class="font-display text-xl sm:text-3xl font-bold text-slate-900 mb-2">${escHtml(mod.title)}</h2>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">${escHtml(mod.summary)}</p>
        <div class="grid sm:grid-cols-2 gap-2">
          ${mod.objectives.map(o => `
            <div class="flex items-start gap-2 text-xs text-slate-700 bg-white border border-slate-200/80 rounded-lg px-3 py-2">
              <i data-lucide="target" class="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"></i>
              <span>${escHtml(o)}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Sous-onglets -->
      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
        ${subTabBtn('cours', 'Cours magistral', 'book-open', `<span class="opacity-70">(${mod.lessons.length})</span>`)}
        ${subTabBtn('resources', 'Ressources gratuites', 'globe', `<span class="opacity-70">(${mod.resources.length})</span>`)}
        ${subTabBtn('lab', 'Atelier / TP pratique', 'terminal')}
        ${subTabBtn('quiz', 'Quiz validation', 'check-circle-2', `<span class="opacity-70">(${mod.quiz.length})</span>`)}
      </div>

      ${innerHtml}

      <!-- Navigation prev/next module -->
      <div class="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200">
        ${prevMod ? `<button onclick="openModule('${prevMod.id}','cours')" class="text-xs sm:text-sm font-bold text-slate-700 hover:text-emerald-700 inline-flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-4 h-4"></i> M${prevMod.number} : ${escHtml(prevMod.shortTitle)}</button>` : '<span></span>'}
        ${nextMod ? `<button onclick="openModule('${nextMod.id}','cours')" class="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-600 inline-flex items-center gap-1.5">M${nextMod.number} : ${escHtml(nextMod.shortTitle)} <i data-lucide="arrow-right" class="w-4 h-4"></i></button>` : `<button onclick="navigate('whitepaper')" class="text-xs sm:text-sm font-bold text-amber-700 inline-flex items-center gap-1.5">Projet Whitepaper V1 <i data-lucide="arrow-right" class="w-4 h-4"></i></button>`}
      </div>
    `;
  }

  function renderPlanningView() {
    const weeks = EXTRAS.planning || [];
    const done = weeks.filter(w => state.doneWeeks[w.week]).length;
    return `
      <div class="mb-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">Planning Executive — 12 semaines (3 mois)</h1>
          <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">${done} / ${weeks.length} semaines validées</span>
        </div>
        <p class="text-sm text-slate-600">Même durée et même intensité que le certificat Dauphine-PSL (54h de cours équivalent + TP &amp; Whitepaper), soit ~4,5h à 6h par semaine.</p>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        ${weeks.map(w => {
          const isDone = !!state.doneWeeks[w.week];
          return `
            <div class="card rounded-2xl p-5 border-l-4 ${isDone ? 'border-l-emerald-500 bg-emerald-50/20' : 'border-l-slate-900'}">
              <div class="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">${escHtml(w.phase)}</span>
                    <span class="text-[11px] font-bold text-emerald-700">${escHtml(w.hours)}</span>
                  </div>
                  <h3 class="font-bold text-slate-900 text-sm sm:text-base">${escHtml(w.title)}</h3>
                </div>
                <button onclick="toggleWeekDone(${w.week})" class="shrink-0 text-${isDone ? 'emerald-600' : 'slate-300 hover:text-emerald-500'}" aria-label="Valider semaine ${w.week}">
                  <i data-lucide="${isDone ? 'check-circle-2' : 'circle'}" class="w-6 h-6"></i>
                </button>
              </div>
              <ul class="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600 mb-3">
                ${w.tasks.map(t => `<li>${escHtml(t)}</li>`).join('')}
              </ul>
              <button onclick="openModule('${w.moduleId}','cours')" class="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1">
                Ouvrir le module associé <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // =========================================================================
  // LABO DEFI — 3 SIMULATEURS INTERACTIFS
  // =========================================================================
  function renderLabView() {
    const tabBtn = (k, label, icon) => `
      <button onclick="navigate('lab',{labTab:'${k}'})" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 border transition whitespace-nowrap ${
        state.labTab === k
          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
      }"><i data-lucide="${icon}" class="w-4 h-4"></i> ${label}</button>
    `;

    let body = '';
    if (state.labTab === 'amm') {
      body = `
        <div class="grid lg:grid-cols-2 gap-5">
          <div class="card rounded-2xl p-5 sm:p-6 space-y-4">
            <h3 class="font-bold text-lg text-slate-900">1. Swap Constant Product (Uniswap v2 : \\(x \\cdot y = k\\))</h3>
            <div class="grid grid-cols-2 gap-3">
              <label class="text-xs font-semibold text-slate-600">Réserve ETH (x)
                <input id="amm-x" type="number" value="100" min="1" step="10" oninput="calcAmm()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900" />
              </label>
              <label class="text-xs font-semibold text-slate-600">Réserve USDC (y)
                <input id="amm-y" type="number" value="300000" min="100" step="1000" oninput="calcAmm()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900" />
              </label>
              <label class="text-xs font-semibold text-slate-600">ETH vendus (Δx)
                <input id="amm-dx" type="number" value="10" min="0.1" step="0.5" oninput="calcAmm()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900" />
              </label>
              <label class="text-xs font-semibold text-slate-600">Frais du pool (%)
                <select id="amm-fee" onchange="calcAmm()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900">
                  <option value="0.0005">0,05% (stable / bluechip)</option>
                  <option value="0.003" selected>0,30% (standard v2)</option>
                  <option value="0.01">1,00% (exotique)</option>
                </select>
              </label>
            </div>
            <div id="amm-swap-out" class="grid grid-cols-2 gap-3 pt-2"></div>
          </div>

          <div class="card rounded-2xl p-5 sm:p-6 space-y-4">
            <h3 class="font-bold text-lg text-slate-900">2. Impermanent Loss (LP vs HODL)</h3>
            <label class="block text-xs font-semibold text-slate-600">
              Capital initial déposé ($) — 50% ETH / 50% USDC
              <input id="il-cap" type="number" value="10000" min="100" step="500" oninput="calcAmm()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">
              Ratio de prix final \\(r = P_1 / P_0\\) : <span id="il-ratio-lbl" class="text-emerald-700 font-extrabold">2.00× (+100%)</span>
              <input id="il-ratio" type="range" min="0.2" max="5" step="0.05" value="2" oninput="calcAmm()" class="mt-2 w-full accent-emerald-600" />
            </label>
            <div id="amm-il-out" class="space-y-3 pt-1"></div>
          </div>
        </div>
      `;
    } else if (state.labTab === 'lending') {
      body = `
        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 card rounded-2xl p-5 sm:p-6 space-y-3.5">
            <h3 class="font-bold text-lg text-slate-900">Paramètres de la position (Aave / Morpho)</h3>
            <label class="block text-xs font-semibold text-slate-600">Collatéral déposé (ETH)
              <input id="lend-qty" type="number" value="10" min="0.1" step="0.5" oninput="calcLending()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Prix actuel ETH ($)
              <input id="lend-price" type="number" value="3000" min="100" step="50" oninput="calcLending()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Seuil de liquidation LT (%)
              <input id="lend-lt" type="number" value="82.5" min="50" max="95" step="0.5" oninput="calcLending()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Dette empruntée (USDC)
              <input id="lend-debt" type="number" value="18000" min="100" step="500" oninput="calcLending()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Choc de marché simulé : <span id="lend-shock-lbl" class="text-rose-600 font-extrabold">0%</span>
              <input id="lend-shock" type="range" min="-60" max="50" step="1" value="0" oninput="calcLending()" class="mt-2 w-full accent-rose-600" />
            </label>
          </div>
          <div class="lg:col-span-7 card rounded-2xl p-5 sm:p-6 flex flex-col justify-between" id="lending-out"></div>
        </div>
      `;
    } else {
      body = `
        <div class="grid lg:grid-cols-12 gap-5">
          <div class="lg:col-span-5 card rounded-2xl p-5 sm:p-6 space-y-3.5">
            <h3 class="font-bold text-lg text-slate-900">Simulateur Fiscal France (CGI Art. 150 VH bis)</h3>
            <p class="text-xs text-slate-500">Outil pédagogique basé sur la formule officielle du BOFiP (particuliers occasionnels).</p>
            <label class="block text-xs font-semibold text-slate-600">Prix Total d'Acquisition net (PTA, €)
              <input id="tax-pta" type="number" value="10000" min="0" step="100" oninput="calcTax()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Valeur Globale du Portefeuille (VGP avant vente, €)
              <input id="tax-vgp" type="number" value="25000" min="1" step="500" oninput="calcTax()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Prix de Cession brut en € (PC)
              <input id="tax-pc" type="number" value="5000" min="0" step="100" oninput="calcTax()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
            <label class="block text-xs font-semibold text-slate-600">Frais de cession (€)
              <input id="tax-fees" type="number" value="50" min="0" step="5" oninput="calcTax()" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold" />
            </label>
          </div>
          <div class="lg:col-span-7 card rounded-2xl p-5 sm:p-6" id="tax-out"></div>
        </div>
      `;
    }

    return `
      <div class="mb-5">
        <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Labo DeFi — Simulateurs Interactifs</h1>
        <p class="text-sm text-slate-600">Expérimentez les formules clés des Modules 6 et 10 en direct, sans risque et sans frais de gas.</p>
      </div>
      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
        ${tabBtn('amm', 'AMM & Impermanent Loss', 'repeat')}
        ${tabBtn('lending', 'Lending & Liquidation', 'shield-alert')}
        ${tabBtn('tax', 'Fiscalité Art. 150 VH bis', 'calculator')}
      </div>
      ${body}
    `;
  }

  window.calcAmm = function () {
    const x = Math.max(0.01, parseFloat(document.getElementById('amm-x')?.value) || 100);
    const y = Math.max(0.01, parseFloat(document.getElementById('amm-y')?.value) || 300000);
    const dx = Math.max(0.0001, parseFloat(document.getElementById('amm-dx')?.value) || 10);
    const fee = parseFloat(document.getElementById('amm-fee')?.value) || 0.003;

    const pSpot = y / x;
    const dxEff = dx * (1 - fee);
    const dy = (y * dxEff) / (x + dxEff);
    const pExec = dy / dx;
    const impact = (1 - pExec / pSpot) * 100;
    const newP = (y - dy) / (x + dx);

    const swapOut = document.getElementById('amm-swap-out');
    if (swapOut) {
      swapOut.innerHTML = `
        <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500">Prix spot initial</div>
          <div class="text-lg font-extrabold text-slate-900">${pSpot.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $</div>
        </div>
        <div class="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
          <div class="text-[11px] font-semibold text-emerald-700">USDC reçus (net frais)</div>
          <div class="text-lg font-extrabold text-emerald-900">${dy.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $</div>
        </div>
        <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
          <div class="text-[11px] font-semibold text-slate-500">Prix moyen exécuté</div>
          <div class="text-base font-extrabold text-slate-900">${pExec.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $</div>
        </div>
        <div class="bg-amber-50 rounded-xl p-3 border border-amber-200">
          <div class="text-[11px] font-semibold text-amber-800">Price Impact (frais incl.)</div>
          <div class="text-base font-extrabold text-amber-900">${impact.toFixed(2)}%</div>
        </div>
        <div class="col-span-2 text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
          Nouveau prix marginal après swap : <strong>${newP.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $ / ETH</strong> (réserves : ${(x + dx).toFixed(2)} ETH / ${(y - dy).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} USDC).
        </div>
      `;
    }

    const cap = Math.max(10, parseFloat(document.getElementById('il-cap')?.value) || 10000);
    const r = Math.max(0.05, parseFloat(document.getElementById('il-ratio')?.value) || 2);
    const rLbl = document.getElementById('il-ratio-lbl');
    if (rLbl) {
      const pctChg = (r - 1) * 100;
      rLbl.textContent = `${r.toFixed(2)}× (${pctChg >= 0 ? '+' : ''}${pctChg.toFixed(0)}%)`;
    }
    const ilFrac = (2 * Math.sqrt(r)) / (1 + r) - 1;
    const hodl = (cap / 2) * r + cap / 2;
    const lp = hodl * (1 + ilFrac);
    const diff = lp - hodl;

    const ilOut = document.getElementById('amm-il-out');
    if (ilOut) {
      const maxVal = Math.max(hodl, lp, 1);
      ilOut.innerHTML = `
        <div class="grid grid-cols-3 gap-2.5">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div class="text-[10px] font-bold text-slate-500">HODL</div>
            <div class="text-sm sm:text-base font-extrabold text-slate-900">${hodl.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div class="text-[10px] font-bold text-slate-500">Valeur LP</div>
            <div class="text-sm sm:text-base font-extrabold text-slate-900">${lp.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</div>
          </div>
          <div class="bg-rose-50 rounded-xl p-3 border border-rose-200">
            <div class="text-[10px] font-bold text-rose-700">IL (%)</div>
            <div class="text-sm sm:text-base font-extrabold text-rose-800">${(ilFrac * 100).toFixed(2)}%</div>
          </div>
        </div>
        <div class="space-y-2 pt-1 text-xs">
          <div>
            <div class="flex justify-between font-semibold mb-1"><span>Stratégie HODL (50/50 sans pool)</span><span>${hodl.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</span></div>
            <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-slate-800" style="width:${(hodl / maxVal) * 100}%"></div></div>
          </div>
          <div>
            <div class="flex justify-between font-semibold mb-1"><span>Position LP (hors frais de trading)</span><span>${lp.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</span></div>
            <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-emerald-500" style="width:${(lp / maxVal) * 100}%"></div></div>
          </div>
        </div>
        <div class="text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
          Écart net hors frais : <strong>${diff.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</strong>. Pour être rentable face au HODL, les frais de swap accumulés (+ incitations) doivent dépasser cette perte <strong>et</strong> le LVR.
        </div>
      `;
    }
  };

  window.calcLending = function () {
    const qty = Math.max(0.01, parseFloat(document.getElementById('lend-qty')?.value) || 10);
    const price0 = Math.max(1, parseFloat(document.getElementById('lend-price')?.value) || 3000);
    const lt = Math.max(1, Math.min(99, parseFloat(document.getElementById('lend-lt')?.value) || 82.5)) / 100;
    const debt = Math.max(1, parseFloat(document.getElementById('lend-debt')?.value) || 18000);
    const shock = parseFloat(document.getElementById('lend-shock')?.value) || 0;

    const shockLbl = document.getElementById('lend-shock-lbl');
    if (shockLbl) shockLbl.textContent = `${shock > 0 ? '+' : ''}${shock}%`;

    const simPrice = price0 * (1 + shock / 100);
    const colVal = qty * simPrice;
    const hf = (colVal * lt) / debt;
    const ltv = (debt / colVal) * 100;
    const liqPrice = debt / (qty * lt);
    const bufferPct = ((simPrice - liqPrice) / simPrice) * 100;

    let badge = { cls: 'bg-emerald-100 text-emerald-800 border-emerald-300', label: 'POSITION SAINE' };
    let barColor = 'bg-emerald-500';
    if (hf < 1) { badge = { cls: 'bg-rose-100 text-rose-800 border-rose-300', label: 'LIQUIDATION IMMÉDIATE !' }; barColor = 'bg-rose-600'; }
    else if (hf < 1.25) { badge = { cls: 'bg-amber-100 text-amber-800 border-amber-300', label: 'ZONE DE DANGER (< 1,25)' }; barColor = 'bg-amber-500'; }

    const out = document.getElementById('lending-out');
    if (out) {
      out.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <div class="text-xs font-semibold text-slate-500">Health Factor simulé (ETH à ${simPrice.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $)</div>
            <div class="text-4xl font-extrabold text-slate-900 tabular-nums">${hf.toFixed(3)}</div>
          </div>
          <span class="px-3 py-1.5 rounded-full text-xs font-extrabold border ${badge.cls}">${badge.label}</span>
        </div>
        <div class="w-full h-4 bg-slate-100 rounded-full overflow-hidden mb-5 border border-slate-200">
          <div class="h-full ${barColor} transition-all" style="width:${Math.min(100, Math.max(5, (hf / 2.5) * 100))}%"></div>
        </div>
        <div class="grid sm:grid-cols-3 gap-3 mb-4">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div class="text-[11px] text-slate-500 font-semibold">Valeur du collatéral</div>
            <div class="text-base font-extrabold text-slate-900">${colVal.toLocaleString('fr-FR', { maximumFractionDigits: 0 })} $</div>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-200">
            <div class="text-[11px] text-slate-500 font-semibold">LTV effective</div>
            <div class="text-base font-extrabold text-slate-900">${ltv.toFixed(1)}%</div>
          </div>
          <div class="bg-rose-50 rounded-xl p-3 border border-rose-200">
            <div class="text-[11px] text-rose-700 font-semibold">Prix exact de liquidation</div>
            <div class="text-base font-extrabold text-rose-900">${liqPrice.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} $</div>
          </div>
        </div>
        <div class="text-xs sm:text-sm p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
          ${hf >= 1
            ? `Votre collatéral peut encore baisser de <strong>${bufferPct.toFixed(1)}%</strong> avant que les bots liquidateurs ne puissent saisir une partie de vos ETH avec une pénalité (~5% à 10%).`
            : `<strong>Position sous-collatéralisée !</strong> Les liquidateurs peuvent rembourser tout ou partie des ${debt.toLocaleString('fr-FR')} USDC et saisir vos ETH avec une prime de liquidation.`}
        </div>
      `;
    }
  };

  window.calcTax = function () {
    const pta = Math.max(0, parseFloat(document.getElementById('tax-pta')?.value) || 0);
    const vgp = Math.max(1, parseFloat(document.getElementById('tax-vgp')?.value) || 1);
    const pcBrut = Math.max(0, parseFloat(document.getElementById('tax-pc')?.value) || 0);
    const fees = Math.max(0, parseFloat(document.getElementById('tax-fees')?.value) || 0);

    const pc = Math.max(0, pcBrut - fees);
    const fraction = Math.min(pta, pta * (pc / vgp));
    const pv = pc - fraction;
    const newPta = Math.max(0, pta - fraction);
    const exempt = pcBrut <= 305;
    const pfu = (!exempt && pv > 0) ? pv * 0.30 : 0;
    const ir = (!exempt && pv > 0) ? pv * 0.128 : 0;
    const ps = (!exempt && pv > 0) ? pv * 0.172 : 0;

    const out = document.getElementById('tax-out');
    if (out) {
      out.innerHTML = `
        <h4 class="font-bold text-slate-900 mb-3">Résultat détaillé (Formulaire 2086)</h4>
        <div class="grid sm:grid-cols-2 gap-3 mb-4">
          <div class="p-3.5 rounded-xl border ${pv >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">
            <div class="text-[11px] font-bold ${pv >= 0 ? 'text-emerald-700' : 'text-rose-700'}">Plus ou moins-value de la cession</div>
            <div class="text-2xl font-extrabold ${pv >= 0 ? 'text-emerald-900' : 'text-rose-900'}">${pv >= 0 ? '+' : ''}${pv.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</div>
          </div>
          <div class="p-3.5 rounded-xl border bg-slate-900 text-white border-slate-800">
            <div class="text-[11px] font-semibold text-slate-300">Impôt estimé (PFU 30%)</div>
            <div class="text-2xl font-extrabold text-amber-300">${pfu.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</div>
            <div class="text-[10px] text-slate-400">IR 12,8% : ${ir.toFixed(0)} € • PS 17,2% : ${ps.toFixed(0)} €</div>
          </div>
        </div>
        <div class="space-y-2 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="flex justify-between"><span>Prix de cession net (PC) :</span><strong>${pc.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</strong></div>
          <div class="flex justify-between"><span>Ratio cédé (PC / VGP) :</span><strong>${((pc / vgp) * 100).toFixed(2)}%</strong></div>
          <div class="flex justify-between"><span>Fraction de capital déduite :</span><strong>${fraction.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</strong></div>
          <div class="flex justify-between pt-2 border-t border-slate-200 text-emerald-800"><span><strong>Nouveau PTA résiduel (prochaine vente) :</strong></span><strong>${newPta.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} €</strong></div>
        </div>
        ${exempt ? `<div class="mt-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900"><strong>Seuil d'exonération atteint :</strong> si le total de vos cessions de l'année est ≤ 305 €, aucune imposition n'est due.</div>` : ''}
        <p class="text-[11px] text-slate-500 mt-3 italic">Simulation indicative uniquement : ne constitue pas un conseil fiscal. Pensez à vérifier le formulaire 3916-bis et l'ensemble des wallets/exchanges inclus dans la VGP.</p>
      `;
    }
  };

  // =========================================================================
  // FLASHCARDS 3D & EXAMEN BLANC 25 QUESTIONS
  // =========================================================================
  function renderFlashcardsView() {
    if (state.examMode) {
      const qs = state.examQuestions;
      let score = 0;
      const byMod = {};
      if (state.examSubmitted) {
        qs.forEach((q, i) => {
          const ok = state.examAnswers[i] === q.correctIndex;
          if (ok) score++;
          if (!byMod[q.moduleNum]) byMod[q.moduleNum] = { name: q.moduleShort, ok: 0, total: 0 };
          byMod[q.moduleNum].total++;
          if (ok) byMod[q.moduleNum].ok++;
        });
      }
      const mm = String(Math.floor(state.examTimerSec / 60)).padStart(2, '0');
      const ss = String(state.examTimerSec % 60).padStart(2, '0');
      const pct = Math.round((score / Math.max(1, qs.length)) * 100);

      return `
        <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1 class="font-display text-2xl font-bold text-slate-900">Examen Blanc — 25 Questions (10 Modules)</h1>
            <p class="text-xs text-slate-500">Seuil de maîtrise recommandé : 80 / 100</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-3 py-1.5 rounded-lg bg-slate-900 text-emerald-300 font-mono-code text-xs font-bold" id="exam-timer">${mm}:${ss}</span>
            <button onclick="exitMockExam()" class="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100">Quitter</button>
          </div>
        </div>
        ${state.examSubmitted ? `
          <div class="card rounded-2xl p-6 mb-6 border-2 ${pct >= 80 ? 'border-emerald-500 bg-emerald-50/40' : 'border-amber-400 bg-amber-50/40'}">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <div class="text-xs font-bold uppercase text-slate-600">Score Final</div>
                <div class="text-4xl font-extrabold text-slate-900">${pct} / 100 <span class="text-base font-semibold text-slate-500">(${score}/${qs.length})</span></div>
              </div>
              <button onclick="startMockExam()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">Nouveau tirage</button>
            </div>
            <div class="flex flex-wrap gap-2">
              ${Object.entries(byMod).map(([num, d]) => `
                <span class="px-2.5 py-1 rounded-full text-xs font-bold ${d.ok === d.total ? 'bg-emerald-100 text-emerald-800' : 'bg-white border border-slate-200 text-slate-700'}">
                  M${num} : ${d.ok}/${d.total}
                </span>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="space-y-4">
          ${qs.map((q, i) => `
            <div class="card rounded-2xl p-4 sm:p-5">
              <div class="text-[10px] font-bold uppercase text-emerald-700 mb-1">Question ${i + 1} • Module ${q.moduleNum} (${escHtml(q.moduleShort)})</div>
              <div class="font-bold text-sm sm:text-base text-slate-900 mb-3">${escHtml(q.question)}</div>
              <div class="grid gap-2">
                ${q.options.map((opt, oi) => {
                  const sel = state.examAnswers[i] === oi;
                  let cls = sel ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400';
                  if (state.examSubmitted) {
                    if (oi === q.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    else if (sel) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                    else cls = 'bg-white border-slate-200 text-slate-400';
                  }
                  return `<button onclick="pickExamAnswer(${i},${oi})" class="text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}">${String.fromCharCode(65 + oi)}. ${escHtml(opt)}</button>`;
                }).join('')}
              </div>
              ${state.examSubmitted ? `<div class="mt-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700">${escHtml(q.explanation)}</div>` : ''}
            </div>
          `).join('')}
        </div>
        ${!state.examSubmitted ? `
          <div class="mt-6 flex justify-center">
            <button onclick="submitMockExam()" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow">
              Corriger mon examen blanc (${Object.keys(state.examAnswers).length}/${qs.length} répondues)
            </button>
          </div>
        ` : ''}
      `;
    }

    const list = getFilteredFlashcards();
    const card = list[state.fcIndex] || list[0];
    const masteredCount = (EXTRAS.flashcards || []).filter(c => state.fcStatus[c.id] === 'mastered').length;

    return `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900">Flashcards 3D &amp; Examen Blanc</h1>
          <p class="text-sm text-slate-600">${masteredCount} / ${(EXTRAS.flashcards || []).length} notions maîtrisées</p>
        </div>
        <button onclick="startMockExam()" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center gap-2 shadow">
          <i data-lucide="graduation-cap" class="w-4 h-4 text-amber-400"></i> Lancer l'Examen Blanc (25 Q)
        </button>
      </div>

      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-5">
        <button onclick="setFcFilter('all')" class="px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap ${state.fcFilter === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}">Toutes (${(EXTRAS.flashcards || []).length})</button>
        <button onclick="setFcFilter('review')" class="px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap ${state.fcFilter === 'review' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-700 border-amber-200'}">À revoir</button>
        ${MODULES.map(m => `
          <button onclick="setFcFilter('${m.id}')" class="px-3 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap ${state.fcFilter === m.id ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'}">M${m.number}</button>
        `).join('')}
      </div>

      ${card ? `
        <div class="max-w-2xl mx-auto">
          <div class="text-center text-xs font-bold text-slate-500 mb-2">Carte ${state.fcIndex + 1} / ${list.length} • ${card.module.toUpperCase()} — Cliquez pour retourner</div>
          <div class="perspective-1000 cursor-pointer mb-5" onclick="flipCard()">
            <div id="fc-inner" class="relative w-full min-h-[260px] preserve-3d ${state.fcFlipped ? 'is-flipped' : ''}">
              <!-- Face Question -->
              <div class="absolute inset-0 backface-hidden card rounded-3xl p-7 flex flex-col items-center justify-center text-center bg-white border-2 border-slate-200">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-600 mb-4">Question</span>
                <p class="font-display font-bold text-lg sm:text-2xl text-slate-900 leading-snug">${escHtml(card.q)}</p>
                <span class="mt-6 text-xs font-semibold text-emerald-600">Appuyer pour voir la réponse</span>
              </div>
              <!-- Face Réponse -->
              <div class="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-7 flex flex-col items-center justify-center text-center bg-gradient-to-br from-slate-900 to-emerald-950 text-white shadow-xl">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 mb-4">Réponse clé</span>
                <p class="text-sm sm:text-base text-slate-100 leading-relaxed max-w-lg">${escHtml(card.a)}</p>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2.5">
            <button onclick="stepCard(-1)" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1"><i data-lucide="chevron-left" class="w-4 h-4"></i> Préc.</button>
            <button onclick="markCard('${card.id}','review')" class="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs">À revoir</button>
            <button onclick="markCard('${card.id}','mastered')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1"><i data-lucide="check" class="w-4 h-4"></i> Acquis</button>
            <button onclick="stepCard(1)" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1">Suiv. <i data-lucide="chevron-right" class="w-4 h-4"></i></button>
          </div>
        </div>
      ` : `<div class="card rounded-2xl p-8 text-center text-slate-600">Toutes les cartes de ce filtre sont déjà maîtrisées ! Bravo !</div>`}
    `;
  }

  // =========================================================================
  // WHITEPAPER V1 (ÉVALUATION FINALE ÉQUIVALENTE DAUPHINE-PSL)
  // =========================================================================
  function renderWhitepaperView() {
    const secs = EXTRAS.whitepaperSections || [];
    const filled = secs.filter(s => (state.wpSections[s.key] || '').trim().length > 25).length;
    const rubricSum = (EXTRAS.whitepaperRubric || []).reduce((a, r) => a + (Number(state.wpRubric[r.id]) || 0), 0);

    return `
      <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-900">Évaluation Finale (Équivalent Dauphine-PSL)</span>
          <h1 class="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Éditeur de Whitepaper DeFi — V1</h1>
          <p class="text-sm text-slate-600">À Dauphine, l'obtention du certificat repose sur la rédaction d'une V1 de whitepaper de protocole DeFi. Tout est sauvegardé localement dans votre navigateur.</p>
        </div>
        <button onclick="downloadWhitepaperMd()" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow">
          <i data-lucide="download" class="w-4 h-4"></i> Exporter en Markdown (.md)
        </button>
      </div>

      <!-- Sujets clés en main -->
      <div class="grid md:grid-cols-3 gap-3 mb-6">
        ${(EXTRAS.whitepaperPresets || []).map(p => `
          <div class="card rounded-2xl p-4 flex flex-col justify-between">
            <div>
              <div class="text-[10px] font-bold uppercase text-emerald-700 mb-1">Sujet suggéré</div>
              <h3 class="font-bold text-sm text-slate-900 mb-1.5">${escHtml(p.title)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed mb-3">${escHtml(p.pitch)}</p>
            </div>
            <button onclick="applyWpPreset('${p.id}')" class="text-xs font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg self-start transition">Choisir ce sujet</button>
          </div>
        `).join('')}
      </div>

      <div class="grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-8 space-y-4">
          <div class="card rounded-2xl p-5">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Titre de votre projet / protocole</label>
            <input type="text" value="${escHtml(state.wpTitle)}" oninput="updateWpField('__title', this.value)" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 font-display font-bold text-lg text-slate-900" />
            <div class="mt-2 text-xs text-slate-500">Progression : <strong id="wp-filled-count" class="text-emerald-700">${filled}/${secs.length}</strong> sections développées</div>
          </div>
          ${secs.map(s => `
            <div class="card rounded-2xl p-5">
              <label class="block font-bold text-sm sm:text-base text-slate-900 mb-2">${escHtml(s.title)}</label>
              <textarea rows="4" oninput="updateWpField('${s.key}', this.value)" placeholder="${escHtml(s.placeholder)}" class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500">${escHtml(state.wpSections[s.key] || '')}</textarea>
            </div>
          `).join('')}
        </div>

        <aside class="lg:col-span-4">
          <div class="card rounded-2xl p-5 sticky top-20">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-slate-900">Grille d'auto-évaluation</h3>
              <span id="wp-rubric-total" class="text-sm font-extrabold text-emerald-700">${rubricSum} / 100</span>
            </div>
            <div class="space-y-4">
              ${(EXTRAS.whitepaperRubric || []).map(r => {
                const v = Number(state.wpRubric[r.id]) || 0;
                return `
                  <div>
                    <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span class="pr-2">${escHtml(r.label)}</span>
                      <span class="shrink-0 font-bold">${v}/${r.max}</span>
                    </div>
                    <input type="range" min="0" max="${r.max}" value="${v}" oninput="updateWpRubric('${r.id}', this.value); this.previousElementSibling.lastElementChild.textContent=this.value+'/${r.max}'" class="w-full accent-emerald-600" />
                  </div>
                `;
              }).join('')}
            </div>
            <p class="text-[11px] text-slate-500 mt-4 leading-relaxed">
              Visez un score ≥ 75/100 avant de partager votre Whitepaper V1 sur LinkedIn ou GitHub comme portfolio de compétences DeFi.
            </p>
          </div>
        </aside>
      </div>
    `;
  }

  function render() {
    updateNavHighlight();
    updateHeaderProgress();
    const main = document.getElementById('app-main');
    if (!main) return;
    if (state.view === 'dashboard') main.innerHTML = renderDashboard();
    else if (state.view === 'modules') main.innerHTML = renderModulesView();
    else if (state.view === 'planning') main.innerHTML = renderPlanningView();
    else if (state.view === 'lab') {
      main.innerHTML = renderLabView();
      if (state.labTab === 'amm') window.calcAmm();
      else if (state.labTab === 'lending') window.calcLending();
      else window.calcTax();
    } else if (state.view === 'flashcards') main.innerHTML = renderFlashcardsView();
    else if (state.view === 'whitepaper') main.innerHTML = renderWhitepaperView();

    refreshIconsAndMath();
  }

  // Initialisation au chargement du DOM (et après chargement différé de KaTeX)
  document.addEventListener('DOMContentLoaded', () => {
    render();
    setTimeout(refreshIconsAndMath, 600);
  });
})();
