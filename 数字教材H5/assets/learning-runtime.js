(function () {
  "use strict";

  if (window.PYTEXTBOOK) {
    return;
  }

  var STORAGE_PREFIX = "pytextbook";
  var PAGE_KEY_PREFIX = STORAGE_PREFIX + ":page:";
  var OVERVIEW_KEY = STORAGE_PREFIX + ":overview:recent";
  var RECENT_LIMIT = 8;

  function createMemoryStorage() {
    var store = {};
    return {
      get length() {
        return Object.keys(store).length;
      },
      key: function (index) {
        return Object.keys(store)[index] || null;
      },
      getItem: function (key) {
        return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null;
      },
      setItem: function (key, value) {
        store[key] = String(value);
      },
      removeItem: function (key) {
        delete store[key];
      },
      clear: function () {
        store = {};
      }
    };
  }

  var fallbackStorage = createMemoryStorage();

  function getStorage() {
    try {
      var testKey = STORAGE_PREFIX + ":storage-test";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    } catch (_error) {
      return fallbackStorage;
    }
  }

  function storageKeys() {
    var storage = getStorage();
    var keys = [];
    for (var index = 0; index < storage.length; index += 1) {
      var key = storage.key(index);
      if (key) {
        keys.push(key);
      }
    }
    return keys;
  }

  function readJson(key, fallback) {
    var storage = getStorage();
    try {
      var raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_error) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    getStorage().setItem(key, JSON.stringify(value));
    return value;
  }

  function removeKey(key) {
    getStorage().removeItem(key);
  }

  function getPageConfig() {
    if (window.PYTEXTBOOK_PAGE && typeof window.PYTEXTBOOK_PAGE === "object") {
      return window.PYTEXTBOOK_PAGE;
    }
    return {};
  }

  function slugify(value) {
    return String(value || "")
      .replace(/\\/g, "/")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/^.*\//, "")
      .replace(/[^\w\u4e00-\u9fa5-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();
  }

  function getPageId() {
    var page = getPageConfig();
    if (page.id) {
      return page.id;
    }
    return slugify((window.location && window.location.pathname) || "page");
  }

  function pageKey(pageId) {
    return PAGE_KEY_PREFIX + pageId + ":state";
  }

  function defaultPageState() {
    return {
      visited: false,
      completed: false,
      checklist: {},
      quizzes: {},
      note: "",
      updatedAt: ""
    };
  }

  function normalizePageState(value) {
    var state = value && typeof value === "object" ? value : {};
    return {
      visited: !!state.visited,
      completed: !!state.completed,
      checklist: state.checklist && typeof state.checklist === "object" ? state.checklist : {},
      quizzes: state.quizzes && typeof state.quizzes === "object" ? state.quizzes : {},
      note: typeof state.note === "string" ? state.note : "",
      updatedAt: typeof state.updatedAt === "string" ? state.updatedAt : ""
    };
  }

  function readPageState(pageId) {
    return normalizePageState(readJson(pageKey(pageId), defaultPageState()));
  }

  function writePageState(pageId, patch) {
    var current = readPageState(pageId);
    var next = normalizePageState({
      visited: Object.prototype.hasOwnProperty.call(patch || {}, "visited") ? patch.visited : current.visited,
      completed: Object.prototype.hasOwnProperty.call(patch || {}, "completed") ? patch.completed : current.completed,
      checklist: Object.assign({}, current.checklist, patch && patch.checklist),
      quizzes: Object.assign({}, current.quizzes, patch && patch.quizzes),
      note: Object.prototype.hasOwnProperty.call(patch || {}, "note") ? patch.note : current.note,
      updatedAt: new Date().toISOString()
    });

    writeJson(pageKey(pageId), next);
    return next;
  }

  function readOverview() {
    var overview = readJson(OVERVIEW_KEY, {});
    return {
      currentPage: overview && overview.currentPage ? overview.currentPage : null,
      recentPages: Array.isArray(overview && overview.recentPages) ? overview.recentPages : []
    };
  }

  function writeOverview(overview) {
    return writeJson(OVERVIEW_KEY, overview);
  }

  function buildRecentEntry(pageId, meta) {
    var page = getPageConfig();
    return Object.assign(
      {
        pageId: pageId,
        week: page.week || "",
        title: page.title || pageId,
        type: page.type || "",
        href: "",
        visitedAt: new Date().toISOString()
      },
      meta || {}
    );
  }

  function markVisited(pageId, meta) {
    var entry = buildRecentEntry(pageId, meta);
    var overview = readOverview();
    var recentPages = overview.recentPages
      .filter(function (item) {
        return item && item.pageId !== pageId;
      })
      .slice(0, RECENT_LIMIT - 1);

    recentPages.unshift(entry);
    writePageState(pageId, { visited: true });
    writeOverview({
      currentPage: entry,
      recentPages: recentPages
    });
    return entry;
  }

  function setNote(pageId, note) {
    return writePageState(pageId, { note: String(note || "") });
  }

  function setChecklist(pageId, key, checked) {
    var current = readPageState(pageId);
    var checklist = Object.assign({}, current.checklist);
    checklist[key] = !!checked;
    return writePageState(pageId, { checklist: checklist });
  }

  function gradeQuiz(pageId, quizId, result) {
    var current = readPageState(pageId);
    var quizzes = Object.assign({}, current.quizzes);
    quizzes[quizId] = Object.assign({}, result, {
      correct: !!(result && result.correct),
      updatedAt: new Date().toISOString()
    });
    return writePageState(pageId, { quizzes: quizzes });
  }

  function collectPageStates() {
    var states = {};
    storageKeys().forEach(function (key) {
      if (key.indexOf(PAGE_KEY_PREFIX) !== 0 || !/:state$/.test(key)) {
        return;
      }
      var pageId = key.slice(PAGE_KEY_PREFIX.length, -":state".length);
      states[pageId] = readPageState(pageId);
    });
    return states;
  }

  function buildStats(pageStates) {
    var pageIds = Object.keys(pageStates);
    var visitedPages = 0;
    var completedPages = 0;
    var notePages = 0;
    var passedQuizzes = 0;
    var totalQuizzes = 0;

    pageIds.forEach(function (pageId) {
      var state = pageStates[pageId];
      if (state.visited) {
        visitedPages += 1;
      }
      if (state.completed) {
        completedPages += 1;
      }
      if (state.note && state.note.trim()) {
        notePages += 1;
      }
      Object.keys(state.quizzes).forEach(function (quizId) {
        totalQuizzes += 1;
        if (state.quizzes[quizId] && state.quizzes[quizId].correct) {
          passedQuizzes += 1;
        }
      });
    });

    return {
      pageCount: pageIds.length,
      visitedPages: visitedPages,
      completedPages: completedPages,
      notePages: notePages,
      passedQuizzes: passedQuizzes,
      totalQuizzes: totalQuizzes
    };
  }

  function getOverview() {
    var pages = collectPageStates();
    return {
      recent: readOverview(),
      pages: pages,
      stats: buildStats(pages)
    };
  }

  function resetPage(pageId) {
    removeKey(pageKey(pageId));

    var overview = readOverview();
    var currentPage = overview.currentPage;
    var recentPages = overview.recentPages.filter(function (item) {
      return item && item.pageId !== pageId;
    });

    if (currentPage && currentPage.pageId === pageId) {
      currentPage = recentPages[0] || null;
    }

    writeOverview({
      currentPage: currentPage,
      recentPages: recentPages
    });
  }

  function resetAll() {
    storageKeys().forEach(function (key) {
      if (key.indexOf(STORAGE_PREFIX + ":") === 0) {
        removeKey(key);
      }
    });
  }

  window.PYTEXTBOOK = {
    getPageId: getPageId,
    readPageState: readPageState,
    writePageState: writePageState,
    markVisited: markVisited,
    setNote: setNote,
    setChecklist: setChecklist,
    gradeQuiz: gradeQuiz,
    getOverview: getOverview,
    resetPage: resetPage,
    resetAll: resetAll
  };
})();
