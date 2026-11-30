/* ==========================================================================
   Main SPA Controller — Software Engineering 151060 Study & Exam Prep App
   ========================================================================== */

(function () {
  const HEB_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  const state = {
    view: 'dashboard',
    searchQuery: '',
    // Concept filters
    conceptTopic: 'all',
    conceptPriority: 'all',
    conceptStatus: 'all',
    expandedConcepts: new Set(),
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
    // Exam simulator state
    examActive: false,
    examFinished: false,
    examQuestions: [],
    examOptionOrders: [],
    examAnswers: {}, // { qIdx: origOptIdx }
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
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    root.innerHTML = '';
    root.appendChild(div);
    setTimeout(() => {
      if (root.contains(div)) div.remove();
    }, 3000);
  }

  function priorityBadge(p) {
    if (p === 'critical') return '<span class="badge badge-critical">🔥 קריטי למבחן</span>';
    if (p === 'high') return '<span class="badge badge-high">⭐ חשיבות גבוהה</span>';
    return '<span class="badge badge-medium">📘 ידע משלים</span>';
  }

  function priorityLabel(p) {
    if (p === 'critical') return 'קריטי למבחן';
    if (p === 'high') return 'חשיבות גבוהה';
    return 'ידע משלים';
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // =========================================================================
  // Sidebar & Navigation
  // =========================================================================

  function renderSidebar() {
    const topics = window.SE_APP.getTopics();
    const concepts = window.SE_APP.getConcepts();
    const questions = window.SE_APP.getQuestions();

    document.getElementById('navConceptCount').textContent = concepts.length;
    document.getElementById('navQuestionCount').textContent = questions.length;

    const masteredTotal = concepts.filter((c) => window.SE_APP.isMastered(c.id)).length;
    const overallPct = concepts.length ? Math.round((masteredTotal / concepts.length) * 100) : 0;
    document.getElementById('sidebarProgressSummary').textContent = `${overallPct}% הושלם (${masteredTotal}/${concepts.length})`;

    document.querySelectorAll('#mainNav .nav-btn').forEach((btn) => {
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
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // View 1: Dashboard & Exam Blueprint
  // =========================================================================

  function renderDashboard(root) {
    const topics = window.SE_APP.getTopics();
    const concepts = window.SE_APP.getConcepts();
    const questions = window.SE_APP.getQuestions();
    const insights = window.SE_APP.getExamInsights();
    const history = window.SE_APP.getExamHistory();

    const masteredCount = concepts.filter((c) => window.SE_APP.isMastered(c.id)).length;
    const flaggedCount = concepts.filter((c) => window.SE_APP.isFlagged(c.id)).length;

    let answeredCount = 0;
    let correctLatest = 0;
    let wrongCount = 0;
    questions.forEach((q) => {
      const st = window.SE_APP.getQuestionStat(q.id);
      if (st) {
        answeredCount++;
        if (st.correct) correctLatest++;
        else wrongCount++;
      }
    });
    const accPct = answeredCount ? Math.round((correctLatest / answeredCount) * 100) : 0;
    const lastExamScore = history.length ? `${history[0].score}/100` : 'טרם בוצע';

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">לוח בקרה — הנדסת תוכנה (151060)</h1>
          <p class="page-subtitle">מבוסס על ניתוח 4 מבחני עבר (תשפ"ב–תשפ"ה), כל 14 ההרצאות והסיכום המלא של הקורס.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-soft" id="dashReviewFlagged">⭐ מושגים לחזרה (${flaggedCount})</button>
          <button class="btn btn-danger" id="dashPracticeWrong">🔁 תרגל טעויות (${wrongCount})</button>
          <button class="btn btn-primary" id="dashStartExam">⏱️ התחל סימולציית מבחן</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">מושגים שלמדתי</div>
          <div class="stat-value" style="color:var(--success)">${masteredCount} / ${concepts.length}</div>
          <div class="stat-meta">${concepts.length ? Math.round((masteredCount / concepts.length) * 100) : 0}% כיסוי מהחומר המלא</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">שאלות שתרגלתי</div>
          <div class="stat-value" style="color:var(--primary)">${answeredCount} / ${questions.length}</div>
          <div class="stat-meta">אחוז הצלחה אחרון: <strong>${accPct}%</strong></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">מסומנים לחזרה לפני מבחן</div>
          <div class="stat-value" style="color:var(--warning)">${flaggedCount}</div>
          <div class="stat-meta">סמן בכוכב כל מושג שדורש ריענון</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">ציון סימולציה אחרון</div>
          <div class="stat-value" style="color:var(--accent)">${lastExamScore}</div>
          <div class="stat-meta">${history.length ? `סה"כ ${history.length} סימולציות בוצעו` : '20 שאלות · 120 דקות · 5 נק׳ לשאלה'}</div>
        </div>
      </div>

      ${insights ? `
      <div class="card" style="margin-bottom:22px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <h2 style="margin:0;font-size:19px">🔎 מה למדנו מ-4 המבחנים הישנים (תשפ"ב–תשפ"ה)?</h2>
          <span class="badge badge-critical">${escapeHtml(insights.examFormat)}</span>
        </div>
        <div class="grid-2">
          <div class="callout callout-exam" style="margin-top:0">
            <h4>📋 סגנון השאלות ורמת הקושי</h4>
            <ul>${insights.stylePatterns.map((p) => `<li>${p}</li>`).join('')}</ul>
          </div>
          <div class="callout callout-trap" style="margin-top:0">
            <h4>⚠️ מלכודות הניסוח החוזרות במבחנים</h4>
            <ul>${insights.commonTraps.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      </div>` : ''}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <h2 style="margin:0;font-size:19px">🗺️ מפת הנושאים ומידת הסבירות למבחן</h2>
        <span style="font-size:13px;color:var(--text-muted)">מומלץ להתחיל בנושאים המסומנים 🔥 קריטי למבחן</span>
      </div>

      <div class="grid-3">
        ${topics
          .map((t) => {
            const cList = t.concepts || [];
            const cDone = cList.filter((c) => window.SE_APP.isMastered(c.id)).length;
            const pct = cList.length ? Math.round((cDone / cList.length) * 100) : 0;
            const qList = questions.filter((q) => q.topicId === t.id);
            const qDone = qList.filter((q) => {
              const st = window.SE_APP.getQuestionStat(q.id);
              return st && st.correct;
            }).length;

            return `
              <div class="card" style="display:flex;flex-direction:column;gap:10px">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                  <div style="font-size:16.5px;font-weight:800">${t.icon || '📘'} ${escapeHtml(t.title)}</div>
                  ${priorityBadge(t.examPriority)}
                </div>
                <div style="font-size:13px;color:var(--text-secondary)">${escapeHtml(t.subtitle || '')}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-neutral">${escapeHtml(t.lectureRef || '')}</span>
                  ${t.examFrequency ? `<span class="badge badge-accent">📈 ${escapeHtml(t.examFrequency)}</span>` : ''}
                </div>
                <div style="font-size:12.5px;color:var(--text-muted)">
                  מושגים: <strong>${cDone}/${cList.length}</strong> (${pct}%) · שאלות שנפתרו נכון: <strong>${qDone}/${qList.length}</strong>
                </div>
                <div class="mini-progress" style="height:6px"><div class="mini-progress-fill" style="width:${pct}%"></div></div>
                <div style="display:flex;gap:8px;margin-top:auto;padding-top:6px">
                  <button class="btn btn-sm btn-soft" style="flex:1" data-open-topic="${t.id}">📖 למד מושגים</button>
                  <button class="btn btn-sm btn-primary" style="flex:1" data-practice-topic="${t.id}">🎯 תרגל (${qList.length})</button>
                </div>
              </div>`;
          })
          .join('')}
      </div>
    `;

    root.querySelector('#dashReviewFlagged').addEventListener('click', () => {
      state.view = 'concepts';
      state.conceptTopic = 'all';
      state.conceptStatus = 'flagged';
      render();
    });
    root.querySelector('#dashPracticeWrong').addEventListener('click', () => {
      state.view = 'practice';
      state.practiceTopic = 'all';
      state.practiceType = 'wrong';
      rebuildPracticeDeck();
      render();
    });
    root.querySelector('#dashStartExam').addEventListener('click', () => switchView('exam'));

    root.querySelectorAll('[data-open-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = 'concepts';
        state.conceptTopic = btn.dataset.openTopic;
        state.conceptStatus = 'all';
        render();
      });
    });
    root.querySelectorAll('[data-practice-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.view = 'practice';
        state.practiceTopic = btn.dataset.practiceTopic;
        state.practicePriority = 'all';
        state.practiceType = 'all';
        rebuildPracticeDeck();
        render();
      });
    });
  }

  // =========================================================================
  // View 2: Concepts Library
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
        const hay = [
          c.title,
          c.titleEn,
          c.summary,
          c.explanation,
          ...(c.examples || []),
          ...(c.traps || []),
          c.topicTitle,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderConcepts(root) {
    const topics = window.SE_APP.getTopics();
    const activeTopicObj = topics.find((t) => t.id === state.conceptTopic);
    const filtered = getFilteredConcepts();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${activeTopicObj ? `${activeTopicObj.icon || '📘'} ${escapeHtml(activeTopicObj.title)}` : '📚 מאגר כל המושגים והנושאים בקורס'}</h1>
          <p class="page-subtitle">${activeTopicObj ? escapeHtml(activeTopicObj.subtitle || '') : `מציג ${filtered.length} מושגים מפורטים עם דוגמאות, מלכודות מבחן וכרטיסי וידאו.`}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" id="expandAllBtn">פתח הכל</button>
          <button class="btn btn-sm" id="collapseAllBtn">כווץ הכל</button>
          ${activeTopicObj ? `<button class="btn btn-sm btn-primary" id="practiceCurrentTopicBtn">🎯 תרגל שאלות בנושא זה</button>` : ''}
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
          ]
            .map(([k, lbl]) => `<button class="chip ${state.conceptStatus === k ? 'active' : ''}" data-cstatus="${k}">${lbl}</button>`)
            .join('')}
        </div>
      </div>

      ${filtered.length === 0 ? `<div class="card">לא נמצאו מושגים התואמים לסינון או לחיפוש הנוכחי. נסה לנקות את הסינון.</div>` : `
      <div class="concept-list">
        ${filtered.map((c) => renderConceptCardHtml(c)).join('')}
      </div>`}
    `;

    root.querySelector('#filterConceptTopic').addEventListener('change', (e) => {
      state.conceptTopic = e.target.value;
      render();
    });
    root.querySelector('#filterConceptPriority').addEventListener('change', (e) => {
      state.conceptPriority = e.target.value;
      render();
    });
    root.querySelectorAll('[data-cstatus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conceptStatus = btn.dataset.cstatus;
        render();
      });
    });
    root.querySelector('#expandAllBtn').addEventListener('click', () => {
      filtered.forEach((c) => state.expandedConcepts.add(c.id));
      render();
    });
    root.querySelector('#collapseAllBtn').addEventListener('click', () => {
      state.expandedConcepts.clear();
      render();
    });
    if (activeTopicObj) {
      root.querySelector('#practiceCurrentTopicBtn').addEventListener('click', () => {
        state.view = 'practice';
        state.practiceTopic = activeTopicObj.id;
        state.practiceType = 'all';
        state.practicePriority = 'all';
        rebuildPracticeDeck();
        render();
      });
    }

    // Bind card interactions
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
        const now = window.SE_APP.toggleMastered(btn.dataset.masterId);
        showToast(now ? '✓ המושג סומן כ"למדתי"' : 'הסימון הוסר');
        render();
      });
    });

    root.querySelectorAll('[data-flag-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const now = window.SE_APP.toggleFlagged(btn.dataset.flagId);
        showToast(now ? '⭐ המושג סומן לחזרה לפני המבחן' : 'הוסר מרשימת החזרה');
        render();
      });
    });

    root.querySelectorAll('[data-edit-video]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cId = btn.dataset.editVideo;
        const c = window.SE_APP.getConcepts().find((x) => x.id === cId);
        if (c) openVideoModal(c);
      });
    });

    root.querySelectorAll('[data-save-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cId = btn.dataset.saveNote;
        const ta = root.querySelector(`textarea[data-note-input="${cId}"]`);
        window.SE_APP.setNote(cId, ta ? ta.value : '');
        showToast('📝 ההערה האישית נשמרה');
      });
    });
  }

  function renderConceptCardHtml(c) {
    const mastered = window.SE_APP.isMastered(c.id);
    const flagged = window.SE_APP.isFlagged(c.id);
    const isOpen = state.expandedConcepts.has(c.id);
    const video = window.SE_APP.getConceptVideo(c);
    const embedUrl = video && video.url ? window.SE_APP.parseVideoEmbedUrl(video.url) : null;
    const note = window.SE_APP.getNote(c.id);

    const examTagsHtml = (c.examTags || [])
      .map((t) => `<span class="badge badge-accent">📝 הופיע ב-${escapeHtml(t)}</span>`)
      .join('');

    let videoHtml = '';
    if (video || isOpen) {
      const searchQ = encodeURIComponent((video && video.searchQuery) || `${c.titleEn || c.title} software engineering explained`);
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${searchQ}`;
      videoHtml = `
        <div class="video-card">
          <div class="video-card-header">
            <div>
              <strong>🎬 הסבר וידאו: ${escapeHtml((video && video.title) || `סרטון מומלץ ל-${c.title}`)}</strong>
              ${video && video.reason ? `<div style="font-size:12.5px;color:var(--text-muted)">${escapeHtml(video.reason)}</div>` : ''}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <a class="btn btn-sm" href="${ytSearchUrl}" target="_blank" rel="noopener">🔍 חפש ב-YouTube</a>
              ${video && video.url && !embedUrl ? `<a class="btn btn-sm btn-soft" href="${escapeHtml(video.url)}" target="_blank" rel="noopener">▶️ פתח סרטון</a>` : ''}
              <button class="btn btn-sm btn-soft" data-edit-video="${c.id}">${video && video.url ? '✏️ עדכן קישור וידאו' : '+ הדבק קישור וידאו'}</button>
            </div>
          </div>
          ${embedUrl ? `<div class="video-embed-wrap"><iframe src="${embedUrl}" allowfullscreen loading="lazy"></iframe></div>` : ''}
        </div>`;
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
            <p class="concept-summary">${escapeHtml(c.summary)}</p>
          </div>
          <div class="concept-actions">
            <button class="btn btn-sm ${mastered ? 'btn-success' : ''}" data-master-id="${c.id}">${mastered ? '✓ למדתי' : 'סמן שלמדתי'}</button>
            <button class="btn btn-sm ${flagged ? 'btn-soft' : ''}" data-flag-id="${c.id}" title="סמן לחזרה לפני המבחן">${flagged ? '⭐ לחזרה' : '☆ חזרה'}</button>
            <span style="font-size:13px;color:var(--text-muted);padding:0 4px">${isOpen ? '▲' : '▼'}</span>
          </div>
        </div>

        ${isOpen ? `
        <div class="concept-body">
          <div class="concept-section">
            <h4>📖 הסבר מלא ואיך זה עובד בפועל</h4>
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
            <h4>⚠️ איפה קל להתבלבל במבחן? (מלכודות נפוצות)</h4>
            <ul>${c.traps.map((tr) => `<li>${tr}</li>`).join('')}</ul>
          </div>` : ''}

          ${videoHtml}

          <details style="margin-top:14px">
            <summary style="cursor:pointer;font-size:13px;font-weight:700;color:var(--text-muted)">📝 הערות אישיות שלי למושג זה ${note ? '(יש הערה שמורה)' : ''}</summary>
            <div style="margin-top:8px">
              <textarea data-note-input="${c.id}" rows="2" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--border);background:var(--bg-subtle)" placeholder="רשום כאן תזכורת או דגש מהמרצה...">${escapeHtml(note)}</textarea>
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
            <label>קישור לסרטון (YouTube / Vimeo / קישור ישיר — יוטמע אוטומטית בתוך הכרטיס!)</label>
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
    modalRoot.querySelector('#videoModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'videoModalBackdrop') close();
    });
    modalRoot.querySelector('#removeVideoBtn').addEventListener('click', () => {
      window.SE_APP.setConceptVideo(concept.id, '', '');
      close();
      showToast('קישור הווידאו הוסר');
      render();
    });
    modalRoot.querySelector('#saveVideoBtn').addEventListener('click', () => {
      const url = modalRoot.querySelector('#videoUrlInput').value;
      const title = modalRoot.querySelector('#videoTitleInput').value;
      window.SE_APP.setConceptVideo(concept.id, url, title);
      close();
      showToast('🎬 קישור הווידאו נשמר בהצלחה!');
      render();
    });
  }

  // =========================================================================
  // View 3: Smart Practice Mode (with full per-option numbered breakdown)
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
    state.practiceDeck = shuffleArray(getFilteredQuestions());
    state.practiceIdx = 0;
    state.practiceSelected = null;
    preparePracticeOptions();
  }

  function preparePracticeOptions() {
    const cur = state.practiceDeck[state.practiceIdx];
    if (!cur) {
      state.practiceOptionOrder = [];
      return;
    }
    const indices = cur.options.map((_, i) => i);
    // Keep True/False in fixed order (נכון / לא נכון); shuffle MCQs!
    state.practiceOptionOrder = cur.type === 'tf' ? indices : shuffleArray(indices);
  }

  function renderPractice(root) {
    const topics = window.SE_APP.getTopics();
    if (!state.practiceDeck.length && getFilteredQuestions().length > 0) {
      rebuildPracticeDeck();
    }

    const cur = state.practiceDeck[state.practiceIdx];
    const topicMap = new Map(topics.map((t) => [t.id, t]));

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🎯 תרגול שאלות בסגנון המבחנים הישנים</h1>
          <p class="page-subtitle">הסדר של האפשרויות מעורבב אוטומטית · אחרי כל מענה מתקבל פירוק ממוספר למה התשובה נכונה ולמה כל אפשרות אחרת שגויה.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="badge badge-success">סשן נוכחי: ${state.practiceSessionCorrect}/${state.practiceSessionTotal} נכונות</span>
          <button class="btn btn-sm" id="reshufflePracticeBtn">🔀 ערבב מחדש</button>
        </div>
      </div>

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
          ]
            .map(([k, lbl]) => `<button class="chip ${state.practiceType === k ? 'active' : ''}" data-ptype="${k}">${lbl}</button>`)
            .join('')}
        </div>
      </div>

      ${!cur ? `
        <div class="card">
          <h3 style="margin-top:0">אין שאלות זמינות בסינון זה</h3>
          <p style="color:var(--text-secondary)">נסה לשנות את הנושא או לבחור "הכל" בסוג השאלות.</p>
          <button class="btn btn-primary" id="resetPracticeFilters">הצג את כל השאלות</button>
        </div>` : renderQuestionCardHtml(cur, topicMap)}
    `;

    root.querySelector('#pTopicSel').addEventListener('change', (e) => {
      state.practiceTopic = e.target.value;
      rebuildPracticeDeck();
      render();
    });
    root.querySelector('#pPrioSel').addEventListener('change', (e) => {
      state.practicePriority = e.target.value;
      rebuildPracticeDeck();
      render();
    });
    root.querySelectorAll('[data-ptype]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.practiceType = btn.dataset.ptype;
        rebuildPracticeDeck();
        render();
      });
    });
    root.querySelector('#reshufflePracticeBtn').addEventListener('click', () => {
      rebuildPracticeDeck();
      showToast('🔀 מאגר השאלות עורבב מחדש');
      render();
    });
    const resetBtn = root.querySelector('#resetPracticeFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.practiceTopic = 'all';
        state.practicePriority = 'all';
        state.practiceType = 'all';
        state.searchQuery = '';
        document.getElementById('globalSearchInput').value = '';
        rebuildPracticeDeck();
        render();
      });
    }

    if (cur) {
      root.querySelectorAll('[data-pick-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.practiceSelected !== null) return;
          const origIdx = Number(btn.dataset.pickOpt);
          state.practiceSelected = origIdx;
          const isCorrect = Boolean(cur.options[origIdx].isCorrect);
          window.SE_APP.recordQuestionAnswer(cur.id, isCorrect);
          state.practiceSessionTotal++;
          if (isCorrect) state.practiceSessionCorrect++;
          render();
        });
      });

      const prevBtn = root.querySelector('#pPrevBtn');
      const nextBtn = root.querySelector('#pNextBtn');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (state.practiceIdx > 0) {
            state.practiceIdx--;
            state.practiceSelected = null;
            preparePracticeOptions();
            render();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          state.practiceIdx = (state.practiceIdx + 1) % state.practiceDeck.length;
          state.practiceSelected = null;
          preparePracticeOptions();
          render();
        });
      }
      const jumpConceptBtn = root.querySelector('#jumpToConceptRef');
      if (jumpConceptBtn) {
        jumpConceptBtn.addEventListener('click', () => {
          const cid = jumpConceptBtn.dataset.cid;
          const cObj = window.SE_APP.getConcepts().find((x) => x.id === cid);
          state.view = 'concepts';
          state.conceptTopic = cObj ? cObj.topicId : cur.topicId;
          state.conceptStatus = 'all';
          if (cid) state.expandedConcepts.add(cid);
          render();
          setTimeout(() => {
            const el = document.getElementById(`concept-${cid}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        });
      }
    }
  }

  function renderQuestionCardHtml(q, topicMap) {
    const topic = topicMap.get(q.topicId);
    const answered = state.practiceSelected !== null;
    const pickedOpt = answered ? q.options[state.practiceSelected] : null;
    const isRight = answered && pickedOpt && pickedOpt.isCorrect;

    const optionsHtml = state.practiceOptionOrder
      .map((origIdx, dispIdx) => {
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
      })
      .join('');

    const breakdownHtml = answered
      ? `
        <div class="explanation-box">
          <div class="explanation-verdict ${isRight ? 'ok' : 'err'}">
            ${isRight ? '✅ תשובה נכונה ומדויקת!' : '❌ לא מדויק — בוא נפרק בדיוק למה:'}
          </div>
          ${q.keyTakeaway ? `<p style="margin:0 0 10px"><strong>💡 עיקרון המפתח:</strong> ${q.keyTakeaway}</p>` : ''}
          <strong>פירוק ממוספר של כל האפשרויות:</strong>
          <ol class="breakdown-list">
            ${state.practiceOptionOrder
              .map((origIdx, dispIdx) => {
                const opt = q.options[origIdx];
                return `
                  <li class="breakdown-item ${opt.isCorrect ? 'is-correct' : 'is-wrong'}">
                    <strong>${dispIdx + 1}. אפשרות ${HEB_LETTERS[dispIdx]} (${opt.isCorrect ? '✔ נכון' : '✘ שגוי'}):</strong>
                    <span>${escapeHtml(opt.text)}</span>
                    <div style="margin-top:4px;color:var(--text-secondary)">↳ ${opt.why}</div>
                  </li>`;
              })
              .join('')}
          </ol>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            ${q.conceptRef ? `<button class="btn btn-sm btn-soft" id="jumpToConceptRef" data-cid="${q.conceptRef}">📖 חזור להסבר המושג הרלוונטי</button>` : ''}
            <button class="btn btn-primary" id="pNextBtn">לשאלה הבאה ←</button>
          </div>
        </div>`
      : '';

    return `
      <div class="quiz-card">
        <div class="quiz-meta-row">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="badge badge-neutral">שאלה ${state.practiceIdx + 1} מתוך ${state.practiceDeck.length}</span>
            ${topic ? `<span class="badge badge-neutral">${topic.icon || ''} ${escapeHtml(topic.title)}</span>` : ''}
            ${priorityBadge(q.priority)}
            <span class="badge badge-accent">${q.type === 'tf' ? 'נכון / לא נכון' : 'שאלה אמריקאית'}</span>
            ${q.source ? `<span class="badge badge-neutral">📄 ${escapeHtml(q.source)}</span>` : ''}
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
  // View 4: Timed Exam Simulator (Authentic JCT 151060)
  // =========================================================================

  function startExamSimulation(count, minutes, filterMode) {
    let pool = window.SE_APP.getQuestions().filter((q) => (filterMode === 'mcqOnly' ? q.type === 'mcq' : true));
    // Weight critical questions higher
    const critical = shuffleArray(pool.filter((q) => q.priority === 'critical'));
    const rest = shuffleArray(pool.filter((q) => q.priority !== 'critical'));
    const chosen = shuffleArray([...critical.slice(0, Math.ceil(count * 0.7)), ...rest]).slice(0, count);

    state.examActive = true;
    state.examFinished = false;
    state.examQuestions = chosen;
    state.examOptionOrders = chosen.map((q) =>
      q.type === 'tf' ? q.options.map((_, i) => i) : shuffleArray(q.options.map((_, i) => i))
    );
    state.examAnswers = {};
    state.examFlags = {};
    state.examCurrentIdx = 0;
    state.examRemainingSec = minutes * 60;
    state.examReviewFilter = 'all';

    if (state.examTimerId) clearInterval(state.examTimerId);
    state.examTimerId = setInterval(() => {
      if (!state.examActive || state.examFinished) {
        clearInterval(state.examTimerId);
        return;
      }
      state.examRemainingSec--;
      const timerEl = document.getElementById('examTimerDisplay');
      if (timerEl) timerEl.textContent = `⏱️ ${formatTime(Math.max(0, state.examRemainingSec))}`;
      if (state.examRemainingSec <= 0) {
        finishExamSimulation();
      }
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
    window.SE_APP.addExamResult({
      date: new Date().toLocaleString('he-IL'),
      score,
      correct,
      total,
      byTopic,
    });
    render();
  }

  function renderExamView(root) {
    if (!state.examActive) {
      const history = window.SE_APP.getExamHistory();
      root.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">⏱️ סימולציית מבחן אמיתי — הנדסת תוכנה 151060</h1>
            <p class="page-subtitle">מדמה במדויק את מתכונת המבחן של המרכז האקדמי לב: 20 שאלות × 5 נקודות, 120 דקות, ללא הצגת תשובות עד להגשה.</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="margin-top:0">📝 בחר מתכונת סימולציה</h3>
            <p style="color:var(--text-secondary)">השאלות נבחרות אוטומטית בדגש על הנושאים החוזרים בתשפ"ב–תשפ"ה (UML, DFD, COCOMO/FP, Slack, ארכיטקטורה, מודלים, DevOps, בדיקות ו-Selenium).</p>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px">
              <button class="btn btn-primary" id="startFullExam">🚀 מבחן מלא (20 שאלות אמריקאיות · 120 דקות)</button>
              <button class="btn btn-soft" id="startMixedExam">🎯 מבחן משולב (20 שאלות: אמריקאיות + מלכודות נכון/לא נכון · 90 דקות)</button>
              <button class="btn" id="startMiniExam">⚡ מיני-מבחן מהיר (10 שאלות · 35 דקות)</button>
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">📊 היסטוריית סימולציות קודמות</h3>
            ${history.length === 0 ? `<p style="color:var(--text-muted)">עדיין לא ביצעת סימולציית מבחן. התחל אחת כדי למדוד מוכנות!</p>` : `
              <table class="data-table">
                <thead><tr><th>תאריך</th><th>ציון</th><th>נכונות</th></tr></thead>
                <tbody>
                  ${history.slice(0, 8).map((h) => `
                    <tr>
                      <td>${escapeHtml(h.date)}</td>
                      <td><strong style="color:${h.score >= 60 ? 'var(--success)' : 'var(--danger)'}">${h.score}</strong></td>
                      <td>${h.correct} / ${h.total}</td>
                    </tr>`).join('')}
                </tbody>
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
            <h1 class="page-title">📋 דוח תוצאות סימולציית המבחן</h1>
            <p class="page-subtitle">ציון סופי: <strong style="font-size:20px;color:${score >= 60 ? 'var(--success)' : 'var(--danger)'}">${score} / 100</strong> (${correct} מתוך ${total} נכונות)</p>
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
                <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px">
                  <div style="font-weight:700;font-size:13.5px">${t ? `${t.icon} ${escapeHtml(t.title)}` : tid}</div>
                  <div style="font-size:12.5px;color:var(--text-muted);margin:4px 0">${st.ok}/${st.total} נכונות (${p}%)</div>
                  <div class="mini-progress"><div class="mini-progress-fill" style="width:${p}%;background:${p >= 60 ? 'var(--success)' : 'var(--danger)'}"></div></div>
                </div>`;
            }).join('')}
          </div>
        </div>

        <div class="filter-bar">
          <strong>סקירת כל השאלות והסברים מפורטים:</strong>
          <div class="filter-group" style="margin-right:auto">
            <button class="chip ${state.examReviewFilter === 'all' ? 'active' : ''}" data-rev="all">כל השאלות (${total})</button>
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
                    return `
                      <li class="breakdown-item ${opt.isCorrect ? 'is-correct' : wasPicked ? 'is-wrong' : ''}">
                        <strong>${dispIdx + 1}. ${HEB_LETTERS[dispIdx]} (${opt.isCorrect ? '✔ התשובה הנכונה' : wasPicked ? '✘ הבחירה שלך' : '✘ שגוי'}):</strong>
                        ${escapeHtml(opt.text)}
                        <div style="margin-top:4px;color:var(--text-secondary)">↳ ${opt.why}</div>
                      </li>`;
                  }).join('')}
                </ol>
              </div>`;
          }).join('')}
        </div>`;

      root.querySelector('#exitExamBtn').addEventListener('click', () => {
        state.examActive = false;
        state.examFinished = false;
        render();
      });
      root.querySelectorAll('[data-rev]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.examReviewFilter = btn.dataset.rev;
          render();
        });
      });
      return;
    }

    // Active exam taking UI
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
        <div style="display:flex;gap:10px;align-items:center">
          <div class="exam-timer" id="examTimerDisplay">⏱️ ${formatTime(state.examRemainingSec)}</div>
          <button class="btn btn-success" id="submitExamBtn">הגש מבחן ובדוק ציון</button>
          <button class="btn btn-danger btn-sm" id="cancelExamBtn">בטל</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div style="font-size:13px;font-weight:700;color:var(--text-muted)">ניווט מהיר בין השאלות (★ = מסומן לבדיקה חוזרת):</div>
        <div class="exam-nav-grid">
          ${state.examQuestions.map((_, i) => `
            <button class="exam-q-pill ${i === idx ? 'current' : ''} ${state.examAnswers[i] !== undefined ? 'answered' : ''} ${state.examFlags[i] ? 'flagged' : ''}" data-eq="${i}">${i + 1}</button>
          `).join('')}
        </div>
      </div>

      <div class="quiz-card">
        <div class="quiz-meta-row">
          <strong>שאלה ${idx + 1} מתוך ${state.examQuestions.length} (5 נקודות)</strong>
          <button class="btn btn-sm ${state.examFlags[idx] ? 'btn-soft' : ''}" id="toggleExamFlag">
            ${state.examFlags[idx] ? '★ מסומנת לבדיקה חוזרת' : '☆ סמן לבדיקה חוזרת'}
          </button>
        </div>

        <div class="quiz-question-text">${escapeHtml(q.question)}</div>
        ${q.svg ? `<div class="diagram-box">${q.svg}</div>` : ''}
        ${q.code ? `<pre class="code-block"><code>${escapeHtml(q.code)}</code></pre>` : ''}

        <div class="options-list">
          ${order.map((origIdx, dispIdx) => `
            <button class="option-btn ${picked === origIdx ? 'selected' : ''}" data-exam-pick="${origIdx}">
              <span class="option-letter">${HEB_LETTERS[dispIdx]}</span>
              <span style="flex:1">${escapeHtml(q.options[origIdx].text)}</span>
            </button>`).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:16px">
          <button class="btn" id="examPrevBtn" ${idx === 0 ? 'disabled' : ''}>→ שאלה קודמת</button>
          <button class="btn btn-primary" id="examNextBtn">${idx === state.examQuestions.length - 1 ? 'סיים והגש מבחן ✓' : 'שאלה הבאה ←'}</button>
        </div>
      </div>`;

    root.querySelectorAll('[data-eq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.examCurrentIdx = Number(btn.dataset.eq);
        render();
      });
    });
    root.querySelectorAll('[data-exam-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.examAnswers[idx] = Number(btn.dataset.examPick);
        render();
      });
    });
    root.querySelector('#toggleExamFlag').addEventListener('click', () => {
      state.examFlags[idx] = !state.examFlags[idx];
      render();
    });
    root.querySelector('#examPrevBtn').addEventListener('click', () => {
      if (state.examCurrentIdx > 0) {
        state.examCurrentIdx--;
        render();
      }
    });
    root.querySelector('#examNextBtn').addEventListener('click', () => {
      if (state.examCurrentIdx < state.examQuestions.length - 1) {
        state.examCurrentIdx++;
        render();
      } else {
        finishExamSimulation();
      }
    });
    root.querySelector('#submitExamBtn').addEventListener('click', () => {
      const unanswered = state.examQuestions.length - Object.keys(state.examAnswers).length;
      if (unanswered > 0 && !confirm(`נותרו ${unanswered} שאלות ללא תשובה. להגיש בכל זאת?`)) return;
      finishExamSimulation();
    });
    root.querySelector('#cancelExamBtn').addEventListener('click', () => {
      if (!confirm('לבטל את הסימולציה הנוכחית?')) return;
      if (state.examTimerId) clearInterval(state.examTimerId);
      state.examActive = false;
      state.examFinished = false;
      render();
    });
  }

  // =========================================================================
  // View 6: Content Manager (Add Concept / Question / Topic / Import & Export)
  // =========================================================================

  function renderManageView(root) {
    const topics = window.SE_APP.getTopics();
    const custom = window.SE_APP.getCustomData();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">➕ הוספת חומרים חדשים, ניהול וגיבוי</h1>
          <p class="page-subtitle">הוסף מושגים, שאלות תרגול, נושאים חדשים או סרטונים — מבלי לפגוע בחומר הקיים. ניתן לייצא כקובץ JSON או כמודול JS.</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.manageTab === 'concept' ? 'active' : ''}" data-mtab="concept">📖 הוסף מושג חדש</button>
        <button class="tab-btn ${state.manageTab === 'question' ? 'active' : ''}" data-mtab="question">🎯 הוסף שאלת תרגול</button>
        <button class="tab-btn ${state.manageTab === 'topic' ? 'active' : ''}" data-mtab="topic">🗂️ הוסף נושא/הרצאה</button>
        <button class="tab-btn ${state.manageTab === 'backup' ? 'active' : ''}" data-mtab="backup">💾 ייבוא / ייצוא וסקריפט CLI</button>
      </div>

      <div id="manageBody"></div>
    `;

    root.querySelectorAll('[data-mtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.manageTab = btn.dataset.mtab;
        render();
      });
    });

    const body = root.querySelector('#manageBody');

    if (state.manageTab === 'concept') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">הוספת מושג חדש למאגר</h3>
          <form id="addConceptForm">
            <div class="form-grid">
              <div class="form-field">
                <label>נושא שיוך</label>
                <select id="ncTopic" required>${topics.map((t) => `<option value="${t.id}">${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}</select>
              </div>
              <div class="form-field">
                <label>רמת חשיבות למבחן</label>
                <select id="ncPriority">
                  <option value="critical">🔥 קריטי למבחן</option>
                  <option value="high" selected>⭐ חשיבות גבוהה</option>
                  <option value="medium">📘 ידע משלים</option>
                </select>
              </div>
              <div class="form-field">
                <label>שם המושג (בעברית)</label>
                <input type="text" id="ncTitle" required placeholder="למשל: בדיקות קופסה אפורה" />
              </div>
              <div class="form-field">
                <label>מונח באנגלית (אופציונלי)</label>
                <input type="text" id="ncTitleEn" class="ltr" placeholder="Grey-Box Testing" />
              </div>
            </div>
            <div class="form-field">
              <label>תקציר בשורה אחת</label>
              <input type="text" id="ncSummary" required placeholder="מהות המושג בקצרה..." />
            </div>
            <div class="form-field">
              <label>הסבר מפורט וברור</label>
              <textarea id="ncExplanation" rows="4" required placeholder="הסבר איך זה עובד בפועל, כללים חשובים..."></textarea>
            </div>
            <div class="grid-2">
              <div class="form-field">
                <label>דוגמאות (כל שורה = דוגמה נפרדת)</label>
                <textarea id="ncExamples" rows="3" placeholder="דוגמה 1...&#10;דוגמה 2..."></textarea>
              </div>
              <div class="form-field">
                <label>מלכודות נפוצות במבחן (כל שורה = מלכודת)</label>
                <textarea id="ncTraps" rows="3" placeholder="איפה קל להתבלבל..."></textarea>
              </div>
            </div>
            <div class="form-field">
              <label>קישור לסרטון וידאו מסביר (YouTube / Vimeo — אופציונלי)</label>
              <input type="url" id="ncVideo" class="ltr" placeholder="https://www.youtube.com/watch?v=..." />
            </div>
            <button type="submit" class="btn btn-primary">➕ הוסף מושג למאגר</button>
          </form>
        </div>`;

      body.querySelector('#addConceptForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const vidUrl = body.querySelector('#ncVideo').value.trim();
        const explLines = body.querySelector('#ncExplanation').value.trim().split('\n').map((l) => `<p>${escapeHtml(l)}</p>`).join('');
        const concept = {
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
        };
        window.SE_APP.addCustomConcept(concept);
        showToast('✅ המושג החדש נוסף בהצלחה!');
        e.target.reset();
        renderSidebar();
      });
    } else if (state.manageTab === 'question') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">הוספת שאלת תרגול חדשה (עם פירוק מלא לכל אפשרות)</h3>
          <form id="addQuestionForm">
            <div class="form-grid">
              <div class="form-field">
                <label>נושא</label>
                <select id="nqTopic">${topics.map((t) => `<option value="${t.id}">${t.icon || ''} ${escapeHtml(t.title)}</option>`).join('')}</select>
              </div>
              <div class="form-field">
                <label>סוג שאלה</label>
                <select id="nqType">
                  <option value="mcq">אמריקאית (4 אפשרויות)</option>
                  <option value="tf">נכון / לא נכון (2 אפשרויות)</option>
                </select>
              </div>
              <div class="form-field">
                <label>חשיבות</label>
                <select id="nqPriority">
                  <option value="critical">🔥 קריטי למבחן</option>
                  <option value="high" selected>⭐ חשיבות גבוהה</option>
                  <option value="medium">📘 ידע משלים</option>
                </select>
              </div>
              <div class="form-field">
                <label>מקור (למשל: מבחן תשפ"ה מועד ב׳ / תרגול)</label>
                <input type="text" id="nqSource" placeholder="תוספת אישית" />
              </div>
            </div>

            <div class="form-field">
              <label>נוסח השאלה</label>
              <textarea id="nqText" rows="3" required placeholder="כתוב כאן את השאלה..."></textarea>
            </div>
            <div class="form-field">
              <label>עיקרון מפתח (יוצג בראש ההסבר)</label>
              <input type="text" id="nqTakeaway" placeholder="מהו הכלל המרכזי שהשאלה בודקת?" />
            </div>

            <div class="callout callout-tip" style="margin-top:0;margin-bottom:12px">
              <h4>✔ האפשרות הנכונה (תעורבב אוטומטית בזמן תרגול)</h4>
              <div class="form-field"><label>נוסח התשובה הנכונה</label><input type="text" id="nqOpt0" required /></div>
              <div class="form-field" style="margin-bottom:0"><label>למה היא נכונה?</label><input type="text" id="nqWhy0" required /></div>
            </div>

            <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
              <h4>✘ מסיח 1 (חובה)</h4>
              <div class="form-field"><label>נוסח המסיח</label><input type="text" id="nqOpt1" required /></div>
              <div class="form-field" style="margin-bottom:0"><label>למה המסיח שגוי?</label><input type="text" id="nqWhy1" required /></div>
            </div>

            <div id="extraDistractors">
              <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
                <h4>✘ מסיח 2 (לאמריקאית)</h4>
                <div class="form-field"><label>נוסח המסיח</label><input type="text" id="nqOpt2" /></div>
                <div class="form-field" style="margin-bottom:0"><label>למה המסיח שגוי?</label><input type="text" id="nqWhy2" /></div>
              </div>
              <div class="callout callout-trap" style="margin-top:0;margin-bottom:12px">
                <h4>✘ מסיח 3 (לאמריקאית)</h4>
                <div class="form-field"><label>נוסח המסיח</label><input type="text" id="nqOpt3" /></div>
                <div class="form-field" style="margin-bottom:0"><label>למה המסיח שגוי?</label><input type="text" id="nqWhy3" /></div>
              </div>
            </div>

            <button type="submit" class="btn btn-primary">➕ הוסף שאלה למאגר</button>
          </form>
        </div>`;

      body.querySelector('#nqType').addEventListener('change', (e) => {
        body.querySelector('#extraDistractors').style.display = e.target.value === 'tf' ? 'none' : 'block';
      });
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
        showToast('✅ השאלה נוספה למאגר התרגול!');
        e.target.reset();
        renderSidebar();
      });
    } else if (state.manageTab === 'topic') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">יצירת נושא / הרצאה חדשה</h3>
          <form id="addTopicForm">
            <div class="form-grid">
              <div class="form-field"><label>שם הנושא</label><input type="text" id="ntTitle" required placeholder="למשל: הרצאה 14 — תבניות עיצוב (Design Patterns)" /></div>
              <div class="form-field"><label>אייקון (אימוג'י)</label><input type="text" id="ntIcon" value="📘" /></div>
              <div class="form-field"><label>מראה מקום</label><input type="text" id="ntRef" placeholder="הרצאה 14" /></div>
              <div class="form-field"><label>חשיבות למבחן</label>
                <select id="ntPrio"><option value="critical">🔥 קריטי</option><option value="high" selected>⭐ גבוהה</option><option value="medium">📘 משלים</option></select>
              </div>
            </div>
            <div class="form-field"><label>תיאור קצר</label><input type="text" id="ntSub" placeholder="פירוט קצר של מה שהנושא כולל..." /></div>
            <button type="submit" class="btn btn-primary">➕ צור נושא חדש</button>
          </form>
        </div>`;

      body.querySelector('#addTopicForm').addEventListener('submit', (e) => {
        e.preventDefault();
        window.SE_APP.addCustomTopic({
          id: `custom-t-${Date.now()}`,
          order: 50,
          icon: body.querySelector('#ntIcon').value.trim() || '📘',
          title: body.querySelector('#ntTitle').value.trim(),
          subtitle: body.querySelector('#ntSub').value.trim(),
          lectureRef: body.querySelector('#ntRef').value.trim() || 'תוספת',
          examPriority: body.querySelector('#ntPrio').value,
          examFrequency: 'נוסף אישית',
          concepts: [],
        });
        showToast('✅ הנושא החדש נוסף!');
        e.target.reset();
        render();
      });
    } else {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h3 style="margin-top:0">💾 גיבוי, ייצוא וייבוא (JSON)</h3>
            <p style="color:var(--text-secondary)">שמור קובץ גיבוי של כל ההתקדמות שלך, המושגים והשאלות שהוספת, ההערות האישיות וקישורי הווידאו — או ייבא חומרים חדשים.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0">
              <button class="btn btn-primary" id="exportJsonBtn">⬇️ ייצא גיבוי מלא (JSON)</button>
              <label class="btn btn-soft" style="cursor:pointer">
                ⬆️ ייבא קובץ JSON
                <input type="file" id="importJsonInput" accept=".json" style="display:none" />
              </label>
              <button class="btn btn-danger" id="resetProgressBtn">🗑️ אפס התקדמות למידה</button>
            </div>
            <div style="font-size:13px;color:var(--text-muted)">
              תוספות מותאמות אישית שמורות בדפדפן: <strong>${custom.topics.length}</strong> נושאים · <strong>${custom.concepts.length}</strong> מושגים · <strong>${custom.questions.length}</strong> שאלות.
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">🧩 הוספת מצגות/שאלות כקבצים מודולריים (CLI)</h3>
            <p style="color:var(--text-secondary)">כל נושא וכל מאגר שאלות יושבים בקובץ נפרד תחת <code>study-app/data/</code>. ניתן להריץ פקודה אחת כדי ליצור מודול חדש ולרשום אותו אוטומטית בלי לגעת בחומר הקיים:</p>
            <pre class="code-block"><code># יצירת קובץ נושא חדש ורישומו אוטומטית:
node scripts/add-material.mjs topic t12-extra "כותרת ההרצאה החדשה"

# יצירת קובץ שאלות חדש ורישומו אוטומטית:
node scripts/add-material.mjs questions q06-moed-b

# המרת קובץ JSON של חומר חדש למודול קבוע:
node scripts/add-material.mjs import ./extra-material.json</code></pre>
          </div>
        </div>`;

      body.querySelector('#exportJsonBtn').addEventListener('click', () => {
        const data = window.SE_APP.exportAllUserState();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `se151060-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        showToast('⬇️ קובץ הגיבוי הורד בהצלחה');
      });

      body.querySelector('#importJsonInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            window.SE_APP.importUserState(JSON.parse(reader.result));
            showToast('✅ הנתונים והחומרים יובאו בהצלחה!');
            render();
          } catch (err) {
            alert('שגיאה בקריאת הקובץ: ' + err.message);
          }
        };
        reader.readAsText(file);
      });

      body.querySelector('#resetProgressBtn').addEventListener('click', () => {
        if (!confirm('לאפס את כל סימוני ה"למדתי", ה"חזרה" והסטטיסטיקות? (מושגים ושאלות שהוספת לא יימחקו)')) return;
        window.SE_APP.resetProgress();
        showToast('התקדמות הלמידה אופסה');
        render();
      });
    }
  }

  // =========================================================================
  // Master Render & Event Initialization
  // =========================================================================

  function render() {
    renderSidebar();
    const root = document.getElementById('appRoot');
    if (state.view === 'dashboard') renderDashboard(root);
    else if (state.view === 'concepts') renderConcepts(root);
    else if (state.view === 'practice') renderPractice(root);
    else if (state.view === 'exam') renderExamView(root);
    else if (state.view === 'labs') window.SE_LABS.renderLabsView(root);
    else if (state.view === 'manage') renderManageView(root);
  }

  function init() {
    // Theme
    const savedTheme = window.SE_APP.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeBtn = document.getElementById('themeToggleBtn');
    const syncThemeLabel = () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      themeBtn.textContent = cur === 'dark' ? '☀️ בהיר' : '🌙 כהה';
    };
    syncThemeLabel();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      window.SE_APP.setTheme(next);
      syncThemeLabel();
    });

    // Main nav
    document.querySelectorAll('#mainNav .nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Topbar actions
    document.getElementById('quickPracticeBtn').addEventListener('click', () => {
      state.practiceTopic = 'all';
      state.practicePriority = 'critical';
      state.practiceType = 'all';
      rebuildPracticeDeck();
      switchView('practice');
    });
    document.getElementById('quickExamBtn').addEventListener('click', () => switchView('exam'));

    // Global Search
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

    // Mobile drawer
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebarOverlay').classList.toggle('open');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

    // Pre-expand first concept on first load? Better keep clean, or expand when searching
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
