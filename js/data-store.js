/* ==========================================================================
   Data Store, Modular Registry & LocalStorage Persistence
   Works seamlessly on both file:// (double-click) and http://localhost
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    PROGRESS: 'se151060_progress_v1',
    CUSTOM_DATA: 'se151060_custom_data_v1',
    VIDEOS: 'se151060_videos_v1',
    NOTES: 'se151060_notes_v1',
    THEME: 'se151060_theme_v1',
    EXAM_HISTORY: 'se151060_exam_history_v1',
  };

  const baseTopics = [];
  const baseQuestions = [];
  let examInsights = null;

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadStorage(key, fallback) {
    try {
      return safeParse(localStorage.getItem(key), fallback);
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn('LocalStorage write failed:', err);
    }
  }

  // State loaded from localStorage
  let progress = loadStorage(STORAGE_KEYS.PROGRESS, {
    masteredConcepts: {}, // { conceptId: true }
    flaggedConcepts: {},  // { conceptId: true }
    answeredQuestions: {}, // { qId: { correct: bool, attempts: n, wrongCount: n, lastAt: ts } }
  });

  let customData = loadStorage(STORAGE_KEYS.CUSTOM_DATA, {
    topics: [],    // custom user-added topics
    concepts: [],  // custom user-added concepts { topicId, ...concept }
    questions: [], // custom user-added questions
  });

  let customVideos = loadStorage(STORAGE_KEYS.VIDEOS, {}); // { conceptId: { url, title } }
  let personalNotes = loadStorage(STORAGE_KEYS.NOTES, {}); // { conceptId: string }
  let examHistory = loadStorage(STORAGE_KEYS.EXAM_HISTORY, []); // [{ date, score, correct, total, byTopic }]

  function persistProgress() { saveStorage(STORAGE_KEYS.PROGRESS, progress); }
  function persistCustomData() { saveStorage(STORAGE_KEYS.CUSTOM_DATA, customData); }
  function persistVideos() { saveStorage(STORAGE_KEYS.VIDEOS, customVideos); }
  function persistNotes() { saveStorage(STORAGE_KEYS.NOTES, personalNotes); }
  function persistExamHistory() { saveStorage(STORAGE_KEYS.EXAM_HISTORY, examHistory); }

  // Merge base + custom topics/concepts/questions cleanly
  function getAllTopics() {
    const map = new Map();
    baseTopics.forEach((t) => {
      map.set(t.id, {
        ...t,
        concepts: [...(t.concepts || [])],
      });
    });
    (customData.topics || []).forEach((t) => {
      if (!map.has(t.id)) {
        map.set(t.id, { ...t, isCustom: true, concepts: [...(t.concepts || [])] });
      }
    });
    (customData.concepts || []).forEach((c) => {
      const topic = map.get(c.topicId);
      if (topic) {
        topic.concepts.push({ ...c, isCustom: true });
      }
    });
    return Array.from(map.values()).sort((a, b) => (a.order || 99) - (b.order || 99));
  }

  function getAllConcepts() {
    const list = [];
    getAllTopics().forEach((t) => {
      (t.concepts || []).forEach((c) => {
        list.push({ ...c, topicId: t.id, topicTitle: t.title, topicIcon: t.icon });
      });
    });
    return list;
  }

  function getAllQuestions() {
    const customQ = (customData.questions || []).map((q) => ({ ...q, isCustom: true }));
    return [...baseQuestions, ...customQ];
  }

  // Parse YouTube / Vimeo URLs into safe embed URLs
  function parseVideoEmbedUrl(url) {
    if (!url || typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;

    // YouTube watch?v=ID or youtu.be/ID or youtube.com/embed/ID or shorts/ID
    const ytMatch = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }

    // Vimeo
    const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }

    return null;
  }

  function getConceptVideo(concept) {
    const override = customVideos[concept.id];
    if (override && override.url) {
      return {
        url: override.url,
        title: override.title || (concept.video && concept.video.title) || `סרטון הסבר: ${concept.title}`,
        searchQuery: (concept.video && concept.video.searchQuery) || concept.titleEn || concept.title,
        reason: (concept.video && concept.video.reason) || '',
        isCustom: true,
      };
    }
    if (concept.video) {
      return { ...concept.video, isCustom: false };
    }
    return null;
  }

  // Expose global API
  window.SE_APP = {
    registerTopic(topic) {
      baseTopics.push(topic);
    },
    registerQuestions(questions) {
      if (Array.isArray(questions)) {
        baseQuestions.push(...questions);
      }
    },
    registerExamInsights(insights) {
      examInsights = insights;
    },
    getExamInsights() {
      return examInsights;
    },
    getTopics: getAllTopics,
    getConcepts: getAllConcepts,
    getQuestions: getAllQuestions,

    // Progress helpers
    isMastered(conceptId) {
      return Boolean(progress.masteredConcepts[conceptId]);
    },
    toggleMastered(conceptId) {
      if (progress.masteredConcepts[conceptId]) {
        delete progress.masteredConcepts[conceptId];
      } else {
        progress.masteredConcepts[conceptId] = true;
      }
      persistProgress();
      return Boolean(progress.masteredConcepts[conceptId]);
    },
    isFlagged(conceptId) {
      return Boolean(progress.flaggedConcepts[conceptId]);
    },
    toggleFlagged(conceptId) {
      if (progress.flaggedConcepts[conceptId]) {
        delete progress.flaggedConcepts[conceptId];
      } else {
        progress.flaggedConcepts[conceptId] = true;
      }
      persistProgress();
      return Boolean(progress.flaggedConcepts[conceptId]);
    },
    recordQuestionAnswer(qId, isCorrect) {
      const prev = progress.answeredQuestions[qId] || { attempts: 0, wrongCount: 0, correct: false };
      progress.answeredQuestions[qId] = {
        attempts: prev.attempts + 1,
        wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
        correct: isCorrect,
        lastAt: Date.now(),
      };
      persistProgress();
    },
    getQuestionStat(qId) {
      return progress.answeredQuestions[qId] || null;
    },
    getProgress() {
      return progress;
    },

    // Video & Notes helpers
    getConceptVideo,
    parseVideoEmbedUrl,
    setConceptVideo(conceptId, url, title) {
      if (!url || !url.trim()) {
        delete customVideos[conceptId];
      } else {
        customVideos[conceptId] = { url: url.trim(), title: (title || '').trim() };
      }
      persistVideos();
    },
    getNote(conceptId) {
      return personalNotes[conceptId] || '';
    },
    setNote(conceptId, text) {
      if (!text || !text.trim()) {
        delete personalNotes[conceptId];
      } else {
        personalNotes[conceptId] = text;
      }
      persistNotes();
    },

    // Custom Content Management
    addCustomTopic(topic) {
      customData.topics.push(topic);
      persistCustomData();
    },
    addCustomConcept(concept) {
      customData.concepts.push(concept);
      persistCustomData();
    },
    addCustomQuestion(question) {
      customData.questions.push(question);
      persistCustomData();
    },
    deleteCustomConcept(id) {
      customData.concepts = customData.concepts.filter((c) => c.id !== id);
      persistCustomData();
    },
    deleteCustomQuestion(id) {
      customData.questions = customData.questions.filter((q) => q.id !== id);
      persistCustomData();
    },
    getCustomData() {
      return customData;
    },

    // Exam History
    addExamResult(entry) {
      examHistory.unshift(entry);
      if (examHistory.length > 30) examHistory = examHistory.slice(0, 30);
      persistExamHistory();
    },
    getExamHistory() {
      return examHistory;
    },

    // Theme
    getTheme() {
      return loadStorage(STORAGE_KEYS.THEME, 'light');
    },
    setTheme(theme) {
      saveStorage(STORAGE_KEYS.THEME, theme);
      document.documentElement.setAttribute('data-theme', theme);
    },

    // Export & Import JSON backup
    exportAllUserState() {
      return {
        exportedAt: new Date().toISOString(),
        app: 'se151060-study-app',
        version: 1,
        progress,
        customData,
        customVideos,
        personalNotes,
        examHistory,
      };
    },
    importUserState(payload) {
      if (!payload || typeof payload !== 'object') {
        throw new Error('קובץ JSON לא תקין');
      }
      if (payload.progress) {
        progress = {
          masteredConcepts: { ...progress.masteredConcepts, ...(payload.progress.masteredConcepts || {}) },
          flaggedConcepts: { ...progress.flaggedConcepts, ...(payload.progress.flaggedConcepts || {}) },
          answeredQuestions: { ...progress.answeredQuestions, ...(payload.progress.answeredQuestions || {}) },
        };
        persistProgress();
      }
      if (payload.customData) {
        const mergeById = (existing, incoming) => {
          const map = new Map(existing.map((item) => [item.id, item]));
          (incoming || []).forEach((item) => map.set(item.id, item));
          return Array.from(map.values());
        };
        customData = {
          topics: mergeById(customData.topics || [], payload.customData.topics),
          concepts: mergeById(customData.concepts || [], payload.customData.concepts),
          questions: mergeById(customData.questions || [], payload.customData.questions),
        };
        persistCustomData();
      }
      if (payload.customVideos) {
        customVideos = { ...customVideos, ...payload.customVideos };
        persistVideos();
      }
      if (payload.personalNotes) {
        personalNotes = { ...personalNotes, ...payload.personalNotes };
        persistNotes();
      }
      if (Array.isArray(payload.examHistory)) {
        examHistory = payload.examHistory;
        persistExamHistory();
      }
      // Also support importing standalone material bundle { topics: [...], concepts: [...], questions: [...] }
      if (Array.isArray(payload.topics) || Array.isArray(payload.concepts) || Array.isArray(payload.questions)) {
        const mergeById = (existing, incoming) => {
          const map = new Map(existing.map((item) => [item.id, item]));
          (incoming || []).forEach((item) => map.set(item.id, item));
          return Array.from(map.values());
        };
        if (Array.isArray(payload.topics)) customData.topics = mergeById(customData.topics, payload.topics);
        if (Array.isArray(payload.concepts)) customData.concepts = mergeById(customData.concepts, payload.concepts);
        if (Array.isArray(payload.questions)) customData.questions = mergeById(customData.questions, payload.questions);
        persistCustomData();
      }
    },
    resetProgress() {
      progress = { masteredConcepts: {}, flaggedConcepts: {}, answeredQuestions: {} };
      examHistory = [];
      persistProgress();
      persistExamHistory();
    },
  };
})();
