/**
 * StudyHub Storage Engine
 * Dual persistence: Browser Cookies (180 days) + localStorage
 * Works seamlessly on GitHub Pages (https) and local files.
 */
const StudyStorage = (() => {
  const COOKIE_PREFIX = 'studyhub_';
  const LS_KEY = 'studyhub_state_v1';
  const COOKIE_DAYS = 180;

  function setCookie(name, value, days = COOKIE_DAYS) {
    try {
      const d = new Date();
      d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
      const encoded = encodeURIComponent(value);
      document.cookie = `${COOKIE_PREFIX}${name}=${encoded};expires=${d.toUTCString()};path=/;SameSite=Lax`;
    } catch (_) {
      // Ignore cookie quota errors; localStorage holds full data
    }
  }

  function getCookie(name) {
    try {
      const target = `${COOKIE_PREFIX}${name}=`;
      const parts = document.cookie.split(';');
      for (let c of parts) {
        c = c.trim();
        if (c.indexOf(target) === 0) {
          return decodeURIComponent(c.substring(target.length));
        }
      }
    } catch (_) {}
    return null;
  }

  function defaultState() {
    return {
      theme: 'light',
      activeCourseId: 'mat203',
      courses: {},
      customCourses: []
    };
  }

  function loadState() {
    let state = null;

    // 1. Try localStorage first (larger capacity, holds notes too)
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) state = JSON.parse(raw);
    } catch (_) {}

    // 2. Fallback / hydrate from cookies if localStorage was cleared
    if (!state) {
      state = defaultState();
    }

    const merged = { ...defaultState(), ...state };

    // 3. Always overlay lightweight navigation & completion state from cookies
    //    (protects against localStorage QuotaExceededError from large whiteboard data)
    const themeCookie = getCookie('theme');
    if (themeCookie) merged.theme = themeCookie;
    const activeCourseCookie = getCookie('active_course');
    if (activeCourseCookie) merged.activeCourseId = activeCourseCookie;

    const completedCookie = getCookie('completed_map');
    if (completedCookie) {
      try {
        const parsed = JSON.parse(completedCookie);
        for (const [cid, list] of Object.entries(parsed)) {
          if (Array.isArray(list)) {
            const cs = ensureCourse(merged, cid);
            cs.completed = list;
          }
        }
      } catch (_) {}
    }

    const activeCid = merged.activeCourseId || 'mat203';
    const lastLessonCookie = getCookie('last_lesson');
    const lastTabCookie = getCookie('last_tab');
    if (lastLessonCookie || lastTabCookie) {
      const cs = ensureCourse(merged, activeCid);
      if (lastLessonCookie && lastLessonCookie.startsWith(activeCid + ':')) {
        cs.lastLessonId = lastLessonCookie.slice(activeCid.length + 1);
      }
      if (lastTabCookie && lastTabCookie.startsWith(activeCid + ':')) {
        cs.lastTab = lastTabCookie.slice(activeCid.length + 1);
      }
    }

    return merged;
  }

  function freeWhiteboardQuota() {
    try {
      const wbKey = 'studyhub_whiteboard_v1';
      const raw = localStorage.getItem(wbKey);
      if (!raw) return false;
      const boards = JSON.parse(raw);
      const keys = Object.keys(boards || {});
      if (keys.length > 1) {
        // Drop oldest half of whiteboard scratchpad pages to make room for course progress
        const dropCount = Math.max(1, Math.ceil(keys.length / 2));
        for (let i = 0; i < dropCount; i++) delete boards[keys[i]];
        localStorage.setItem(wbKey, JSON.stringify(boards));
        return true;
      }
      localStorage.removeItem(wbKey);
      return true;
    } catch (_) {
      try { localStorage.removeItem('studyhub_whiteboard_v1'); } catch (__) {}
      return true;
    }
  }

  function saveState(state) {
    // 1. Save full state to localStorage (auto-trimming old whiteboard cache if quota is full)
    const serialized = JSON.stringify(state);
    let lsSaved = false;
    try {
      localStorage.setItem(LS_KEY, serialized);
      lsSaved = true;
    } catch (_) {
      if (freeWhiteboardQuota()) {
        try {
          localStorage.setItem(LS_KEY, serialized);
          lsSaved = true;
        } catch (__) {
          try {
            localStorage.removeItem('studyhub_whiteboard_v1');
            localStorage.setItem(LS_KEY, serialized);
            lsSaved = true;
          } catch (___) {}
        }
      }
    }

    // 2. Sync compact progress + navigation preferences into Cookies
    const activeCid = state.activeCourseId || 'mat203';
    setCookie('theme', state.theme || 'light');
    setCookie('active_course', activeCid);
    const activeCs = (state.courses && state.courses[activeCid]) || null;
    if (activeCs && activeCs.lastLessonId) {
      setCookie('last_lesson', `${activeCid}:${activeCs.lastLessonId}`);
    }
    if (activeCs && activeCs.lastTab) {
      setCookie('last_tab', `${activeCid}:${activeCs.lastTab}`);
    }

    const compactCompleted = {};
    for (const [cid, cdata] of Object.entries(state.courses || {})) {
      compactCompleted[cid] = cdata.completed || [];
    }
    setCookie('completed_map', JSON.stringify(compactCompleted));
    return lsSaved;
  }

  function ensureCourse(state, courseId) {
    if (!state.courses[courseId]) {
      state.courses[courseId] = {
        completed: [],
        lastLessonId: null,
        notes: {}
      };
    }
    return state.courses[courseId];
  }

  function extractYouTubeId(input) {
    if (!input || typeof input !== 'string') return '';
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const m = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : trimmed;
  }

  function parseTimestampSec(val) {
    if (typeof val === 'number' && Number.isFinite(val) && val >= 0) return Math.floor(val);
    if (typeof val === 'string') {
      const s = val.trim();
      if (/^\d+$/.test(s)) return parseInt(s, 10);
      const parts = s.split(':').map(Number);
      if (parts.every((n) => Number.isFinite(n) && n >= 0)) {
        if (parts.length === 2) return parts[0] * 60 + parts[1];
        if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      }
    }
    return null;
  }

  function normalizeTimestamps(arr) {
    if (!Array.isArray(arr)) return [];
    return arr
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const t = parseTimestampSec(item.t !== undefined ? item.t : item.time);
        const label = String(item.label || item.title || '').trim();
        if (t === null || !label) return null;
        return { t, label };
      })
      .filter(Boolean)
      .sort((a, b) => a.t - b.t);
  }

  function slugify(str, fallback) {
    const s = String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return s || fallback;
  }

  function normalizeCoursePackage(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { ok: false, error: 'Geçerli bir JSON nesnesi bekleniyor.' };
    }
    if (!raw.title || typeof raw.title !== 'string') {
      return { ok: false, error: '"title" (ders başlığı) alanı zorunludur.' };
    }
    if (!Array.isArray(raw.modules) || raw.modules.length === 0) {
      return { ok: false, error: '"modules" dizisi en az 1 modül içermelidir.' };
    }

    const code = String(raw.code || raw.title.slice(0, 8)).toUpperCase().trim();
    const id = slugify(raw.id || code, `course-${Date.now()}`);

    const modules = [];
    for (let mi = 0; mi < raw.modules.length; mi++) {
      const m = raw.modules[mi];
      if (!m || !Array.isArray(m.lessons) || m.lessons.length === 0) {
        return { ok: false, error: `${mi + 1}. modülde en az 1 ders ("lessons") bulunmalıdır.` };
      }
      const modId = slugify(m.id, `step-${mi}`);
      const lessons = m.lessons.map((l, li) => {
        const lid = slugify(l.id, `${id}-${mi}-${li + 1}`);
        const mainVid = l.mainVideo && l.mainVideo.id
          ? {
              id: extractYouTubeId(l.mainVideo.id),
              title: String(l.mainVideo.title || l.title || 'Ders Videosu'),
              duration: String(l.mainVideo.duration || ''),
              timestamps: normalizeTimestamps(l.mainVideo.timestamps)
            }
          : null;

        const extraVideos = Array.isArray(l.extraVideos)
          ? l.extraVideos
              .filter((v) => v && v.id)
              .map((v) => ({
                id: extractYouTubeId(v.id),
                title: String(v.title || 'Ek Video'),
                duration: String(v.duration || ''),
                type: v.type === 'lecture' ? 'lecture' : 'practice',
                placement: v.placement === 'before' ? 'before' : 'after',
                timestamps: normalizeTimestamps(v.timestamps)
              }))
          : [];

        const troubleshooter = Array.isArray(l.troubleshooter)
          ? l.troubleshooter
              .filter((t) => t && t.topic && Array.isArray(t.issues) && t.issues.length > 0)
              .map((t) => ({
                topic: String(t.topic),
                desc: String(t.desc || ''),
                issues: t.issues
                  .filter((iss) => iss && iss.q && iss.answer)
                  .map((iss) => ({
                    q: String(iss.q),
                    answer: String(iss.answer),
                    aiPrompt: String(iss.aiPrompt || '')
                  }))
              }))
              .filter((t) => t.issues.length > 0)
          : [];

        return {
          id: lid,
          title: String(l.title || `Ders ${li + 1}`),
          subtitle: String(l.subtitle || ''),
          priority: ['base', 'high', 'critical', 'guaranteed'].includes(l.priority) ? l.priority : 'high',
          priorityLabel: String(l.priorityLabel || 'Ders'),
          isOverviewWidget: Boolean(l.isOverviewWidget),
          isPracticeExam: Boolean(l.isPracticeExam),
          estimatedPracticeHours: Number(l.estimatedPracticeHours) || 10,
          targetDays: Number(l.targetDays) || 7,
          mainVideo: mainVid,
          extraVideos,
          externalSpecialLink: l.externalSpecialLink && l.externalSpecialLink.url
            ? {
                label: String(l.externalSpecialLink.label || 'Harici Kaynak ↗'),
                url: String(l.externalSpecialLink.url)
              }
            : null,
          hints: Array.isArray(l.hints) ? l.hints.map(String) : [],
          resources: Array.isArray(l.resources)
            ? l.resources.map((r) =>
                typeof r === 'string'
                  ? { name: r, tag: 'Kaynak' }
                  : { name: String(r.name || ''), tag: String(r.tag || 'Kaynak') }
              )
            : [],
          summary: String(l.summary || ''),
          readingSummary: String(l.readingSummary || ''),
          practiceQuestions: Array.isArray(l.practiceQuestions) ? l.practiceQuestions : [],
          troubleshooter
        };
      });

      modules.push({
        id: modId,
        stepLabel: String(m.stepLabel || `Adım ${mi + 1}`),
        title: String(m.title || `Modül ${mi + 1}`),
        priority: ['base', 'high', 'critical', 'guaranteed'].includes(m.priority) ? m.priority : 'high',
        priorityLabel: String(m.priorityLabel || 'Modül'),
        lessons
      });
    }

    const firstLessonId = modules[0] && modules[0].lessons[0] ? modules[0].lessons[0].id : `${id}-1-1`;
    const allLessonIds = new Set();
    let practiceExamLessonId = null;
    modules.forEach((m) =>
      m.lessons.forEach((l) => {
        allLessonIds.add(l.id);
        if (l.isPracticeExam) practiceExamLessonId = l.id;
      })
    );

    // Optional embedded Final Practice Exam simulator ({ sets: [...] })
    let exam = null;
    if (raw.exam && typeof raw.exam === 'object' && Array.isArray(raw.exam.sets) && raw.exam.sets.length > 0) {
      const sets = raw.exam.sets
        .filter((s) => s && Array.isArray(s.questions) && s.questions.length > 0)
        .map((s, si) => ({
          ...s,
          id: slugify(s.id, `set-${si + 1}`),
          label: String(s.label || `Set ${si + 1}`),
          title: String(s.title || `Final Provası ${si + 1}`)
        }));
      if (sets.length > 0) {
        exam = { ...raw.exam, sets };
      }
    }

    // Optional embedded Interactive Story / Step-by-Step Simulator
    let story = null;
    if (raw.story && typeof raw.story === 'object' && Array.isArray(raw.story.chapters) && raw.story.chapters.length > 0) {
      const chapters = raw.story.chapters
        .filter((ch) => ch && Array.isArray(ch.scenes) && ch.scenes.length > 0)
        .map((ch, ci) => {
          const targetLid = ch.lessonId && allLessonIds.has(ch.lessonId) ? ch.lessonId : firstLessonId;
          return {
            ...ch,
            lessonId: targetLid,
            shortTitle: String(ch.shortTitle || `Bölüm ${ci + 1}`),
            moduleLabel: String(ch.moduleLabel || ch.shortTitle || `Bölüm ${ci + 1}`),
            scenes: ch.scenes.filter((sc) => sc && typeof sc === 'object')
          };
        })
        .filter((ch) => ch.scenes.length > 0);

      if (chapters.length > 0) {
        const finalLid =
          raw.story.finalExamLessonId && allLessonIds.has(raw.story.finalExamLessonId)
            ? raw.story.finalExamLessonId
            : (practiceExamLessonId || chapters[chapters.length - 1].lessonId);
        story = {
          ...raw.story,
          courseId: id,
          title: String(raw.story.title || `${code} — Adım Adım Simülatör`),
          badge: String(raw.story.badge || 'Soru Simülatörü'),
          launchLabel: String(raw.story.launchLabel || 'Adım Adım Soru Simülatörü'),
          minimalMode: raw.story.minimalMode !== false,
          finalExamLessonId: finalLid,
          chapters
        };
      }
    }

    return {
      ok: true,
      course: {
        id,
        code,
        shortTitle: String(raw.shortTitle || raw.title).slice(0, 28),
        title: String(raw.title),
        term: String(raw.term || 'Özel Çalışma Rotası'),
        description: String(raw.description || 'İçe aktarılmış özel ders paketi.'),
        classroomUrl: String(raw.classroomUrl || ''),
        isCustom: true,
        modules,
        ...(exam ? { exam } : {}),
        ...(story ? { story } : {})
      }
    };
  }

  function upsertCustomCourse(state, course) {
    state.customCourses = state.customCourses || [];
    const idx = state.customCourses.findIndex((c) => c.id === course.id);
    const replaced = idx >= 0;
    if (replaced) state.customCourses[idx] = course;
    else state.customCourses.push(course);
    const saved = saveState(state);
    return { saved, replaced };
  }

  function deleteCustomCourse(state, courseId) {
    state.customCourses = (state.customCourses || []).filter((c) => c.id !== courseId);
    saveState(state);
  }

  return {
    loadState,
    saveState,
    ensureCourse,
    normalizeCoursePackage,
    upsertCustomCourse,
    deleteCustomCourse
  };
})();
