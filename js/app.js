/* ==========================================================================
   Main SPA Controller — Software Engineering 151060 Fun & Interactive Study PWA
   Features: Hero Dashboard, XP/Ranks/Streaks, Confetti, 3D Flashcards,
   Embedded Self-Checks in Concepts, Smart Practice, Timed Exam Simulator, Labs
   ========================================================================== */

(function () {
  const HEB_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  // Signature color palette per topic so each topic is visually memorable!
  const TOPIC_THEMES = [
    { grad: 'linear-gradient(135deg,#3b82f6,#06b6d4)', soft: '#eff6ff', color: '#2563eb' },
    { grad: 'linear-gradient(135deg,#10b981,#14b8a6)', soft: '#ecfdf5', color: '#059669' },
    { grad: 'linear-gradient(135deg,#6366f1,#8b5cf6)', soft: '#eef2ff', color: '#4f46e5' },
    { grad: 'linear-gradient(135deg,#8b5cf6,#ec4899)', soft: '#faf5ff', color: '#7c3aed' },
    { grad: 'linear-gradient(135deg,#f59e0b,#ef4444)', soft: '#fffbeb', color: '#d97706' },
    { grad: 'linear-gradient(135deg,#ef4444,#ec4899)', soft: '#fef2f2', color: '#dc2626' },
    { grad: 'linear-gradient(135deg,#06b6d4,#3b82f6)', soft: '#ecfeff', color: '#0891b2' },
    { grad: 'linear-gradient(135deg,#eab308,#10b981)', soft: '#fefce8', color: '#ca8a04' },
    { grad: 'linear-gradient(135deg,#0ea5e9,#6366f1)', soft: '#f0f9ff', color: '#0284c7' },
    { grad: 'linear-gradient(135deg,#ec4899,#f43f5e)', soft: '#fdf2f8', color: '#db2777' },
    { grad: 'linear-gradient(135deg,#7c3aed,#06b6d4)', soft: '#f5f3ff', color: '#6d28d9' },
  ];

  function getTopicTheme(idx) {
    return TOPIC_THEMES[idx % TOPIC_THEMES.length];
  }

  const state = {
    view: 'dashboard',
    searchQuery: '',
    // Concept filters
    conceptTopic: 'all',
    conceptPriority: 'all',
    conceptStatus: 'all',
    expandedConcepts: new Set(),
    inlineCheckAnswers: {}, // { conceptId: { qId, pickedIdx } }
    // Flashcards state
    fcTopic: 'all',
    fcMode: 'all', // 'all' | 'unmastered' | 'flagged'
    fcDeck: [],
    fcIdx: 0,
    fcFlipped: false,
    fcDoneCount: 0,
    // Practice state
    practiceTopic: 'all',
    practicePriority: 'all',
    practiceType: 'all',
    practiceDeck: [],
    practiceIdx: 0,
    practiceSelected: null,
    practiceOptionOrder: [],
    practiceSessionCorrect: 0,
    practiceSessionTotal: 0,
    practiceSprintLimit: null, // e.g., 5 for Sprint 5!
    // Exam simulator state
    examActive: false,
    examFinished: false,
    examQuestions: [],
    examOptionOrders: [],
    examAnswers: {},
    examFlags: {},
    examCurrentIdx: 0,
    examRemainingSec: 120 * 60,
    examTimerId: null,
    examReviewFilter: 'all',
    // Manage tab
    manageTab: 'concept',
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const root = document.getElementById('toastRoot');
    if (!root) return;
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    root.innerHTML = '';
    root.appendChild(div);
    setTimeout(() => { if (root.contains(div)) div.remove(); }, 2800);
  }

  // Lightweight zero-dependency celebration confetti!
  function fireConfetti(count = 42) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#4f46e5', '#ec4899', '#10b981', '#f59e0b', '#06b6d4', '#8b5cf6'];
    const parts = Array.from({ length: count }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 11 - 4,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));
    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rot += p.vrot;
        p.life -= 0.018;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 95) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function priorityBadge(p) {
    if (p === 'critical') return '<span class="badge badge-critical">🔥 קריטי למבחן</span>';
    if (p === 'high') return '<span class="badge badge-high">⭐ חשיבות גבוהה</span>';
    return '<span class="badge badge-medium">📘 ידע משלים</span>';
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // =========================================================================
  // Sidebar, Mobile Nav & XP Header
  // =========================================================================

  function renderSidebar() {
    const topics = window.SE_APP.getTopics();
    const concepts = window.SE_APP.getConcepts();
    const questions = window.SE_APP.getQuestions();
    const game = window.SE_APP.getGameState();

    document.getElementById('navConceptCount').textContent = concepts.length;
    document.getElementById('navQuestionCount').textContent = questions.length;

    const xpPill = document.getElementById('topbarXpPill');
    if (xpPill) {
      xpPill.textContent = `🔥 ${game.streak} · ⭐ ${game.xp} XP`;
    }

    const xpCard = document.getElementById('sidebarXpCard');
    if (xpCard) {
      xpCard.innerHTML = `
        <div class="sidebar-xp-row">
          <span>${game.rank.icon} ${escapeHtml(game.rank.title)}</span>
          <span style="color:var(--primary)">${game.xp} XP</span>
        </div>
        <div class="xp-bar"><div class="xp-bar-fill" style="width:${game.rank.pct}%"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px">
          <span>רצף נוכחי: 🔥 ${game.streak}</span>
          <span>הבא: ${game.rank.next} XP</span>
        </div>`;
    }

    const masteredTotal = concepts.filter((c) => window.SE_APP.isMastered(c.id)).length;
    const overallPct = concepts.length ? Math.round((masteredTotal / concepts.length) * 100) : 0;
    document.getElementById('sidebarProgressSummary').textContent = `${overallPct}% הושלם (${masteredTotal}/${concepts.length})`;

    document.querySelectorAll('#mainNav .nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });
    document.querySelectorAll('#mobileBottomNav .mb-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    const listEl = document.getElementById('sidebarTopicsList');
    listEl.innerHTML = topics
      .map((t) => {
        const total = (t.concepts || []).length;
        const done = (t.concepts || []).filter((c) => window.SE_APP.isMastered(c.id)).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        const isActive = state.view === 'concepts' && state.conceptTopic === t.id;
        return `
          <button class="topic-nav-item ${isActive ? 'active' : ''}" data-jump-topic="${t.id}">
            <div class="topic-nav-row">
              <span class="topic-nav-name">${t.icon || '📘'} ${escapeHtml(t.title)}</span>
              <span class="topic-nav-pct">${done}/${total}</span>
            </div>
            <div class="mini-progress"><div class="mini-progress-fill" style="width:${pct}%"></div></div>
          </button>`;
      })
      .join('');

    listEl.querySelectorAll('[data-jump-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = 'concepts';
        state.conceptTopic = btn.dataset.jumpTopic;
        closeMobileSidebar();
        render();
      });
    });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  }

  function switchView(view) {
    state.view = view;
    if (view === 'flashcards' && !state.fcDeck.length) rebuildFlashcardDeck();
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function launchSprint5() {
    state.practiceTopic = 'all';
    state.practicePriority = 'all';
    state.practiceType = 'all';
    state.practiceSprintLimit = 5;
    state.practiceSessionCorrect = 0;
    state.practiceSessionTotal = 0;
    rebuildPracticeDeck();
    switchView('practice');
    showToast('⚡ ספרינט 5 שאלות יצא לדרך! בהצלחה!');
  }

  // =========================================================================
  // View 1: Fun Hero Dashboard & Visual Topic Map
  // =========================================================================

  function renderDashboard(root) {
    const topics = window.SE_APP.getTopics();
    const concepts = window.SE_APP.getConcepts();
    const questions = window.SE_APP.getQuestions();
    const insights = window.SE_APP.getExamInsights();
    const game = window.SE_APP.getGameState();
    const history = window.SE_APP.getExamHistory();

    const masteredCount = concepts.filter((c) => window.SE_APP.isMastered(c.id)).length;
    const flaggedCount = concepts.filter((c) => window.SE_APP.isFlagged(c.id)).length;

    let answeredCount = 0, correctLatest = 0, wrongCount = 0;
    questions.forEach((q) => {
      const st = window.SE_APP.getQuestionStat(q.id);
      if (st) {
        answeredCount++;
        if (st.correct) correctLatest++;
        else wrongCount++;
      }
    });
    const accPct = answeredCount ? Math.round((correctLatest / answeredCount) * 100) : 0;
    const dailyPct = Math.min(100, Math.round(((game.dailyActions || 0) / (game.dailyGoal || 10)) * 100));

    root.innerHTML = `
      <section class="hero-banner">
        <div class="hero-text">
          <div class="hero-greeting">${game.rank.icon} דרגה נוכחית: ${escapeHtml(game.rank.title)} · ⭐ ${game.xp} XP · שיא רצף: 🔥 ${game.bestStreak}</div>
          <h1 class="hero-title">בוא נכבוש את מבחן הנדסת התוכנה בכיף! 🚀</h1>
          <p class="hero-sub">הכל מסודר, ויזואלי ומותאם בדיוק לרמה של 4 המבחנים הישנים — בחר אם בא לך להפוך כרטיסיות פלאש, לעשות ספרינט קצר של 5 שאלות או לצלול לנושא.</p>
          <div class="hero-actions">
            <button class="hero-btn-white" id="heroSprintBtn">⚡ ספרינט בזק (5 שאלות)</button>
            <button class="hero-btn-glass" id="heroFlashcardsBtn">🃏 כרטיסיות פלאש לשינון</button>
            <button class="hero-btn-glass" id="heroExamBtn">⏱️ סימולציית מבחן</button>
          </div>
        </div>
        <div class="hero-daily-box">
          <div style="font-size:12.5px;font-weight:700;opacity:0.9">🎯 היעד היומי שלך</div>
          <div class="hero-daily-val">${game.dailyActions || 0} / ${game.dailyGoal || 10}</div>
          <div class="hero-daily-bar"><div class="hero-daily-fill" style="width:${dailyPct}%"></div></div>
          <div style="font-size:12px;opacity:0.92">${dailyPct >= 100 ? '🎉 כל הכבוד! השגת את היעד להיום!' : 'כל מושג, כרטיסייה או שאלה נכונה מקדמים אותך'}</div>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">📚 מושגים בשליטה</div>
          <div class="stat-value" style="color:var(--success)">${masteredCount} / ${concepts.length}</div>
          <div class="stat-meta">${concepts.length ? Math.round((masteredCount / concepts.length) * 100) : 0}% מהחומר המלא</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">🎯 דיוק בשאלות</div>
          <div class="stat-value" style="color:var(--primary)">${accPct}%</div>
          <div class="stat-meta">${answeredCount} מתוך ${questions.length} שאלות שתרגלת</div>
        </div>
        <div class="stat-card" style="cursor:pointer" id="statWrongCard">
          <div class="stat-label">🔁 טעויות לתיקון</div>
          <div class="stat-value" style="color:var(--danger)">${wrongCount}</div>
          <div class="stat-meta">${wrongCount ? 'לחץ כדי לתרגל רק אותן ←' : 'אין טעויות פתוחות! 👏'}</div>
        </div>
        <div class="stat-card" style="cursor:pointer" id="statFlaggedCard">
          <div class="stat-label">⭐ מסומנים לחזרה</div>
          <div class="stat-value" style="color:var(--warning)">${flaggedCount}</div>
          <div class="stat-meta">${history.length ? `מבחן אחרון: ${history[0].score}/100` : 'סמן בכוכב מושגים חשובים'}</div>
        </div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
        <h2 style="margin:0;font-size:20px">🗺️ מסלול הנושאים — בחר נושא והתחל ללמוד</h2>
        <button class="btn btn-sm btn-soft" id="openCramQuick">⚡ דף מוקשי ברזל ליום המבחן</button>
      </div>

      <div class="grid-3" style="margin-bottom:24px">
        ${topics
          .map((t, idx) => {
            const theme = getTopicTheme(idx);
            const cList = t.concepts || [];
            const cDone = cList.filter((c) => window.SE_APP.isMastered(c.id)).length;
            const pct = cList.length ? Math.round((cDone / cList.length) * 100) : 0;
            const qList = questions.filter((q) => q.topicId === t.id);
            const qDone = qList.filter((q) => {
              const st = window.SE_APP.getQuestionStat(q.id);
              return st && st.correct;
            }).length;

            return `
              <div class="topic-card">
                <div class="topic-card-accent" style="background:${theme.grad}"></div>
                <div class="topic-card-inner">
                  <div style="display:flex;align-items:flex-start;gap:11px">
                    <div class="topic-icon-bubble" style="background:${theme.soft};color:${theme.color}">${t.icon || '📘'}</div>
                    <div style="flex:1;min-width:0">
                      <div style="font-size:16px;font-weight:800;line-height:1.3">${escapeHtml(t.title)}</div>
                      <div style="margin-top:4px;display:flex;gap:5px;flex-wrap:wrap">
                        ${priorityBadge(t.examPriority)}
                        <span class="badge badge-neutral">${escapeHtml(t.lectureRef || '')}</span>
                      </div>
                    </div>
                  </div>
                  <div style="font-size:13px;color:var(--text-secondary)">${escapeHtml(t.subtitle || '')}</div>
                  <div style="font-size:12.5px;color:var(--text-muted);display:flex;justify-content:space-between">
                    <span>מושגים: <strong>${cDone}/${cList.length}</strong></span>
                    <span>שאלות נכונות: <strong>${qDone}/${qList.length}</strong></span>
                  </div>
                  <div class="mini-progress" style="height:7px"><div class="mini-progress-fill" style="width:${pct}%;background:${theme.grad}"></div></div>
                  <div style="display:flex;gap:7px;margin-top:auto;padding-top:6px">
                    <button class="btn btn-sm btn-soft" style="flex:1" data-open-topic="${t.id}">📖 מושגים</button>
                    <button class="btn btn-sm" data-fc-topic="${t.id}" title="כרטיסיות פלאש">🃏</button>
                    <button class="btn btn-sm btn-primary" style="flex:1" data-practice-topic="${t.id}">🎯 תרגול (${qList.length})</button>
                  </div>
                </div>
              </div>`;
          })
          .join('')}
      </div>

      ${insights ? `
      <details class="card" open>
        <summary style="cursor:pointer;font-size:18px;font-weight:800;font-family:var(--font-display)">🔎 סודות 4 המבחנים הישנים (תשפ"ב–תשפ"ה) — ${escapeHtml(insights.examFormat)}</summary>
        <div class="grid-2" style="margin-top:14px">
          <div class="callout callout-exam" style="margin-top:0">
            <h4>📋 סגנון השאלות</h4>
            <ul>${insights.stylePatterns.map((p) => `<li>${p}</li>`).join('')}</ul>
          </div>
          <div class="callout callout-trap" style="margin-top:0">
            <h4>⚠️ מלכודות שחוזרות שוב ושוב</h4>
            <ul>${insights.commonTraps.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      </details>` : ''}
    `;

    root.querySelector('#heroSprintBtn').addEventListener('click', launchSprint5);
    root.querySelector('#heroFlashcardsBtn').addEventListener('click', () => switchView('flashcards'));
    root.querySelector('#heroExamBtn').addEventListener('click', () => switchView('exam'));
    root.querySelector('#openCramQuick').addEventListener('click', () => switchView('labs'));

    root.querySelector('#statWrongCard').addEventListener('click', () => {
      state.practiceTopic = 'all';
      state.practiceType = 'wrong';
      state.practiceSprintLimit = null;
      rebuildPracticeDeck();
      switchView('practice');
    });
    root.querySelector('#statFlaggedCard').addEventListener('click', () => {
      state.conceptTopic = 'all';
      state.conceptStatus = 'flagged';
      switchView('concepts');
    });

    root.querySelectorAll('[data-open-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conceptTopic = btn.dataset.openTopic;
        state.conceptStatus = 'all';
        // Auto-expand first concept in topic for immediate welcoming study!
        const t = topics.find((x) => x.id === state.conceptTopic);
        if (t && t.concepts && t.concepts[0]) state.expandedConcepts.add(t.concepts[0].id);
        switchView('concepts');
      });
    });
    root.querySelectorAll('[data-fc-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fcTopic = btn.dataset.fcTopic;
        state.fcMode = 'all';
        rebuildFlashcardDeck();
        switchView('flashcards');
      });
    });
    root.querySelectorAll('[data-practice-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practiceTopic = btn.dataset.practiceTopic;
        state.practicePriority = 'all';
        state.practiceType = 'all';
        state.practiceSprintLimit = null;
        rebuildPracticeDeck();
        switchView('practice');
      });
    });
  }

  // =========================================================================
  // View 2: 3D Interactive Flashcards Mode (🃏 כרטיסיות פלאש)
  // =========================================================================

  function rebuildFlashcardDeck() {
    let list = window.SE_APP.getConcepts();
    if (state.fcTopic !== 'all') list = list.filter((c) => c.topicId === state.fcTopic);
    if (state.fcMode === 'unmastered') list = list.filter((c) => !window.SE_APP.isMastered(c.id));
    if (state.fcMode === 'flagged') list = list.filter((c) => window.SE_APP.isFlagged(c.id));
    state.fcDeck = shuffleArray(list);
    state.fcIdx = 0;
    state.fcFlipped = false;
    state.fcDoneCount = 0;
  }

  function renderFlashcards(root) {
    const topics = window.SE_APP.getTopics();
    if (!state.fcDeck.length) rebuildFlashcardDeck();
    const cur = state.fcDeck[state.fcIdx];

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🃏 כרטיסיות פלאש לשינון מהיר וכיפי</h1>
          <p class="page-subtitle">נסה להיזכר בהגדרה ובמלכודת המבחן, לחץ על הכרטיסייה כדי להפוך אותה, וסמן אם ידעת (+15 XP) או שתרצה לחזור עליה שוב!</p>
        </div>
        <button class="btn btn-sm" id="fcShuffleBtn">🔀 ערבב חפיסה</button>
      </div>

      <div class="filter-bar">
        <select class="filter-select" id="fcTopicSel">
          <option value="all">כל הנושאים</option>
          ${topics.map((t) => `<option value="${t.id}" ${state.fcTopic === t.id ? 'selected' : ''}>${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}
        </select>
        <div class="filter-group" style="margin-right:auto">
          ${[
            ['all', 'כל הכרטיסיות'],
            ['unmastered', 'עדיין לא בשליטה'],
            ['flagged', '⭐ מסומנים לחזרה'],
          ].map(([k, l]) => `<button class="chip ${state.fcMode === k ? 'active' : ''}" data-fcmode="${k}">${l}</button>`).join('')}
        </div>
      </div>

      ${!cur ? `
        <div class="card" style="text-align:center;padding:40px 20px">
          <div style="font-size:48px">🎉</div>
          <h2>סיימת את כל הכרטיסיות בסינון הזה!</h2>
          <p style="color:var(--text-secondary)">אפשר לערבב מחדש או לעבור לנושא אחר.</p>
          <button class="btn btn-primary" id="fcResetAll">הצג את כל הכרטיסיות</button>
        </div>
      ` : `
        <div style="text-align:center;font-size:13.5px;font-weight:700;color:var(--text-muted)">
          כרטיסייה ${state.fcIdx + 1} מתוך ${state.fcDeck.length} · הושלמו בסשן: ${state.fcDoneCount}
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${state.fcFlipped ? 'flipped' : ''}" id="fcCardEl">
            <div class="flashcard-face flashcard-front">
              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
                <span class="badge badge-neutral">${cur.topicIcon || ''} ${escapeHtml(cur.topicTitle)}</span>
                ${priorityBadge(cur.priority)}
              </div>
              <h2 style="margin:6px 0 0;font-size:24px;line-height:1.3">${escapeHtml(cur.title)}</h2>
              ${cur.titleEn ? `<div class="concept-en" style="font-size:15px">${escapeHtml(cur.titleEn)}</div>` : ''}
              <p style="color:var(--text-muted);margin:6px 0;font-size:14.5px">נסה לענות לעצמך בראש: מה זה בדיוק, ואיפה המלכודת במבחן?</p>
              <span class="flashcard-tap-hint">👆 לחץ על הכרטיסייה כדי להפוך ולגלות</span>
            </div>

            <div class="flashcard-face flashcard-back">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                  <strong style="color:var(--primary)">📖 התמצית המדויקת</strong>
                  <button class="btn btn-sm btn-soft" id="fcOpenFullBtn">להסבר המלא ↗</button>
                </div>
                <p style="font-size:15.5px;font-weight:600;margin:0 0 12px">${escapeHtml(cur.summary)}</p>
                ${cur.traps && cur.traps.length ? `
                  <div class="callout callout-trap" style="margin-top:8px;padding:10px 12px">
                    <h4 style="margin:0 0 5px;font-size:13.5px">⚠️ מלכודת מבחן חובה לזכור:</h4>
                    <div style="font-size:13.5px">${cur.traps[0]}</div>
                  </div>` : ''}
                ${cur.examples && cur.examples.length ? `
                  <div class="callout callout-example" style="margin-top:8px;padding:10px 12px">
                    <h4 style="margin:0 0 5px;font-size:13.5px">💡 דוגמה מהמבחן:</h4>
                    <div style="font-size:13.5px">${cur.examples[0]}</div>
                  </div>` : ''}
              </div>
              <div style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:10px">לחץ שוב כדי להפוך חזרה</div>
            </div>
          </div>
        </div>

        <div class="flashcard-controls">
          <button class="btn btn-danger btn-lg" id="fcAgainBtn">🔁 עוד חזרה (החזר לתור)</button>
          <button class="btn btn-soft btn-lg" id="fcFlipBtn">🔄 הפוך כרטיסייה</button>
          <button class="btn btn-success btn-lg" id="fcKnowBtn">✅ ידעתי! (+15 XP)</button>
        </div>
      `}
    `;

    root.querySelector('#fcTopicSel').addEventListener('change', (e) => {
      state.fcTopic = e.target.value;
      rebuildFlashcardDeck();
      render();
    });
    root.querySelectorAll('[data-fcmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fcMode = btn.dataset.fcmode;
        rebuildFlashcardDeck();
        render();
      });
    });
    root.querySelector('#fcShuffleBtn').addEventListener('click', () => {
      rebuildFlashcardDeck();
      showToast('🔀 החפיסה עורבבה!');
      render();
    });
    const resetBtn = root.querySelector('#fcResetAll');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.fcTopic = 'all';
        state.fcMode = 'all';
        rebuildFlashcardDeck();
        render();
      });
    }

    if (cur) {
      const toggleFlip = () => {
        state.fcFlipped = !state.fcFlipped;
        const el = document.getElementById('fcCardEl');
        if (el) el.classList.toggle('flipped', state.fcFlipped);
      };
      root.querySelector('#fcCardEl').addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        toggleFlip();
      });
      root.querySelector('#fcFlipBtn').addEventListener('click', toggleFlip);

      root.querySelector('#fcOpenFullBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        state.conceptTopic = cur.topicId;
        state.conceptStatus = 'all';
        state.expandedConcepts.add(cur.id);
        switchView('concepts');
      });

      root.querySelector('#fcAgainBtn').addEventListener('click', () => {
        // Put card back 3 positions later for spaced repetition!
        const [card] = state.fcDeck.splice(state.fcIdx, 1);
        const insertAt = Math.min(state.fcDeck.length, state.fcIdx + 3);
        state.fcDeck.splice(insertAt, 0, card);
        state.fcFlipped = false;
        showToast('🔁 הכרטיסייה תחזור אליך בעוד כמה קלפים');
        render();
      });

      root.querySelector('#fcKnowBtn').addEventListener('click', () => {
        const res = window.SE_APP.awardXp(15, true);
        if (!window.SE_APP.isMastered(cur.id)) {
          window.SE_APP.toggleMastered(cur.id);
        }
        state.fcDoneCount++;
        state.fcDeck.splice(state.fcIdx, 1);
        if (state.fcIdx >= state.fcDeck.length) state.fcIdx = 0;
        state.fcFlipped = false;
        if (res.leveledUp) {
          fireConfetti(60);
          showToast(`🏆 עלית דרגה: ${res.newRank.icon} ${res.newRank.title}!`);
        } else if (state.fcDoneCount % 5 === 0) {
          fireConfetti(35);
          showToast(`🎉 אש! סיימת ${state.fcDoneCount} כרטיסיות ברצף!`);
        } else {
          showToast('✅ מעולה! +15 XP');
        }
        render();
      });
    }
  }

  // =========================================================================
  // View 3: Concepts Library (with Inline Mini Self-Check Quiz!)
  // =========================================================================

  function getFilteredConcepts() {
    const all = window.SE_APP.getConcepts();
    const q = state.searchQuery.trim().toLowerCase();
    return all.filter((c) => {
      if (state.conceptTopic !== 'all' && c.topicId !== state.conceptTopic) return false;
      if (state.conceptPriority !== 'all' && c.priority !== state.conceptPriority) return false;
      if (state.conceptStatus === 'mastered' && !window.SE_APP.isMastered(c.id)) return false;
      if (state.conceptStatus === 'unmastered' && window.SE_APP.isMastered(c.id)) return false;
      if (state.conceptStatus === 'flagged' && !window.SE_APP.isFlagged(c.id)) return false;
      if (state.conceptStatus === 'video' && !window.SE_APP.getConceptVideo(c)) return false;
      if (q) {
        const hay = [c.title, c.titleEn, c.summary, c.explanation, ...(c.examples || []), ...(c.traps || []), c.topicTitle].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderConcepts(root) {
    const topics = window.SE_APP.getTopics();
    const allQuestions = window.SE_APP.getQuestions();
    const activeTopicIdx = topics.findIndex((t) => t.id === state.conceptTopic);
    const activeTopicObj = activeTopicIdx >= 0 ? topics[activeTopicIdx] : null;
    const filtered = getFilteredConcepts();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${activeTopicObj ? `${activeTopicObj.icon || '📘'} ${escapeHtml(activeTopicObj.title)}` : '📚 לומדים מושגים וסיכומים'}</h1>
          <p class="page-subtitle">${activeTopicObj ? escapeHtml(activeTopicObj.subtitle || '') : `מציג ${filtered.length} מושגים מפורטים — כל מושג כולל הסבר, דוגמאות, מלכודות מבחן ושאלת בדיקה עצמית מהירה!`}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" id="expandAllBtn">פתח הכל</button>
          <button class="btn btn-sm" id="collapseAllBtn">כווץ הכל</button>
          ${activeTopicObj ? `<button class="btn btn-sm btn-soft" id="fcCurrentTopicBtn">🃏 כרטיסיות לנושא</button>` : ''}
          ${activeTopicObj ? `<button class="btn btn-sm btn-primary" id="practiceCurrentTopicBtn">🎯 תרגול שאלות</button>` : ''}
        </div>
      </div>

      ${activeTopicObj && activeTopicObj.whyCritical ? `
        <div class="callout callout-exam" style="margin-top:0;margin-bottom:16px">
          <h4>🔥 למה הנושא הזה קריטי למבחן? (${escapeHtml(activeTopicObj.examFrequency || '')})</h4>
          <p style="margin:0">${activeTopicObj.whyCritical}</p>
        </div>` : ''}

      <div class="filter-bar">
        <div class="filter-group">
          <select class="filter-select" id="filterConceptTopic">
            <option value="all">כל הנושאים (${topics.length})</option>
            ${topics.map((t) => `<option value="${t.id}" ${state.conceptTopic === t.id ? 'selected' : ''}>${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}
          </select>
          <select class="filter-select" id="filterConceptPriority">
            <option value="all" ${state.conceptPriority === 'all' ? 'selected' : ''}>כל רמות החשיבות</option>
            <option value="critical" ${state.conceptPriority === 'critical' ? 'selected' : ''}>🔥 קריטי למבחן</option>
            <option value="high" ${state.conceptPriority === 'high' ? 'selected' : ''}>⭐ חשיבות גבוהה</option>
            <option value="medium" ${state.conceptPriority === 'medium' ? 'selected' : ''}>📘 ידע משלים</option>
          </select>
        </div>

        <div class="filter-group" style="margin-right:auto">
          ${[
            ['all', 'הכל'],
            ['unmastered', 'טרם למדתי'],
            ['mastered', '✓ למדתי'],
            ['flagged', '⭐ לחזרה'],
            ['video', '🎬 עם וידאו'],
          ].map(([k, lbl]) => `<button class="chip ${state.conceptStatus === k ? 'active' : ''}" data-cstatus="${k}">${lbl}</button>`).join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `<div class="card">לא נמצאו מושגים בסינון זה. נסה לנקות את החיפוש או הסינון.</div>` : `
      <div class="concept-list">
        ${filtered.map((c) => renderConceptCardHtml(c, allQuestions)).join('')}
      </div>`}
    `;

    root.querySelector('#filterConceptTopic').addEventListener('change', (e) => { state.conceptTopic = e.target.value; render(); });
    root.querySelector('#filterConceptPriority').addEventListener('change', (e) => { state.conceptPriority = e.target.value; render(); });
    root.querySelectorAll('[data-cstatus]').forEach((btn) => {
      btn.addEventListener('click', () => { state.conceptStatus = btn.dataset.cstatus; render(); });
    });
    root.querySelector('#expandAllBtn').addEventListener('click', () => { filtered.forEach((c) => state.expandedConcepts.add(c.id)); render(); });
    root.querySelector('#collapseAllBtn').addEventListener('click', () => { state.expandedConcepts.clear(); render(); });

    if (activeTopicObj) {
      root.querySelector('#fcCurrentTopicBtn').addEventListener('click', () => {
        state.fcTopic = activeTopicObj.id;
        state.fcMode = 'all';
        rebuildFlashcardDeck();
        switchView('flashcards');
      });
      root.querySelector('#practiceCurrentTopicBtn').addEventListener('click', () => {
        state.practiceTopic = activeTopicObj.id;
        state.practiceType = 'all';
        state.practicePriority = 'all';
        state.practiceSprintLimit = null;
        rebuildPracticeDeck();
        switchView('practice');
      });
    }

    root.querySelectorAll('[data-toggle-concept]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const id = el.dataset.toggleConcept;
        if (state.expandedConcepts.has(id)) state.expandedConcepts.delete(id);
        else state.expandedConcepts.add(id);
        render();
      });
    });

    root.querySelectorAll('[data-master-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const res = window.SE_APP.toggleMastered(btn.dataset.masterId);
        if (res.mastered) {
          if (res.xpResult && res.xpResult.leveledUp) {
            fireConfetti(55);
            showToast(`🏆 עלית דרגה: ${res.xpResult.newRank.icon} ${res.xpResult.newRank.title}!`);
          } else {
            showToast('✅ כל הכבוד! המושג סומן כ"למדתי" (+25 XP)');
          }
        } else {
          showToast('הסימון הוסר');
        }
        render();
      });
    });

    root.querySelectorAll('[data-flag-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const now = window.SE_APP.toggleFlagged(btn.dataset.flagId);
        showToast(now ? '⭐ סומן לחזרה לפני המבחן' : 'הוסר מרשימת החזרה');
        render();
      });
    });

    root.querySelectorAll('[data-edit-video]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const c = window.SE_APP.getConcepts().find((x) => x.id === btn.dataset.editVideo);
        if (c) openVideoModal(c);
      });
    });

    root.querySelectorAll('[data-save-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cId = btn.dataset.saveNote;
        const ta = root.querySelector(`textarea[data-note-input="${cId}"]`);
        window.SE_APP.setNote(cId, ta ? ta.value : '');
        showToast('📝 ההערה נשמרה');
      });
    });

    // Inline mini self-check answers
    root.querySelectorAll('[data-inline-cid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.inlineCid;
        const qid = btn.dataset.inlineQid;
        const oidx = Number(btn.dataset.inlineOidx);
        const qObj = allQuestions.find((x) => x.id === qid);
        if (!qObj) return;
        const isOk = Boolean(qObj.options[oidx] && qObj.options[oidx].isCorrect);
        state.inlineCheckAnswers[cid] = { qId: qid, pickedIdx: oidx };
        const res = window.SE_APP.recordQuestionAnswer(qid, isOk);
        if (isOk) {
          if (res.streak >= 3) fireConfetti(32);
          showToast(`🎯 בול! +${res.streak >= 3 ? 30 : 20} XP`);
        }
        render();
      });
    });
  }

  function renderConceptCardHtml(c, allQuestions) {
    const mastered = window.SE_APP.isMastered(c.id);
    const flagged = window.SE_APP.isFlagged(c.id);
    const isOpen = state.expandedConcepts.has(c.id);
    const video = window.SE_APP.getConceptVideo(c);
    const embedUrl = video && video.url ? window.SE_APP.parseVideoEmbedUrl(video.url) : null;
    const note = window.SE_APP.getNote(c.id);
    const examTagsHtml = (c.examTags || []).map((t) => `<span class="badge badge-accent">📝 ${escapeHtml(t)}</span>`).join('');

    let videoHtml = '';
    if (isOpen) {
      const searchQ = encodeURIComponent((video && video.searchQuery) || `${c.titleEn || c.title} software engineering explained`);
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${searchQ}`;
      videoHtml = `
        <div class="video-card">
          <div class="video-card-header">
            <div>
              <strong>🎬 סרטון הסבר: ${escapeHtml((video && video.title) || c.title)}</strong>
              ${video && video.reason ? `<div style="font-size:12.5px;color:var(--text-muted)">${escapeHtml(video.reason)}</div>` : ''}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <a class="btn btn-sm" href="${ytSearchUrl}" target="_blank" rel="noopener">🔍 חפש ב-YouTube</a>
              ${video && video.url && !embedUrl ? `<a class="btn btn-sm btn-soft" href="${escapeHtml(video.url)}" target="_blank" rel="noopener">▶️ פתח</a>` : ''}
              <button class="btn btn-sm btn-soft" data-edit-video="${c.id}">${video && video.url ? '✏️ עדכן קישור' : '+ הדבק קישור וידאו'}</button>
            </div>
          </div>
          ${embedUrl ? `<div class="video-embed-wrap"><iframe src="${embedUrl}" allowfullscreen loading="lazy"></iframe></div>` : ''}
        </div>`;
    }

    // Inline Quick Self-Check linked to this exact concept!
    let miniCheckHtml = '';
    if (isOpen) {
      const linkedQ = allQuestions.find((q) => q.conceptRef === c.id && !q.svg);
      if (linkedQ) {
        const ans = state.inlineCheckAnswers[c.id];
        const done = Boolean(ans && ans.qId === linkedQ.id);
        miniCheckHtml = `
          <div class="mini-check-box">
            <div style="font-weight:800;font-size:14.5px;color:var(--primary)">🧠 בדוק את עצמך מיד (שאלה בסגנון המבחן):</div>
            <div style="margin-top:6px;font-weight:700;font-size:14.5px;white-space:pre-line">${escapeHtml(linkedQ.question)}</div>
            <div class="mini-check-opts">
              ${linkedQ.options.map((o, i) => {
                let cls = '';
                if (done) {
                  if (o.isCorrect) cls = 'ok';
                  else if (ans.pickedIdx === i) cls = 'err';
                }
                return `<button class="mini-opt-btn ${cls}" data-inline-cid="${c.id}" data-inline-qid="${linkedQ.id}" data-inline-oidx="${i}" ${done ? 'disabled' : ''}>${escapeHtml(o.text)}</button>`;
              }).join('')}
            </div>
            ${done ? `
              <div style="margin-top:10px;font-size:13.5px;background:var(--bg-elevated);padding:10px 12px;border-radius:10px;border:1px solid var(--border)">
                <strong>${linkedQ.options[ans.pickedIdx].isCorrect ? '✅ מדויק!' : '❌ כמעט — שים לב:'}</strong>
                ${linkedQ.options[ans.pickedIdx].why}
                ${!linkedQ.options[ans.pickedIdx].isCorrect ? `<div style="margin-top:5px;color:var(--success)"><strong>✔ הנכונה:</strong> ${linkedQ.options.find((x) => x.isCorrect).why}</div>` : ''}
              </div>` : ''}
          </div>`;
      }
    }

    return `
      <article class="concept-card ${mastered ? 'mastered' : ''} ${flagged ? 'flagged' : ''}" id="concept-${c.id}">
        <div class="concept-header" data-toggle-concept="${c.id}">
          <div class="concept-title-wrap">
            <div class="concept-title-row">
              <h3 class="concept-title">${escapeHtml(c.title)}</h3>
              ${c.titleEn ? `<span class="concept-en">(${escapeHtml(c.titleEn)})</span>` : ''}
              ${priorityBadge(c.priority)}
              ${examTagsHtml}
              ${state.conceptTopic === 'all' ? `<span class="badge badge-neutral">${c.topicIcon || ''} ${escapeHtml(c.topicTitle)}</span>` : ''}
            </div>
            <p class="concept-tldr"><strong>בשורה אחת:</strong> ${escapeHtml(c.summary)}</p>
          </div>
          <div class="concept-actions">
            <button class="btn btn-sm ${mastered ? 'btn-success' : ''}" data-master-id="${c.id}">${mastered ? '✓ למדתי' : 'סמן למדתי'}</button>
            <button class="btn btn-sm ${flagged ? 'btn-soft' : ''}" data-flag-id="${c.id}">${flagged ? '⭐ לחזרה' : '☆'}</button>
            <span style="font-size:14px;color:var(--text-muted);padding:0 4px">${isOpen ? '▲' : '▼'}</span>
          </div>
        </div>

        ${isOpen ? `
        <div class="concept-body">
          <div class="concept-section">
            <h4>📖 הסבר ברור ואיך זה עובד בפועל</h4>
            <div>${c.explanation}</div>
          </div>

          ${c.diagramSvg ? `<div class="diagram-box">${c.diagramSvg}</div>` : ''}
          ${c.code ? `<pre class="code-block"><code>${escapeHtml(c.code)}</code></pre>` : ''}

          ${c.examples && c.examples.length ? `
          <div class="callout callout-example">
            <h4>💡 דוגמאות מהנדסת תוכנה ומהקורס</h4>
            <ul>${c.examples.map((ex) => `<li>${ex}</li>`).join('')}</ul>
          </div>` : ''}

          ${c.traps && c.traps.length ? `
          <div class="callout callout-trap">
            <h4>⚠️ איפה קל להתבלבל במבחן?</h4>
            <ul>${c.traps.map((tr) => `<li>${tr}</li>`).join('')}</ul>
          </div>` : ''}

          ${miniCheckHtml}
          ${videoHtml}

          <details style="margin-top:14px">
            <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--text-muted)">📝 הערה אישית שלי ${note ? '(שמורה ✓)' : ''}</summary>
            <div style="margin-top:8px">
              <textarea data-note-input="${c.id}" rows="2" style="width:100%;padding:9px;border-radius:10px;border:1.5px solid var(--border);background:var(--bg-subtle)" placeholder="רשום כאן תזכורת או דגש מהמרצה...">${escapeHtml(note)}</textarea>
              <button class="btn btn-sm btn-soft" style="margin-top:6px" data-save-note="${c.id}">שמור הערה</button>
            </div>
          </details>
        </div>` : ''}
      </article>`;
  }

  function openVideoModal(concept) {
    const existing = window.SE_APP.getConceptVideo(concept);
    const modalRoot = document.getElementById('modalRoot');
    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="videoModalBackdrop">
        <div class="modal-box">
          <div class="modal-header">
            <h3 style="margin:0">🎬 הוספת / עדכון סרטון הסבר</h3>
            <button class="btn btn-sm" id="closeVideoModal">✕</button>
          </div>
          <p style="margin-top:0;color:var(--text-secondary)">מושג: <strong>${escapeHtml(concept.title)}</strong></p>
          <div class="form-field">
            <label>קישור לסרטון (YouTube / Vimeo — יוטמע אוטומטית בתוך הכרטיס!)</label>
            <input type="url" id="videoUrlInput" class="ltr" value="${escapeHtml((existing && existing.url) || '')}" placeholder="https://www.youtube.com/watch?v=..." />
          </div>
          <div class="form-field">
            <label>כותרת הסרטון (אופציונלי)</label>
            <input type="text" id="videoTitleInput" value="${escapeHtml((existing && existing.title) || '')}" placeholder="למשל: הסבר קצר על Include vs Extend" />
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
            <button class="btn btn-danger btn-sm" id="removeVideoBtn">הסר קישור</button>
            <button class="btn btn-primary" id="saveVideoBtn">שמור סרטון</button>
          </div>
        </div>
      </div>`;
    const close = () => { modalRoot.innerHTML = ''; };
    modalRoot.querySelector('#closeVideoModal').addEventListener('click', close);
    modalRoot.querySelector('#videoModalBackdrop').addEventListener('click', (e) => { if (e.target.id === 'videoModalBackdrop') close(); });
    modalRoot.querySelector('#removeVideoBtn').addEventListener('click', () => { window.SE_APP.setConceptVideo(concept.id, '', ''); close(); showToast('הקישור הוסר'); render(); });
    modalRoot.querySelector('#saveVideoBtn').addEventListener('click', () => {
      window.SE_APP.setConceptVideo(concept.id, modalRoot.querySelector('#videoUrlInput').value, modalRoot.querySelector('#videoTitleInput').value);
      close(); showToast('🎬 הסרטון נשמר בהצלחה!'); render();
    });
  }

  // =========================================================================
  // View 4: Smart Practice Mode + Sprint 5
  // =========================================================================

  function getFilteredQuestions() {
    const all = window.SE_APP.getQuestions();
    const q = state.searchQuery.trim().toLowerCase();
    return all.filter((item) => {
      if (state.practiceTopic !== 'all' && item.topicId !== state.practiceTopic) return false;
      if (state.practicePriority !== 'all' && item.priority !== state.practicePriority) return false;
      if (state.practiceType === 'mcq' && item.type !== 'mcq') return false;
      if (state.practiceType === 'tf' && item.type !== 'tf') return false;
      if (state.practiceType === 'visual' && !item.svg && !item.code && !item.isCalc) return false;
      if (state.practiceType === 'wrong') {
        const st = window.SE_APP.getQuestionStat(item.id);
        if (!st || st.correct) return false;
      }
      if (state.practiceType === 'unseen') {
        if (window.SE_APP.getQuestionStat(item.id)) return false;
      }
      if (q) {
        const hay = [item.question, item.source, item.keyTakeaway, ...(item.options || []).map((o) => o.text + ' ' + o.why)].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function rebuildPracticeDeck() {
    let deck = shuffleArray(getFilteredQuestions());
    if (state.practiceSprintLimit) deck = deck.slice(0, state.practiceSprintLimit);
    state.practiceDeck = deck;
    state.practiceIdx = 0;
    state.practiceSelected = null;
    preparePracticeOptions();
  }

  function preparePracticeOptions() {
    const cur = state.practiceDeck[state.practiceIdx];
    if (!cur) { state.practiceOptionOrder = []; return; }
    const indices = cur.options.map((_, i) => i);
    state.practiceOptionOrder = cur.type === 'tf' ? indices : shuffleArray(indices);
  }

  function renderPractice(root) {
    const topics = window.SE_APP.getTopics();
    const game = window.SE_APP.getGameState();
    if (!state.practiceDeck.length && getFilteredQuestions().length > 0) rebuildPracticeDeck();

    const sprintFinished = state.practiceSprintLimit && state.practiceSessionTotal >= state.practiceDeck.length && state.practiceSelected === null && state.practiceDeck.length > 0 && state.practiceIdx >= state.practiceDeck.length;
    const cur = sprintFinished ? null : state.practiceDeck[state.practiceIdx];
    const topicMap = new Map(topics.map((t) => [t.id, t]));

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${state.practiceSprintLimit ? '⚡ ספרינט בזק — 5 שאלות!' : '🎯 תרגול שאלות בסגנון המבחנים'}</h1>
          <p class="page-subtitle">האפשרויות מתערבבות בכל סבב · פירוק ממוספר למה הנכונה נכונה ולמה כל אפשרות אחרת שגויה.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="badge badge-high">🔥 רצף: ${game.streak}</span>
          <span class="badge badge-success">סשן: ${state.practiceSessionCorrect}/${state.practiceSessionTotal}</span>
          <button class="btn btn-sm" id="reshufflePracticeBtn">🔀 ערבב</button>
        </div>
      </div>

      ${!state.practiceSprintLimit ? `
      <div class="filter-bar">
        <select class="filter-select" id="pTopicSel">
          <option value="all">כל הנושאים</option>
          ${topics.map((t) => `<option value="${t.id}" ${state.practiceTopic === t.id ? 'selected' : ''}>${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}
        </select>
        <select class="filter-select" id="pPrioSel">
          <option value="all" ${state.practicePriority === 'all' ? 'selected' : ''}>כל רמות החשיבות</option>
          <option value="critical" ${state.practicePriority === 'critical' ? 'selected' : ''}>🔥 קריטי למבחן</option>
          <option value="high" ${state.practicePriority === 'high' ? 'selected' : ''}>⭐ חשיבות גבוהה</option>
        </select>
        <div class="filter-group" style="margin-right:auto">
          ${[
            ['all', 'הכל'],
            ['mcq', 'אמריקאיות'],
            ['tf', 'נכון / לא נכון'],
            ['visual', 'חישוב, קוד ודיאגרמות'],
            ['wrong', '🔁 טעויות שלי'],
            ['unseen', 'חדשות'],
          ].map(([k, lbl]) => `<button class="chip ${state.practiceType === k ? 'active' : ''}" data-ptype="${k}">${lbl}</button>`).join('')}
        </div>
      </div>` : ''}

      ${sprintFinished ? `
        <div class="card" style="text-align:center;padding:36px 20px">
          <div style="font-size:52px">${state.practiceSessionCorrect >= 4 ? '🏆' : '💪'}</div>
          <h2>סיימת את ספרינט 5 השאלות!</h2>
          <p style="font-size:18px">הצלחת ב-<strong>${state.practiceSessionCorrect} מתוך ${state.practiceDeck.length}</strong> שאלות!</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
            <button class="btn btn-fun btn-lg" id="againSprintBtn">⚡ עוד ספרינט 5!</button>
            <button class="btn btn-primary btn-lg" id="fullPracticeBtn">עבור לתרגול המלא</button>
          </div>
        </div>
      ` : !cur ? `
        <div class="card" style="text-align:center;padding:32px">
          <h3 style="margin-top:0">אין שאלות זמינות בסינון זה</h3>
          <button class="btn btn-primary" id="resetPracticeFilters">הצג את כל השאלות</button>
        </div>` : renderQuestionCardHtml(cur, topicMap)}
    `;

    const pTopicSel = root.querySelector('#pTopicSel');
    if (pTopicSel) pTopicSel.addEventListener('change', (e) => { state.practiceTopic = e.target.value; rebuildPracticeDeck(); render(); });
    const pPrioSel = root.querySelector('#pPrioSel');
    if (pPrioSel) pPrioSel.addEventListener('change', (e) => { state.practicePriority = e.target.value; rebuildPracticeDeck(); render(); });
    root.querySelectorAll('[data-ptype]').forEach((btn) => {
      btn.addEventListener('click', () => { state.practiceType = btn.dataset.ptype; rebuildPracticeDeck(); render(); });
    });
    root.querySelector('#reshufflePracticeBtn').addEventListener('click', () => {
      state.practiceSprintLimit = null;
      rebuildPracticeDeck();
      showToast('🔀 המאגר עורבב מחדש');
      render();
    });
    const againBtn = root.querySelector('#againSprintBtn');
    if (againBtn) againBtn.addEventListener('click', launchSprint5);
    const fullBtn = root.querySelector('#fullPracticeBtn');
    if (fullBtn) fullBtn.addEventListener('click', () => { state.practiceSprintLimit = null; rebuildPracticeDeck(); render(); });
    const resetBtn = root.querySelector('#resetPracticeFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.practiceTopic = 'all'; state.practicePriority = 'all'; state.practiceType = 'all';
        state.practiceSprintLimit = null; state.searchQuery = '';
        document.getElementById('globalSearchInput').value = '';
        rebuildPracticeDeck(); render();
      });
    }

    if (cur) {
      root.querySelectorAll('[data-pick-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.practiceSelected !== null) return;
          const origIdx = Number(btn.dataset.pickOpt);
          state.practiceSelected = origIdx;
          const isCorrect = Boolean(cur.options[origIdx].isCorrect);
          const res = window.SE_APP.recordQuestionAnswer(cur.id, isCorrect);
          state.practiceSessionTotal++;
          if (isCorrect) {
            state.practiceSessionCorrect++;
            if (res.xpResult && res.xpResult.leveledUp) {
              fireConfetti(60);
              showToast(`🏆 עלית דרגה: ${res.xpResult.newRank.icon} ${res.xpResult.newRank.title}!`);
            } else if (res.streak > 0 && res.streak % 3 === 0) {
              fireConfetti(38);
              showToast(`🔥 רצף מטורף של ${res.streak} נכונות ברצף! (+30 XP)`);
            } else {
              showToast('✅ מדויק! +20 XP');
            }
          }
          render();
        });
      });

      const prevBtn = root.querySelector('#pPrevBtn');
      const nextBtn = root.querySelector('#pNextBtn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (state.practiceIdx > 0) { state.practiceIdx--; state.practiceSelected = null; preparePracticeOptions(); render(); }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (state.practiceSprintLimit && state.practiceIdx + 1 >= state.practiceDeck.length) {
            state.practiceIdx = state.practiceDeck.length;
            state.practiceSelected = null;
            if (state.practiceSessionCorrect >= 4) fireConfetti(55);
          } else {
            state.practiceIdx = (state.practiceIdx + 1) % state.practiceDeck.length;
            state.practiceSelected = null;
            preparePracticeOptions();
          }
          render();
        });
      }
      const jumpConceptBtn = root.querySelector('#jumpToConceptRef');
      if (jumpConceptBtn) {
        jumpConceptBtn.addEventListener('click', () => {
          const cid = jumpConceptBtn.dataset.cid;
          const cObj = window.SE_APP.getConcepts().find((x) => x.id === cid);
          state.conceptTopic = cObj ? cObj.topicId : cur.topicId;
          state.conceptStatus = 'all';
          if (cid) state.expandedConcepts.add(cid);
          switchView('concepts');
          setTimeout(() => {
            const el = document.getElementById(`concept-${cid}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 90);
        });
      }
    }
  }

  function renderQuestionCardHtml(q, topicMap) {
    const topic = topicMap.get(q.topicId);
    const answered = state.practiceSelected !== null;
    const pickedOpt = answered ? q.options[state.practiceSelected] : null;
    const isRight = answered && pickedOpt && pickedOpt.isCorrect;
    const pct = Math.round(((state.practiceIdx + 1) / Math.max(1, state.practiceDeck.length)) * 100);

    const optionsHtml = state.practiceOptionOrder.map((origIdx, dispIdx) => {
      const opt = q.options[origIdx];
      let cls = '';
      if (answered) {
        if (opt.isCorrect) cls = 'correct';
        else if (origIdx === state.practiceSelected) cls = 'wrong';
      }
      return `
        <button class="option-btn ${cls}" data-pick-opt="${origIdx}" ${answered ? 'disabled' : ''}>
          <span class="option-letter">${HEB_LETTERS[dispIdx] || dispIdx + 1}</span>
          <span style="flex:1">${escapeHtml(opt.text)}</span>
        </button>`;
    }).join('');

    const breakdownHtml = answered ? `
      <div class="explanation-box">
        <div class="explanation-verdict ${isRight ? 'ok' : 'err'}">
          ${isRight ? '🎉 תשובה נכונה ומדויקת!' : '💡 כמעט! בוא נבין בדיוק למה:'}
        </div>
        ${q.keyTakeaway ? `<p style="margin:0 0 10px"><strong>📌 כלל הזהב לזכור:</strong> ${q.keyTakeaway}</p>` : ''}
        <strong>פירוק ממוספר של כל האפשרויות:</strong>
        <ol class="breakdown-list">
          ${state.practiceOptionOrder.map((origIdx, dispIdx) => {
            const opt = q.options[origIdx];
            return `
              <li class="breakdown-item ${opt.isCorrect ? 'is-correct' : 'is-wrong'}">
                <strong>${dispIdx + 1}. אפשרות ${HEB_LETTERS[dispIdx]} (${opt.isCorrect ? '✔ נכון' : '✘ שגוי'}):</strong>
                <span>${escapeHtml(opt.text)}</span>
                <div style="margin-top:4px;color:var(--text-secondary)">↳ ${opt.why}</div>
              </li>`;
          }).join('')}
        </ol>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
          ${q.conceptRef ? `<button class="btn btn-sm btn-soft" id="jumpToConceptRef" data-cid="${q.conceptRef}">📖 חזור למושג הרלוונטי</button>` : ''}
          <button class="btn btn-primary" id="pNextBtn">לשאלה הבאה ←</button>
        </div>
      </div>` : '';

    return `
      <div class="quiz-card">
        <div class="mini-progress" style="height:6px;margin-bottom:14px"><div class="mini-progress-fill" style="width:${pct}%"></div></div>
        <div class="quiz-meta-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="badge badge-neutral">שאלה ${state.practiceIdx + 1} מתוך ${state.practiceDeck.length}</span>
            ${topic ? `<span class="badge badge-neutral">${topic.icon || ''} ${escapeHtml(topic.title)}</span>` : ''}
            ${priorityBadge(q.priority)}
            ${q.source ? `<span class="badge badge-accent">📄 ${escapeHtml(q.source)}</span>` : ''}
          </div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-sm" id="pPrevBtn" ${state.practiceIdx === 0 ? 'disabled' : ''}>→ הקודמת</button>
            ${!answered ? `<button class="btn btn-sm" id="pNextBtn">דלג ←</button>` : ''}
          </div>
        </div>

        <div class="quiz-question-text">${escapeHtml(q.question)}</div>
        ${q.svg ? `<div class="diagram-box">${q.svg}</div>` : ''}
        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}

        <div class="options-list">${optionsHtml}</div>
        ${breakdownHtml}
      </div>`;
  }

  // =========================================================================
  // View 5: Timed Exam Simulator (20 Questions / 120 min)
  // =========================================================================

  function startExamSimulation(count, minutes, filterMode) {
    let pool = window.SE_APP.getQuestions().filter((q) => (filterMode === 'mcqOnly' ? q.type === 'mcq' : true));
    const critical = shuffleArray(pool.filter((q) => q.priority === 'critical'));
    const rest = shuffleArray(pool.filter((q) => q.priority !== 'critical'));
    const chosen = shuffleArray([...critical.slice(0, Math.ceil(count * 0.7)), ...rest]).slice(0, count);

    state.examActive = true;
    state.examFinished = false;
    state.examQuestions = chosen;
    state.examOptionOrders = chosen.map((q) => (q.type === 'tf' ? q.options.map((_, i) => i) : shuffleArray(q.options.map((_, i) => i))));
    state.examAnswers = {};
    state.examFlags = {};
    state.examCurrentIdx = 0;
    state.examRemainingSec = minutes * 60;
    state.examReviewFilter = 'all';

    if (state.examTimerId) clearInterval(state.examTimerId);
    state.examTimerId = setInterval(() => {
      if (!state.examActive || state.examFinished) { clearInterval(state.examTimerId); return; }
      state.examRemainingSec--;
      const timerEl = document.getElementById('examTimerDisplay');
      if (timerEl) timerEl.textContent = `⏱️ ${formatTime(Math.max(0, state.examRemainingSec))}`;
      if (state.examRemainingSec <= 0) finishExamSimulation();
    }, 1000);
    render();
  }

  function finishExamSimulation() {
    if (state.examTimerId) clearInterval(state.examTimerId);
    state.examFinished = true;
    const total = state.examQuestions.length;
    let correct = 0;
    const byTopic = {};

    state.examQuestions.forEach((q, idx) => {
      const picked = state.examAnswers[idx];
      const isOk = picked !== undefined && q.options[picked] && q.options[picked].isCorrect;
      if (isOk) correct++;
      window.SE_APP.recordQuestionAnswer(q.id, isOk);
      if (!byTopic[q.topicId]) byTopic[q.topicId] = { ok: 0, total: 0 };
      byTopic[q.topicId].total++;
      if (isOk) byTopic[q.topicId].ok++;
    });

    const score = total ? Math.round((correct / total) * 100) : 0;
    window.SE_APP.addExamResult({ date: new Date().toLocaleString('he-IL'), score, correct, total, byTopic });
    if (score >= 60) fireConfetti(70);
    render();
  }

  function renderExamView(root) {
    if (!state.examActive) {
      const history = window.SE_APP.getExamHistory();
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">⏱️ סימולציית מבחן אמיתי — 151060</h1>
            <p class="page-subtitle">במתכונת המרכז האקדמי לב: 20 שאלות × 5 נקודות, 120 דקות, דוח ביצועים ופירוק מלא אחרי הגשה.</p>
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3 style="margin-top:0">📝 בחר מתכונת סימולציה</h3>
            <p style="color:var(--text-secondary)">השאלות משוקללות לפי תדירות ההופעה במבחני תשפ"ב–תשפ"ה. עברת 60+? תקבל בונוס +100 XP! 🏆</p>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">
              <button class="btn btn-primary btn-lg" id="startFullExam">🚀 מבחן מלא (20 שאלות אמריקאיות · 120 דק׳)</button>
              <button class="btn btn-soft btn-lg" id="startMixedExam">🎯 מבחן משולב (20 שאלות כולל נכון/לא נכון · 90 דק׳)</button>
              <button class="btn btn-lg" id="startMiniExam">⚡ מיני-מבחן מהיר (10 שאלות · 35 דק׳)</button>
            </div>
          </div>
          <div class="card">
            <h3 style="margin-top:0">📊 היסטוריית סימולציות</h3>
            ${history.length === 0 ? `<p style="color:var(--text-muted)">עדיין לא ביצעת סימולציה — התחל אחת כדי לבדוק מוכנות!</p>` : `
              <table class="data-table">
                <thead><tr><th>תאריך</th><th>ציון</th><th>נכונות</th></tr></thead>
                <tbody>${history.slice(0, 8).map((h) => `<tr><td>${escapeHtml(h.date)}</td><td><strong style="color:${h.score >= 60 ? 'var(--success)' : 'var(--danger)'}">${h.score}</strong></td><td>${h.correct}/${h.total}</td></tr>`).join('')}</tbody>
              </table>`}
          </div>
        </div>`;
      root.querySelector('#startFullExam').addEventListener('click', () => startExamSimulation(20, 120, 'mcqOnly'));
      root.querySelector('#startMixedExam').addEventListener('click', () => startExamSimulation(20, 90, 'mixed'));
      root.querySelector('#startMiniExam').addEventListener('click', () => startExamSimulation(10, 35, 'mixed'));
      return;
    }

    if (state.examFinished) {
      const topics = window.SE_APP.getTopics();
      const topicMap = new Map(topics.map((t) => [t.id, t]));
      const total = state.examQuestions.length;
      let correct = 0;
      const byTopic = {};
      state.examQuestions.forEach((q, idx) => {
        const picked = state.examAnswers[idx];
        const ok = picked !== undefined && q.options[picked] && q.options[picked].isCorrect;
        if (ok) correct++;
        if (!byTopic[q.topicId]) byTopic[q.topicId] = { ok: 0, total: 0 };
        byTopic[q.topicId].total++;
        if (ok) byTopic[q.topicId].ok++;
      });
      const score = total ? Math.round((correct / total) * 100) : 0;

      root.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">${score >= 80 ? '🏆 תוצאה מעולה!' : score >= 60 ? '🎉 עברת את המבחן!' : '💪 יש מה לחזק — הנה הפירוט:'}</h1>
            <p class="page-subtitle">ציון סופי: <strong style="font-size:22px;color:${score >= 60 ? 'var(--success)' : 'var(--danger)'}">${score} / 100</strong> (${correct}/${total} נכונות)</p>
          </div>
          <button class="btn btn-primary" id="exitExamBtn">סימולציה חדשה</button>
        </div>

        <div class="card" style="margin-bottom:18px">
          <h3 style="margin-top:0">פילוח ביצועים לפי נושא</h3>
          <div class="grid-3">
            ${Object.entries(byTopic).map(([tid, st]) => {
              const t = topicMap.get(tid);
              const p = Math.round((st.ok / st.total) * 100);
              return `
                <div style="padding:11px 13px;border:1px solid var(--border);border-radius:12px">
                  <div style="font-weight:700;font-size:13.5px">${t ? `${t.icon} ${escapeHtml(t.title)}` : tid}</div>
                  <div style="font-size:12.5px;color:var(--text-muted);margin:4px 0">${st.ok}/${st.total} נכונות (${p}%)</div>
                  <div class="mini-progress"><div class="mini-progress-fill" style="width:${p}%;background:${p >= 60 ? 'var(--success)' : 'var(--danger)'}"></div></div>
                </div>`;
            }).join('')}
          </div>
        </div>

        <div class="filter-bar">
          <strong>סקירת שאלות והסברים:</strong>
          <div class="filter-group" style="margin-right:auto">
            <button class="chip ${state.examReviewFilter === 'all' ? 'active' : ''}" data-rev="all">הכל (${total})</button>
            <button class="chip ${state.examReviewFilter === 'wrong' ? 'active' : ''}" data-rev="wrong">רק טעויות (${total - correct})</button>
          </div>
        </div>

        <div class="concept-list">
          ${state.examQuestions.map((q, idx) => {
            const picked = state.examAnswers[idx];
            const ok = picked !== undefined && q.options[picked] && q.options[picked].isCorrect;
            if (state.examReviewFilter === 'wrong' && ok) return '';
            const order = state.examOptionOrders[idx];
            return `
              <div class="quiz-card" style="border-right:4px solid ${ok ? 'var(--success)' : 'var(--danger)'}">
                <div class="quiz-meta-row">
                  <strong>שאלה ${idx + 1} — ${ok ? '✅ נכון (+5 נק׳)' : '❌ שגוי'}</strong>
                  <span class="badge badge-neutral">${topicMap.get(q.topicId)?.title || ''}</span>
                </div>
                <div class="quiz-question-text">${escapeHtml(q.question)}</div>
                ${q.svg ? `<div class="diagram-box">${q.svg}</div>` : ''}
                ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
                <ol class="breakdown-list">
                  ${order.map((origIdx, dispIdx) => {
                    const opt = q.options[origIdx];
                    const wasPicked = picked === origIdx;
                    return `<li class="breakdown-item ${opt.isCorrect ? 'is-correct' : wasPicked ? 'is-wrong' : ''}"><strong>${dispIdx + 1}. ${HEB_LETTERS[dispIdx]} (${opt.isCorrect ? '✔ נכונה' : wasPicked ? '✘ הבחירה שלך' : '✘ שגוי'}):</strong> ${escapeHtml(opt.text)}<div style="margin-top:4px;color:var(--text-secondary)">↳ ${opt.why}</div></li>`;
                  }).join('')}
                </ol>
              </div>`;
          }).join('')}
        </div>`;
      root.querySelector('#exitExamBtn').addEventListener('click', () => { state.examActive = false; state.examFinished = false; render(); });
      root.querySelectorAll('[data-rev]').forEach((btn) => btn.addEventListener('click', () => { state.examReviewFilter = btn.dataset.rev; render(); }));
      return;
    }

    const idx = state.examCurrentIdx;
    const q = state.examQuestions[idx];
    const order = state.examOptionOrders[idx];
    const picked = state.examAnswers[idx];
    const answeredTotal = Object.keys(state.examAnswers).length;

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">📝 סימולציית מבחן פעילה</h1>
          <p class="page-subtitle">נענו ${answeredTotal} מתוך ${state.examQuestions.length} שאלות</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <div class="exam-timer" id="examTimerDisplay">⏱️ ${formatTime(state.examRemainingSec)}</div>
          <button class="btn btn-success" id="submitExamBtn">הגש מבחן</button>
          <button class="btn btn-danger btn-sm" id="cancelExamBtn">בטל</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="exam-nav-grid">
          ${state.examQuestions.map((_, i) => `<button class="exam-q-pill ${i === idx ? 'current' : ''} ${state.examAnswers[i] !== undefined ? 'answered' : ''} ${state.examFlags[i] ? 'flagged' : ''}" data-eq="${i}">${i + 1}</button>`).join('')}
        </div>
      </div>

      <div class="quiz-card">
        <div class="quiz-meta-row">
          <strong>שאלה ${idx + 1} מתוך ${state.examQuestions.length} (5 נקודות)</strong>
          <button class="btn btn-sm ${state.examFlags[idx] ? 'btn-soft' : ''}" id="toggleExamFlag">${state.examFlags[idx] ? '★ מסומנת לבדיקה' : '☆ סמן לבדיקה'}</button>
        </div>
        <div class="quiz-question-text">${escapeHtml(q.question)}</div>
        ${q.svg ? `<div class="diagram-box">${q.svg}</div>` : ''}
        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}
        <div class="options-list">
          ${order.map((origIdx, dispIdx) => `<button class="option-btn ${picked === origIdx ? 'selected' : ''}" data-exam-pick="${origIdx}"><span class="option-letter">${HEB_LETTERS[dispIdx]}</span><span style="flex:1">${escapeHtml(q.options[origIdx].text)}</span></button>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px">
          <button class="btn" id="examPrevBtn" ${idx === 0 ? 'disabled' : ''}>→ קודמת</button>
          <button class="btn btn-primary" id="examNextBtn">${idx === state.examQuestions.length - 1 ? 'סיים והגש ✓' : 'הבאה ←'}</button>
        </div>
      </div>`;

    root.querySelectorAll('[data-eq]').forEach((btn) => btn.addEventListener('click', () => { state.examCurrentIdx = Number(btn.dataset.eq); render(); }));
    root.querySelectorAll('[data-exam-pick]').forEach((btn) => btn.addEventListener('click', () => { state.examAnswers[idx] = Number(btn.dataset.examPick); render(); }));
    root.querySelector('#toggleExamFlag').addEventListener('click', () => { state.examFlags[idx] = !state.examFlags[idx]; render(); });
    root.querySelector('#examPrevBtn').addEventListener('click', () => { if (state.examCurrentIdx > 0) { state.examCurrentIdx--; render(); } });
    root.querySelector('#examNextBtn').addEventListener('click', () => {
      if (state.examCurrentIdx < state.examQuestions.length - 1) { state.examCurrentIdx++; render(); }
      else finishExamSimulation();
    });
    root.querySelector('#submitExamBtn').addEventListener('click', () => {
      const unanswered = state.examQuestions.length - Object.keys(state.examAnswers).length;
      if (unanswered > 0 && !confirm(`נותרו ${unanswered} שאלות ללא תשובה. להגיש בכל זאת?`)) return;
      finishExamSimulation();
    });
    root.querySelector('#cancelExamBtn').addEventListener('click', () => {
      if (!confirm('לבטל את הסימולציה?')) return;
      if (state.examTimerId) clearInterval(state.examTimerId);
      state.examActive = false; state.examFinished = false; render();
    });
  }

  // =========================================================================
  // View 6: Content Manager (Add Concept / Question / Topic / Backup)
  // =========================================================================

  function renderManageView(root) {
    const topics = window.SE_APP.getTopics();
    const custom = window.SE_APP.getCustomData();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">➕ הוספת חומרים חדשים וגיבוי</h1>
          <p class="page-subtitle">הוסף מושגים, שאלות תרגול או הרצאות חדשות בלי לפגוע במה שכבר קיים.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.manageTab === 'concept' ? 'active' : ''}" data-mtab="concept">📖 הוסף מושג</button>
        <button class="tab-btn ${state.manageTab === 'question' ? 'active' : ''}" data-mtab="question">🎯 הוסף שאלה</button>
        <button class="tab-btn ${state.manageTab === 'topic' ? 'active' : ''}" data-mtab="topic">🗂️ הוסף נושא</button>
        <button class="tab-btn ${state.manageTab === 'backup' ? 'active' : ''}" data-mtab="backup">💾 ייבוא / ייצוא</button>
      </div>
      <div id="manageBody"></div>
    `;

    root.querySelectorAll('[data-mtab]').forEach((btn) => btn.addEventListener('click', () => { state.manageTab = btn.dataset.mtab; render(); }));
    const body = root.querySelector('#manageBody');

    if (state.manageTab === 'concept') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">הוספת מושג חדש למאגר</h3>
          <form id="addConceptForm">
            <div class="form-grid">
              <div class="form-field"><label>נושא</label><select id="ncTopic" required>${topics.map((t) => `<option value="${t.id}">${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}</select></div>
              <div class="form-field"><label>חשיבות למבחן</label><select id="ncPriority"><option value="critical">🔥 קריטי</option><option value="high" selected>⭐ גבוהה</option><option value="medium">📘 משלים</option></select></div>
              <div class="form-field"><label>שם המושג</label><input type="text" id="ncTitle" required placeholder="למשל: בדיקות קופסה אפורה" /></div>
              <div class="form-field"><label>מונח באנגלית</label><input type="text" id="ncTitleEn" class="ltr" placeholder="Grey-Box Testing" /></div>
            </div>
            <div class="form-field"><label>תקציר בשורה אחת</label><input type="text" id="ncSummary" required /></div>
            <div class="form-field"><label>הסבר מפורט</label><textarea id="ncExplanation" rows="4" required></textarea></div>
            <div class="grid-2">
              <div class="form-field"><label>דוגמאות (שורה לכל דוגמה)</label><textarea id="ncExamples" rows="3"></textarea></div>
              <div class="form-field"><label>מלכודות מבחן (שורה לכל מלכודת)</label><textarea id="ncTraps" rows="3"></textarea></div>
            </div>
            <div class="form-field"><label>קישור וידאו (YouTube/Vimeo — אופציונלי)</label><input type="url" id="ncVideo" class="ltr" placeholder="https://www.youtube.com/watch?v=..." /></div>
            <button type="submit" class="btn btn-primary">➕ הוסף מושג</button>
          </form>
        </div>`;
      body.querySelector('#addConceptForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const vidUrl = body.querySelector('#ncVideo').value.trim();
        const explLines = body.querySelector('#ncExplanation').value.trim().split('\n').map((l) => `<p>${escapeHtml(l)}</p>`).join('');
        window.SE_APP.addCustomConcept({
          id: `custom-c-${Date.now()}`,
          topicId: body.querySelector('#ncTopic').value,
          title: body.querySelector('#ncTitle').value.trim(),
          titleEn: body.querySelector('#ncTitleEn').value.trim(),
          priority: body.querySelector('#ncPriority').value,
          examTags: ['תוספת אישית'],
          summary: body.querySelector('#ncSummary').value.trim(),
          explanation: explLines,
          examples: body.querySelector('#ncExamples').value.split('\n').map((s) => s.trim()).filter(Boolean),
          traps: body.querySelector('#ncTraps').value.split('\n').map((s) => s.trim()).filter(Boolean),
          video: vidUrl ? { url: vidUrl, title: `סרטון הסבר: ${body.querySelector('#ncTitle').value.trim()}` } : null,
        });
        showToast('✅ המושג נוסף בהצלחה!');
        e.target.reset();
        renderSidebar();
      });
    } else if (state.manageTab === 'question') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">הוספת שאלת תרגול חדשה</h3>
          <form id="addQuestionForm">
            <div class="form-grid">
              <div class="form-field"><label>נושא</label><select id="nqTopic">${topics.map((t) => `<option value="${t.id}">${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}</select></div>
              <div class="form-field"><label>סוג</label><select id="nqType"><option value="mcq">אמריקאית</option><option value="tf">נכון / לא נכון</option></select></div>
              <div class="form-field"><label>חשיבות</label><select id="nqPriority"><option value="critical">🔥 קריטי</option><option value="high" selected>⭐ גבוהה</option></select></div>
              <div class="form-field"><label>מקור</label><input type="text" id="nqSource" placeholder="תוספת אישית" /></div>
            </div>
            <div class="form-field"><label>נוסח השאלה</label><textarea id="nqText" rows="3" required></textarea></div>
            <div class="form-field"><label>כלל מפתח</label><input type="text" id="nqTakeaway" /></div>
            <div class="callout callout-tip" style="margin-top:0;margin-bottom:12px">
              <h4>✔ האפשרות הנכונה</h4>
              <div class="form-field"><label>טקסט</label><input type="text" id="nqOpt0" required /></div>
              <div class="form-field" style="margin-bottom:0"><label>למה היא נכונה?</label><input type="text" id="nqWhy0" required /></div>
            </div>
            <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
              <h4>✘ מסיח 1</h4>
              <div class="form-field"><label>טקסט</label><input type="text" id="nqOpt1" required /></div>
              <div class="form-field" style="margin-bottom:0"><label>למה שגוי?</label><input type="text" id="nqWhy1" required /></div>
            </div>
            <div id="extraDistractors">
              <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
                <h4>✘ מסיח 2</h4>
                <div class="form-field"><label>טקסט</label><input type="text" id="nqOpt2" /></div>
                <div class="form-field" style="margin-bottom:0"><label>למה שגוי?</label><input type="text" id="nqWhy2" /></div>
              </div>
              <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
                <h4>✘ מסיח 3</h4>
                <div class="form-field"><label>טקסט</label><input type="text" id="nqOpt3" /></div>
                <div class="form-field" style="margin-bottom:0"><label>למה שגוי?</label><input type="text" id="nqWhy3" /></div>
              </div>
            </div>
            <button type="submit" class="btn btn-primary">➕ הוסף שאלה</button>
          </form>
        </div>`;
      body.querySelector('#nqType').addEventListener('change', (e) => { body.querySelector('#extraDistractors').style.display = e.target.value === 'tf' ? 'none' : 'block'; });
      body.querySelector('#addQuestionForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const type = body.querySelector('#nqType').value;
        const opts = [
          { text: body.querySelector('#nqOpt0').value.trim(), isCorrect: true, why: body.querySelector('#nqWhy0').value.trim() },
          { text: body.querySelector('#nqOpt1').value.trim(), isCorrect: false, why: body.querySelector('#nqWhy1').value.trim() },
        ];
        if (type === 'mcq') {
          [2, 3].forEach((i) => {
            const t = body.querySelector(`#nqOpt${i}`).value.trim();
            if (t) opts.push({ text: t, isCorrect: false, why: body.querySelector(`#nqWhy${i}`).value.trim() || 'אפשרות זו שגויה.' });
          });
        }
        window.SE_APP.addCustomQuestion({
          id: `custom-q-${Date.now()}`,
          topicId: body.querySelector('#nqTopic').value,
          type,
          priority: body.querySelector('#nqPriority').value,
          source: body.querySelector('#nqSource').value.trim() || 'תוספת אישית',
          question: body.querySelector('#nqText').value.trim(),
          keyTakeaway: body.querySelector('#nqTakeaway').value.trim(),
          options: opts,
        });
        showToast('✅ השאלה נוספה למאגר!');
        e.target.reset();
        renderSidebar();
      });
    } else if (state.manageTab === 'topic') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">יצירת נושא חדש</h3>
          <form id="addTopicForm">
            <div class="form-grid">
              <div class="form-field"><label>שם הנושא</label><input type="text" id="ntTitle" required /></div>
              <div class="form-field"><label>אייקון</label><input type="text" id="ntIcon" value="📘" /></div>
              <div class="form-field"><label>מראה מקום</label><input type="text" id="ntRef" placeholder="הרצאה 14" /></div>
              <div class="form-field"><label>חשיבות</label><select id="ntPrio"><option value="critical">🔥 קריטי</option><option value="high" selected>⭐ גבוהה</option></select></div>
            </div>
            <div class="form-field"><label>תיאור קצר</label><input type="text" id="ntSub" /></div>
            <button type="submit" class="btn btn-primary">➕ צור נושא</button>
          </form>
        </div>`;
      body.querySelector('#addTopicForm').addEventListener('submit', (e) => {
        e.preventDefault();
        window.SE_APP.addCustomTopic({
          id: `custom-t-${Date.now()}`, order: 50,
          icon: body.querySelector('#ntIcon').value.trim() || '📘',
          title: body.querySelector('#ntTitle').value.trim(),
          subtitle: body.querySelector('#ntSub').value.trim(),
          lectureRef: body.querySelector('#ntRef').value.trim() || 'תוספת',
          examPriority: body.querySelector('#ntPrio').value,
          examFrequency: 'נוסף אישית', concepts: [],
        });
        showToast('✅ הנושא החדש נוסף!');
        e.target.reset();
        render();
      });
    } else {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h3 style="margin-top:0">💾 גיבוי וייבוא (JSON)</h3>
            <p style="color:var(--text-secondary)">שמור את כל ה-XP, ההתקדמות, ההערות, סרטוני הווידאו והחומרים שהוספת — כדי להעביר בין המחשב לטלפון!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0">
              <button class="btn btn-primary" id="exportJsonBtn">⬇️ ייצא גיבוי (JSON)</button>
              <label class="btn btn-soft" style="cursor:pointer">⬆️ ייבא גיבוי<input type="file" id="importJsonInput" accept=".json" style="display:none" /></label>
              <button class="btn btn-danger" id="resetProgressBtn">🗑️ אפס התקדמות</button>
            </div>
            <div style="font-size:13px;color:var(--text-muted)">תוספות אישיות: <strong>${custom.topics.length}</strong> נושאים · <strong>${custom.concepts.length}</strong> מושגים · <strong>${custom.questions.length}</strong> שאלות.</div>
          </div>
          <div class="card">
            <h3 style="margin-top:0">🧩 הוספה מודולרית עם סקריפט CLI</h3>
            <pre class="code-block"><code>node scripts/add-material.mjs topic t12-extra "כותרת"
node scripts/add-material.mjs questions q06-extra
node scripts/add-material.mjs import ./file.json</code></pre>
          </div>
        </div>`;
      body.querySelector('#exportJsonBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(window.SE_APP.exportAllUserState(), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `se151060-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        showToast('⬇️ קובץ הגיבוי הורד!');
      });
      body.querySelector('#importJsonInput').addEventListener('change', (e) => {
        const file = e.target.files[0]; if (!file) return;
        const r = new FileReader();
        r.onload = () => {
          try { window.SE_APP.importUserState(JSON.parse(r.result)); showToast('✅ יובא בהצלחה!'); render(); }
          catch (err) { alert('שגיאה: ' + err.message); }
        };
        r.readAsText(file);
      });
      body.querySelector('#resetProgressBtn').addEventListener('click', () => {
        if (!confirm('לאפס התקדמות, XP ורצפים?')) return;
        window.SE_APP.resetProgress(); showToast('ההתקדמות אופסה'); render();
      });
    }
  }

  // =========================================================================
  // Master Render & Init
  // =========================================================================

  function render() {
    renderSidebar();
    const root = document.getElementById('appRoot');
    if (state.view === 'dashboard') renderDashboard(root);
    else if (state.view === 'concepts') renderConcepts(root);
    else if (state.view === 'flashcards') renderFlashcards(root);
    else if (state.view === 'practice') renderPractice(root);
    else if (state.view === 'exam') renderExamView(root);
    else if (state.view === 'labs') window.SE_LABS.renderLabsView(root);
    else if (state.view === 'manage') renderManageView(root);
  }

  function init() {
    const savedTheme = window.SE_APP.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeBtn = document.getElementById('themeToggleBtn');
    const syncThemeLabel = () => {
      themeBtn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️ בהיר' : '🌙 כהה';
    };
    syncThemeLabel();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      window.SE_APP.setTheme(next);
      syncThemeLabel();
    });

    document.querySelectorAll('#mainNav .nav-btn, #mobileBottomNav .mb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'practice') state.practiceSprintLimit = null;
        switchView(btn.dataset.view);
      });
    });

    document.getElementById('quickSprintBtn').addEventListener('click', launchSprint5);
    const qExam = document.getElementById('quickExamBtn');
    if (qExam) qExam.addEventListener('click', () => switchView('exam'));

    const searchInput = document.getElementById('globalSearchInput');
    let searchTimer = null;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.searchQuery = searchInput.value;
        if (state.searchQuery.trim() && state.view !== 'concepts' && state.view !== 'practice') {
          state.view = 'concepts';
          state.conceptTopic = 'all';
        }
        if (state.view === 'practice') rebuildPracticeDeck();
        render();
      }, 180);
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarOverlay').classList.toggle('open');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
