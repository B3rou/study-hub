/**
 * StudyHub Application Controller
 * Sequential course player with Cookie + localStorage persistence.
 */
(() => {
  let state = StudyStorage.loadState();
  let currentCourse = null;
  let flatLessons = [];
  let activeLessonId = null;
  let activeVideoList = [];
  let activeLectureCount = 0;
  let activeVideoIndex = 0;
  let activeTimestampSec = null;
  let chaptersCollapsed = false;
  let activeSummaryTab = '0';
  let activeContentTab = 'overview';
  let isHomeMenuOpen = false;
  let sidebarFilter = 'all';
  let collapsedModules = new Set();
  let noteSaveTimer = null;
  let preferredSpeed = 1.5;
  let wizardState = { step: 0, topicIdx: null, issueIdx: null, aiMode: 'explain', customText: '' };
  let activeExamSetId = 'set-a';
  let revealedExamQuestions = new Set();
  let revealedQuizQuestions = new Set();
  let revealedTopicTags = new Set();

  // DOM References
  const $ = (id) => document.getElementById(id);

  function renderMathIn(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  function parseUrlHash() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'hub') return {};
    const params = new URLSearchParams(raw);
    return {
      course: params.get('course') || null,
      lesson: params.get('lesson') || null,
      tab: params.get('tab') || null
    };
  }

  function syncUrlHash() {
    if (!currentCourse || isHomeMenuOpen) return;
    try {
      const params = new URLSearchParams();
      params.set('course', currentCourse.id);
      if (activeLessonId) params.set('lesson', activeLessonId);
      if (activeContentTab) params.set('tab', activeContentTab);
      history.replaceState(null, '', '#' + params.toString());
    } catch (_) {}
  }

  const BUILTIN_STORY_IDS = new Set(Object.keys(window.STUDYHUB_STORIES || {}));
  const BUILTIN_EXAM_IDS = new Set(Object.keys(window.STUDYHUB_EXAMS || {}));

  function syncCustomCourseRegistries() {
    window.STUDYHUB_STORIES = window.STUDYHUB_STORIES || {};
    window.STUDYHUB_EXAMS = window.STUDYHUB_EXAMS || {};

    // Clear stale dynamic entries while preserving built-in courses
    Object.keys(window.STUDYHUB_STORIES).forEach((cid) => {
      if (!BUILTIN_STORY_IDS.has(cid)) delete window.STUDYHUB_STORIES[cid];
    });
    Object.keys(window.STUDYHUB_EXAMS).forEach((cid) => {
      if (!BUILTIN_EXAM_IDS.has(cid)) delete window.STUDYHUB_EXAMS[cid];
    });

    const builtInCourseIds = new Set((window.STUDYHUB_COURSES || []).map((c) => c.id));
    (state.customCourses || []).forEach((c) => {
      if (!c || !c.id || builtInCourseIds.has(c.id)) return;
      if (c.story && Array.isArray(c.story.chapters) && c.story.chapters.length > 0) {
        window.STUDYHUB_STORIES[c.id] = { ...c.story, courseId: c.id };
      }
      if (c.exam && Array.isArray(c.exam.sets) && c.exam.sets.length > 0) {
        window.STUDYHUB_EXAMS[c.id] = c.exam;
      }
    });
  }

  function init() {
    syncCustomCourseRegistries();
    applyTheme(state.theme || 'light');
    if (window.StudyWhiteboard) StudyWhiteboard.init();
    if (window.StudyStory) {
      StudyStory.init({
        getCourse: () => currentCourse,
        getActiveLessonId: () => activeLessonId,
        isLessonCompleted: (lid) => {
          const cs = getCourseState();
          return (cs.completed || []).includes(lid);
        },
        markLessonCompleted: (lid) => {
          const cs = getCourseState();
          if (!cs.completed.includes(lid)) {
            cs.completed.push(lid);
            StudyStorage.saveState(state);
          }
          updateCompleteButtonUI();
          updateProgressUI();
          renderCurriculum();
        },
        syncLessonQuietly: (lid) => {
          const lesson = flatLessons.find((l) => l.id === lid);
          if (!lesson) return;
          activeLessonId = lid;
          const cs = getCourseState();
          cs.lastLessonId = lid;
          StudyStorage.saveState(state);
          syncUrlHash();
          renderCurriculum();
        },
        selectLesson: (lid) => selectLesson(lid)
      });
    }
    bindGlobalEvents();
    const launchStory = () => {
      if (window.StudyStory && currentCourse && StudyStory.hasStory(currentCourse.id)) {
        StudyStory.open(currentCourse.id, activeLessonId);
      }
    };
    $('openStoryModeBtn')?.addEventListener('click', launchStory);
    $('sidebarStoryBtn')?.addEventListener('click', () => {
      closeMobileSidebar();
      launchStory();
    });
    const hashState = parseUrlHash();
    const initialCourseId = hashState.course || state.activeCourseId || 'mat203';
    if (hashState.course && (hashState.lesson || hashState.tab)) {
      const cs = StudyStorage.ensureCourse(state, hashState.course);
      if (hashState.lesson) cs.lastLessonId = hashState.lesson;
      if (hashState.tab) cs.lastTab = hashState.tab;
    }
    loadCourse(initialCourseId);
    if (
      window.StudyStory &&
      StudyStory.getSavedOpenCourseId &&
      StudyStory.getSavedOpenCourseId() === initialCourseId &&
      StudyStory.hasStory(initialCourseId)
    ) {
      StudyStory.open(initialCourseId, activeLessonId);
    }
    if (window.StudyTour) StudyTour.init();
    // Re-render math once deferred KaTeX scripts finish loading
    window.addEventListener('load', () => {
      renderMathIn($('panelOverview'));
      renderMathIn($('storyStageCard'));
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    $('themeIconSun').classList.toggle('hidden', theme === 'light');
    $('themeIconMoon').classList.toggle('hidden', theme === 'dark');
    if (window.StudyWhiteboard && StudyWhiteboard.onThemeChange) {
      StudyWhiteboard.onThemeChange();
    }
    StudyStorage.saveState(state);
  }

  const AI_SCHEMA_TEMPLATE = {
    id: 'fiz101-final',
    code: 'FİZ101',
    shortTitle: 'Fizik I - Final',
    title: 'FİZ101 — Fizik I - Final',
    term: 'Final Hazırlık',
    description: 'Fizik I final müfredatını sıralı videolar, formüller ve teşhis sihirbazıyla takip etmeni sağlar.',
    classroomUrl: 'https://classroom.google.com/',
    modules: [
      {
        id: 'step-pre',
        stepLabel: 'Başlangıç',
        title: 'Derse Hazırlık',
        priority: 'base',
        priorityLabel: 'Genel Bakış',
        lessons: [
          {
            id: 'fiz101-pre-1',
            title: 'Bu Kursta Ne Var?',
            subtitle: 'İzleme hızını seçerek toplam süreni ve günlük çalışma temponu görebilirsin.',
            priority: 'base',
            priorityLabel: 'Hızlı Özet',
            isOverviewWidget: true,
            estimatedPracticeHours: 12,
            targetDays: 7,
            mainVideo: null,
            extraVideos: [],
            hints: ['Her adımda önce ana videoyu izle, ardından 1-2 soru videosu çözerek ilerle.'],
            resources: [{ name: 'Ders Notları ve Uygulama Soruları', tag: 'Kaynak' }],
            summary: ''
          }
        ]
      },
      {
        id: 'step-1',
        stepLabel: 'Adım 1',
        title: 'Kinematik ve Newton Yasaları',
        priority: 'high',
        priorityLabel: 'Temel',
        lessons: [
          {
            id: 'fiz101-1-1',
            title: 'Sabit İvmeli Hareket Denklemleri',
            subtitle: 'Tek boyutta konum, hız ve ivme ilişkilerini adım adım kavrayacaksın.',
            priority: 'critical',
            priorityLabel: 'Kritik',
            mainVideo: {
              id: 'YOUTUBE_VIDEO_ID_VEYA_LINK',
              title: 'Konu Anlatımı Video Başlığı',
              duration: '22:15'
            },
            extraVideos: [
              {
                id: 'YOUTUBE_SORU_VIDEO_ID',
                title: 'Örnek Soru Çözümü 1',
                duration: '10:40',
                type: 'practice'
              }
            ],
            hints: ['Grafik altında kalan alanın yer değiştirmeyi verdiğini unutma.'],
            resources: [{ name: 'Hafta 1 Ders Notu.pdf', tag: 'Teorik' }],
            summary: '<div class="formula-box">$$v = v_0 + a t, \\qquad \\Delta x = v_0 t + \\frac{1}{2} a t^2$$</div><p>Tüm formüller sabit ivme şartı altında geçerlidir.</p>',
            troubleshooter: [
              {
                topic: 'Hareket Denklemi Seçimi',
                desc: 'Hangi soruda hangi formülü kullanacağın',
                issues: [
                  {
                    q: 'Zaman (t) verilmediğinde hangi formülü kullanmalıyım?',
                    answer: '<p>Zaman bilinmiyorsa zamansız hız denklemini kullan: $v^2 = v_0^2 + 2a\\Delta x$.</p>',
                    aiPrompt: 'Sabit ivmeli harekette zaman verilmediğinde zamansız hız denkleminin nasıl uygulandığını 2 sayısal örnekle anlat.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  const AI_PROMPT_TEXT = `Aşağıdaki StudyHub JSON şemasına %100 uygun olarak "[DERS ADI VE SINAV KONULARI]" için eksiksiz bir çalışma rotası oluştur.
Kurallar:
- Sadece geçerli, saf JSON döndür (ekstra açıklama yazma).
- Tüm cümleler tam, sade ve gereksiz uzatmalardan arındırılmış olsun.
- Matematiksel formüllerde mutlaka KaTeX LaTeX sözdizimi kullan ($...$ satır içi, $$...$$ blok; JSON içinde ters eğik çizgileri \\\\ olarak kaçır).
- İlk modülü "isOverviewWidget": true olacak şekilde "Başlangıç / Bu Kursta Ne Var?" olarak ekle.
- mainVideo.id ve extraVideos[].id alanlarına gerçek YouTube video ID'si veya tam YouTube linki yaz (asla uydurma ID yazma).
- priority alanı sadece "base", "high", "critical" veya "guaranteed" olabilir.
- Her ana derse öğrencinin takılabileceği yapıtaşlarını içeren "troubleshooter" teşhis ağacı ekle.
- İsteğe bağlı olarak kökte "story" (Adım Adım Soru Simülatörü: minimalMode: true, launchLabel, chapters -> scenes -> mat-intro / mat-sheet-tour / mat-demo / mat-practice / mat-match + diagramSvg) ve "exam" (Final Provası: sets -> questions, derslerde isPracticeExam: true) bloklarını da ekleyebilirsin.
- Özel/telifli PDF, özel Drive linki veya şahsi bilgi koyma.

ŞEMA ÖRNEĞİ:
${JSON.stringify(AI_SCHEMA_TEMPLATE, null, 2)}`;

  function getAllCourses() {
    const builtIn = window.STUDYHUB_COURSES || [];
    const custom = state.customCourses || [];
    const builtInIds = new Set(builtIn.map((c) => c.id));
    return [...builtIn, ...custom.filter((c) => !builtInIds.has(c.id))];
  }

  function downloadJsonFile(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadCoursePackage(course) {
    const portable = {
      ...course,
      modules: (course.modules || []).map((m) => ({
        ...m,
        lessons: (m.lessons || []).map((l) => {
          const wizard = getWizardTopics(l);
          const reading = getReadingSummary(l);
          const practiceQs = getLessonPracticeQuestions(l);
          const out = { ...l };
          if (out.mainVideo) {
            const mts = getVideoTimestamps(out.mainVideo);
            if (mts.length) out.mainVideo = { ...out.mainVideo, timestamps: mts };
          }
          if (Array.isArray(out.extraVideos)) {
            out.extraVideos = out.extraVideos.map((v) => {
              const vts = getVideoTimestamps(v);
              return vts.length ? { ...v, timestamps: vts } : v;
            });
          }
          if (wizard.length) out.troubleshooter = wizard;
          if (reading) out.readingSummary = reading;
          if (practiceQs.length) out.practiceQuestions = practiceQs;
          return out;
        })
      }))
    };
    const courseStory = (window.STUDYHUB_STORIES && window.STUDYHUB_STORIES[course.id]) || course.story || null;
    const courseExam = (window.STUDYHUB_EXAMS && window.STUDYHUB_EXAMS[course.id]) || course.exam || null;
    if (courseStory) portable.story = courseStory;
    if (courseExam) portable.exam = courseExam;
    downloadJsonFile(portable, `studyhub-${course.id}.json`);
  }

  function loadCourse(courseId) {
    const allCourses = getAllCourses();
    const found = allCourses.find((c) => c.id === courseId) || allCourses[0];
    currentCourse = found;
    state.activeCourseId = currentCourse.id;
    const courseState = StudyStorage.ensureCourse(state, currentCourse.id);

    // Flatten lessons for Prev / Next navigation
    flatLessons = [];
    currentCourse.modules.forEach((mod) => {
      mod.lessons.forEach((les) => {
        flatLessons.push({ ...les, module: mod });
      });
    });

    // Update headers
    $('activeCourseCode').textContent = currentCourse.code;
    $('activeCourseShort').textContent = currentCourse.shortTitle;
    $('sidebarCourseTerm').textContent = currentCourse.term;
    $('sidebarCourseTitle').textContent = currentCourse.title;
    // Classroom link visibility
    const clLink = $('classroomLink');
    if (currentCourse.classroomUrl) {
      clLink.href = currentCourse.classroomUrl;
      clLink.classList.remove('hidden');
    } else {
      clLink.classList.add('hidden');
    }

    // Story Mode availability toggle
    const storyAvail = Boolean(window.StudyStory && StudyStory.hasStory(currentCourse.id));
    const storyLabel = (window.StudyStory && StudyStory.getLaunchLabel)
      ? StudyStory.getLaunchLabel(currentCourse.id)
      : 'Animasyonlu Anlatım';
    const openStoryBtn = $('openStoryModeBtn');
    const sideStoryBtn = $('sidebarStoryBtn');
    if (openStoryBtn) {
      openStoryBtn.classList.toggle('hidden', !storyAvail);
      openStoryBtn.textContent = `▶ ${storyLabel}`;
    }
    if (sideStoryBtn) {
      sideStoryBtn.classList.toggle('hidden', !storyAvail);
      const lblSpan = sideStoryBtn.querySelector('span:nth-child(2)');
      if (lblSpan) lblSpan.textContent = storyLabel;
    }
    if (window.StudyStory && StudyStory.isOpen()) StudyStory.close();

    // Pick initial lesson: last visited, or first incomplete, or first lesson
    const completedSet = new Set(courseState.completed || []);
    let startId = courseState.lastLessonId;
    if (!startId || !flatLessons.some((l) => l.id === startId)) {
      const firstIncomplete = flatLessons.find((l) => !completedSet.has(l.id));
      startId = firstIncomplete ? firstIncomplete.id : flatLessons[0]?.id;
    }

    const savedVidIdx =
      typeof courseState.lastVideoIndex === 'number' && courseState.lastLessonId === startId
        ? courseState.lastVideoIndex
        : null;

    closeHomeMenu();
    StudyStorage.saveState(state);
    renderCurriculum();
    if (startId) selectLesson(startId, savedVidIdx, { restoreTab: true });
    updateProgressUI();
  }

  function openHomeMenu() {
    if (window.StudyStory && StudyStory.isOpen()) StudyStory.close();
    isHomeMenuOpen = true;
    document.body.classList.add('home-menu-open');
    closeMobileSidebar();
    $('lessonWrap').classList.add('hidden');
    $('homeMenuView').classList.remove('hidden');
    renderHomeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeHomeMenu() {
    isHomeMenuOpen = false;
    document.body.classList.remove('home-menu-open');
    if ($('homeMenuView')) $('homeMenuView').classList.add('hidden');
    if ($('lessonWrap')) $('lessonWrap').classList.remove('hidden');
  }

  function renderHomeMenu() {
    const grid = $('homeCourseGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const resumeBtn = $('homeResumeBtn');
    if (resumeBtn && currentCourse) {
      resumeBtn.textContent = `${currentCourse.code} — Kaldığın Yerden Devam Et →`;
    }

    getAllCourses().forEach((c) => {
      const cs = StudyStorage.ensureCourse(state, c.id);
      const lessons = (c.modules || []).flatMap((m) => m.lessons || []);
      const total = lessons.length;
      const done = (cs.completed || []).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const lastLesson = lessons.find((l) => l.id === cs.lastLessonId);

      const card = document.createElement('div');
      card.className = `home-course-card${currentCourse && c.id === currentCourse.id ? ' is-active' : ''}`;
      card.innerHTML = `
        <div class="course-card-top">
          <strong style="color:var(--primary)">${c.code}</strong>
          <span class="res-tag">%${pct} (${done}/${total})</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.description || ''}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="home-course-last">
          ${lastLesson ? `Son kalınan: <strong>${lastLesson.title}</strong>` : 'Henüz başlanmadı'}
        </div>
        <div class="home-course-foot">
          <button type="button" class="btn btn-primary btn-sm home-enter-btn">${done > 0 || lastLesson ? 'Devam Et →' : 'Başla →'}</button>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm home-export-btn">Dışa Aktar</button>
            ${c.isCustom ? '<button type="button" class="btn btn-danger-outline btn-sm home-del-btn">Sil</button>' : ''}
          </div>
        </div>
      `;

      card.querySelector('.home-export-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        downloadCoursePackage(c);
      });
      const delBtn = card.querySelector('.home-del-btn');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!confirm(`"${c.title}" özel ders paketi silinsin mi?`)) return;
          StudyStorage.deleteCustomCourse(state, c.id);
          syncCustomCourseRegistries();
          if (currentCourse && currentCourse.id === c.id) {
            loadCourse(getAllCourses()[0].id);
            openHomeMenu();
          } else {
            renderHomeMenu();
          }
        });
      }
      card.addEventListener('click', () => {
        if (currentCourse && c.id === currentCourse.id) {
          closeHomeMenu();
        } else {
          loadCourse(c.id);
        }
      });
      grid.appendChild(card);
    });
  }

  function getCourseState() {
    return StudyStorage.ensureCourse(state, currentCourse.id);
  }

  function getLessonById(lessonId) {
    return flatLessons.find((l) => l.id === lessonId) || null;
  }

  function isCompleted(lessonId) {
    return (getCourseState().completed || []).includes(lessonId);
  }

  function isSubVideoWatched(videoId, lessonId = null) {
    if (lessonId && isCompleted(lessonId)) return true;
    return (getCourseState().watchedSubVideos || []).includes(videoId);
  }

  function syncParentFromSubVideos(lesson) {
    if (!lesson) return;
    const { lectureSeq } = buildLessonVideos(lesson);
    if (lectureSeq.length <= 1) return;
    const cs = getCourseState();
    const watched = new Set(cs.watchedSubVideos || []);
    const allWatched = lectureSeq.every((v) => watched.has(v.id));
    const idx = cs.completed.indexOf(lesson.id);
    if (allWatched && idx === -1) {
      cs.completed.push(lesson.id);
    } else if (!allWatched && idx !== -1) {
      cs.completed.splice(idx, 1);
    }
  }

  function toggleSubVideoWatched(videoId, forceVal = null, lessonId = activeLessonId) {
    const cs = getCourseState();
    cs.watchedSubVideos = cs.watchedSubVideos || [];
    const lesson = getLessonById(lessonId);

    // Backward-compat: if parent lesson was already completed before sub-video tracking,
    // hydrate all sibling sub-videos before toggling just this one.
    if (lesson && isCompleted(lesson.id)) {
      const { lectureSeq } = buildLessonVideos(lesson);
      lectureSeq.forEach((v) => {
        if (!cs.watchedSubVideos.includes(v.id)) cs.watchedSubVideos.push(v.id);
      });
    }

    const idx = cs.watchedSubVideos.indexOf(videoId);
    const shouldWatch = forceVal !== null ? forceVal : idx === -1;
    if (shouldWatch && idx === -1) cs.watchedSubVideos.push(videoId);
    else if (!shouldWatch && idx !== -1) cs.watchedSubVideos.splice(idx, 1);

    syncParentFromSubVideos(lesson);
    StudyStorage.saveState(state);
    flashSaved();
    renderCurriculum();
    updateProgressUI();
    updateCompleteButtonUI();
    updateFooterNavUI();
  }

  function buildLessonVideos(lesson) {
    const extras = lesson.extraVideos || [];
    const beforeLectures = extras.filter((v) => v.type === 'lecture' && v.placement === 'before');
    const afterLectures = extras.filter((v) => v.type === 'lecture' && v.placement !== 'before');
    const practiceVideos = extras.filter((v) => v.type !== 'lecture');

    const lectureSeq = [];
    beforeLectures.forEach((v) => {
      lectureSeq.push({ ...v, type: 'lecture', isMain: false, roleLabel: 'Ön Bilgi' });
    });
    if (lesson.mainVideo) {
      lectureSeq.push({
        ...lesson.mainVideo,
        type: 'lecture',
        isMain: true,
        roleLabel: 'Ana Ders'
      });
    }
    afterLectures.forEach((v) => {
      lectureSeq.push({ ...v, type: 'lecture', isMain: false, roleLabel: 'Devam' });
    });

    const allVideos = [
      ...lectureSeq,
      ...practiceVideos.map((v) => ({ ...v, type: 'practice', isMain: false, roleLabel: 'Soru Çözümü' }))
    ];
    return { lectureSeq, practiceVideos, allVideos };
  }

  function cleanSidebarSubTitle(vid) {
    let t = String(vid.title || '').replace(/^Lineer Cebir\s*:\s*/i, '').trim();
    if (vid.isMain) {
      return `Ana Ders: ${t}`;
    }
    return t;
  }

  function getVideoTimestamps(vid) {
    if (!vid) return [];
    if (Array.isArray(vid.timestamps) && vid.timestamps.length > 0) return vid.timestamps;
    const reg = window.STUDYHUB_TIMESTAMPS || {};
    if (vid.id && Array.isArray(reg[vid.id])) return reg[vid.id];
    if (vid.id && window.MAT203_TIMESTAMPS && Array.isArray(window.MAT203_TIMESTAMPS[vid.id])) {
      return window.MAT203_TIMESTAMPS[vid.id];
    }
    return [];
  }

  function getVideoSummary(vid) {
    if (!vid) return null;
    if (vid.summary && typeof vid.summary === 'string') {
      return { shortTab: vid.shortTab || '', html: vid.summary };
    }
    const reg = window.STUDYHUB_VIDEO_SUMMARIES || {};
    if (vid.id && reg[vid.id]) return reg[vid.id];
    if (vid.id && window.MAT203_VIDEO_SUMMARIES && window.MAT203_VIDEO_SUMMARIES[vid.id]) {
      return window.MAT203_VIDEO_SUMMARIES[vid.id];
    }
    return null;
  }

  function hydrateInlineVideos(container) {
    if (!container) return;
    container.querySelectorAll('.inline-video-card[data-yt]').forEach((card) => {
      if (card.dataset.hydrated === '1') return;
      card.dataset.hydrated = '1';
      const ytId = card.dataset.yt;
      const title = card.dataset.title || 'Görsel Video Anlatımı';
      const dur = card.dataset.dur || '';
      card.innerHTML = `
        <button type="button" class="inline-video-toggle" aria-expanded="false">
          <span class="inline-video-left">
            <span class="inline-video-play">▶</span>
            <span>${title}</span>
          </span>
          <span class="inline-video-meta">
            ${dur ? `<span class="inline-video-dur">${dur}</span>` : ''}
            <span class="inline-video-action">İzle</span>
          </span>
        </button>
        <div class="inline-video-frame hidden"></div>
      `;
      const btn = card.querySelector('.inline-video-toggle');
      const frameWrap = card.querySelector('.inline-video-frame');
      const actionEl = card.querySelector('.inline-video-action');
      const playEl = card.querySelector('.inline-video-play');
      btn.addEventListener('click', () => {
        const isOpen = !frameWrap.classList.contains('hidden');
        if (isOpen) {
          frameWrap.classList.add('hidden');
          frameWrap.innerHTML = '';
          btn.setAttribute('aria-expanded', 'false');
          actionEl.textContent = 'İzle';
          playEl.textContent = '▶';
        } else {
          frameWrap.classList.remove('hidden');
          frameWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1&autoplay=1" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
          btn.setAttribute('aria-expanded', 'true');
          actionEl.textContent = 'Kapat';
          playEl.textContent = '✕';
        }
      });
    });
  }

  function renderLessonSummaryArea(lesson) {
    const formulaHeading = $('formulaCard').querySelector('h3');
    const subTabsEl = $('subSummaryTabs');
    const summaryEl = $('lessonSummary');

    if (lesson.isOverviewWidget) {
      formulaHeading.textContent = 'Kurs Özeti & Süre Hesaplayıcı';
      if (subTabsEl) { subTabsEl.classList.add('hidden'); subTabsEl.innerHTML = ''; }
      renderPreCourseOverview(lesson);
      return;
    }
    if (lesson.isPracticeExam) {
      formulaHeading.textContent = 'İnteraktif Final Provası';
      if (subTabsEl) { subTabsEl.classList.add('hidden'); subTabsEl.innerHTML = ''; }
      renderPracticeExam();
      return;
    }

    formulaHeading.textContent = 'Özet & Kritik Formüller';
    const lectureVideos = activeVideoList.slice(0, activeLectureCount);
    const hasSubTabs = lectureVideos.length > 1 && lectureVideos.some((v) => getVideoSummary(v));

    if (!hasSubTabs || !subTabsEl) {
      if (subTabsEl) { subTabsEl.classList.add('hidden'); subTabsEl.innerHTML = ''; }
      summaryEl.innerHTML = lesson.summary || '<p class="muted">Özet eklenmemiş.</p>';
      hydrateInlineVideos(summaryEl);
      renderMathIn(summaryEl);
      return;
    }

    // Validate activeSummaryTab
    if (activeSummaryTab !== 'all') {
      const n = Number(activeSummaryTab);
      if (!Number.isInteger(n) || n < 0 || n >= lectureVideos.length) {
        activeSummaryTab = activeVideoIndex < lectureVideos.length ? String(activeVideoIndex) : 'all';
      }
    }

    subTabsEl.classList.remove('hidden');
    subTabsEl.innerHTML = '';

    lectureVideos.forEach((sv, idx) => {
      const vs = getVideoSummary(sv);
      const label = (vs && vs.shortTab) || cleanSidebarSubTitle(sv).slice(0, 24);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sub-sum-tab${activeSummaryTab === String(idx) ? ' active' : ''}`;
      btn.textContent = `${idx + 1}. ${label}`;
      btn.addEventListener('click', () => {
        activeSummaryTab = String(idx);
        renderLessonSummaryArea(lesson);
      });
      subTabsEl.appendChild(btn);
    });

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `sub-sum-tab is-all-tab${activeSummaryTab === 'all' ? ' active' : ''}`;
    allBtn.textContent = 'Tüm Konu Özeti';
    allBtn.addEventListener('click', () => {
      activeSummaryTab = 'all';
      renderLessonSummaryArea(lesson);
    });
    subTabsEl.appendChild(allBtn);

    if (activeSummaryTab === 'all') {
      summaryEl.innerHTML = lesson.summary || '<p class="muted">Özet eklenmemiş.</p>';
    } else {
      const idx = Number(activeSummaryTab);
      const sv = lectureVideos[idx];
      const vs = getVideoSummary(sv);
      const isLastStep = idx === lectureVideos.length - 1;
      const stepHtml = (vs && vs.html) || lesson.summary || '<p class="muted">Bu alt adım için özet eklenmemiş.</p>';
      if (isLastStep && lesson.summary && vs && vs.html) {
        summaryEl.innerHTML = `${stepHtml}<div class="sub-sum-divider"><span>Tüm Başlık Özeti</span></div>${lesson.summary}`;
      } else {
        summaryEl.innerHTML = stepHtml;
      }
    }

    hydrateInlineVideos(summaryEl);
    renderMathIn(summaryEl);
  }

  function formatTimestamp(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(r).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function toggleLessonComplete(lessonId, forceComplete = null) {
    const cs = getCourseState();
    cs.watchedSubVideos = cs.watchedSubVideos || [];
    const idx = cs.completed.indexOf(lessonId);
    const shouldComplete = forceComplete !== null ? forceComplete : idx === -1;

    if (shouldComplete && idx === -1) {
      cs.completed.push(lessonId);
    } else if (!shouldComplete && idx !== -1) {
      cs.completed.splice(idx, 1);
    }

    // Keep nested sub-videos in sync when user toggles the parent lesson directly
    const lesson = getLessonById(lessonId);
    if (lesson) {
      const { lectureSeq } = buildLessonVideos(lesson);
      if (lectureSeq.length > 1) {
        if (shouldComplete) {
          lectureSeq.forEach((v) => {
            if (!cs.watchedSubVideos.includes(v.id)) cs.watchedSubVideos.push(v.id);
          });
        } else {
          const removeSet = new Set(lectureSeq.map((v) => v.id));
          cs.watchedSubVideos = cs.watchedSubVideos.filter((id) => !removeSet.has(id));
        }
      }
    }

    StudyStorage.saveState(state);
    flashSaved();
    renderCurriculum();
    updateProgressUI();
    updateCompleteButtonUI();
    updateFooterNavUI();
  }

  function updateProgressUI() {
    const total = flatLessons.length;
    const done = flatLessons.filter((l) => isCompleted(l.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    $('topbarProgressText').textContent = `${done} / ${total}`;
    $('topbarProgressFill').style.width = `${pct}%`;
    $('topbarProgressPct').textContent = `%${pct}`;

    $('sidebarProgressLabel').textContent = `${done} / ${total} ders tamamlandı`;
    $('sidebarProgressPct').textContent = `%${pct}`;
    $('sidebarProgressFill').style.width = `${pct}%`;
  }

  function renderCurriculum() {
    const container = $('curriculumList');
    container.innerHTML = '';

    currentCourse.modules.forEach((mod) => {
      const filteredLessons = mod.lessons.filter((les) => {
        if (sidebarFilter === 'remaining') return !isCompleted(les.id);
        if (sidebarFilter === 'critical') return les.priority === 'critical' || les.priority === 'guaranteed';
        return true;
      });

      if (filteredLessons.length === 0) return;

      const modDone = mod.lessons.filter((l) => isCompleted(l.id)).length;
      const modTotal = mod.lessons.length;
      const allDone = modDone === modTotal;

      const group = document.createElement('div');
      group.className = `module-group${collapsedModules.has(mod.id) ? ' collapsed' : ''}`;

      const header = document.createElement('button');
      header.className = 'module-header';
      header.innerHTML = `
        <div class="module-header-left">
          <span class="module-step">${mod.stepLabel}</span>
          <span class="module-title">${mod.title}</span>
        </div>
        <span class="module-right${allDone ? ' done' : ''}">${modDone}/${modTotal}</span>
      `;
      header.addEventListener('click', () => {
        if (collapsedModules.has(mod.id)) collapsedModules.delete(mod.id);
        else collapsedModules.add(mod.id);
        group.classList.toggle('collapsed');
      });

      const list = document.createElement('div');
      list.className = 'module-lessons';

      filteredLessons.forEach((les) => {
        const done = isCompleted(les.id);
        const { lectureSeq, practiceVideos } = buildLessonVideos(les);
        const hasSubRoute = lectureSeq.length > 1;
        const isParentActive = les.id === activeLessonId && (!hasSubRoute || activeVideoIndex >= lectureSeq.length);
        const hasActiveSub = les.id === activeLessonId && hasSubRoute && activeVideoIndex < lectureSeq.length;

        const item = document.createElement('div');
        item.className = `lesson-item${isParentActive ? ' active' : ''}${hasActiveSub ? ' has-active-sub' : ''}${done ? ' completed' : ''}`;

        const subMetaParts = [];
        if (hasSubRoute) {
          subMetaParts.push(`${lectureSeq.length} sıralı video`);
        } else if (les.mainVideo?.duration) {
          subMetaParts.push(les.mainVideo.duration);
        }
        if (practiceVideos.length > 0) {
          subMetaParts.push(`${practiceVideos.length} soru videosu`);
        }

        item.innerHTML = `
          <div class="lesson-check" title="Tamamlandı işaretle">${done ? '✓' : ''}</div>
          <div class="lesson-item-body">
            <div class="lesson-item-title">${les.title}</div>
            <div class="lesson-item-sub">${subMetaParts.join(' · ')}</div>
          </div>
        `;

        // Clicking check circle toggles completion without losing video
        item.querySelector('.lesson-check').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleLessonComplete(les.id);
        });

        item.addEventListener('click', () => {
          selectLesson(les.id);
          closeMobileSidebar();
        });

        list.appendChild(item);

        // Nested watch-order sub-route for lessons with prerequisite / continuation videos
        if (hasSubRoute) {
          const subList = document.createElement('div');
          subList.className = 'lesson-sub-list';

          lectureSeq.forEach((sv, sIdx) => {
            const watched = isSubVideoWatched(sv.id, les.id);
            const isSubActive = les.id === activeLessonId && activeVideoIndex === sIdx;
            const subEl = document.createElement('div');
            subEl.className = `lesson-sub-item${isSubActive ? ' active' : ''}${watched ? ' watched' : ''}`;
            subEl.innerHTML = `
              <div class="lesson-sub-check" title="İzlendi işaretle">${watched ? '✓' : ''}</div>
              <div class="lesson-sub-body">
                <div class="lesson-sub-title">${sIdx + 1}. ${cleanSidebarSubTitle(sv)}</div>
                <div class="lesson-sub-meta">${sv.duration || ''}</div>
              </div>
            `;

            subEl.querySelector('.lesson-sub-check').addEventListener('click', (e) => {
              e.stopPropagation();
              toggleSubVideoWatched(sv.id, null, les.id);
            });

            subEl.addEventListener('click', () => {
              selectLesson(les.id, sIdx);
              closeMobileSidebar();
            });

            subList.appendChild(subEl);
          });

          list.appendChild(subList);
        }
      });

      group.appendChild(header);
      group.appendChild(list);
      container.appendChild(group);
    });
  }

  function parseDurationMin(dur) {
    if (!dur || typeof dur !== 'string') return 0;
    const parts = dur.split(':').map(Number);
    if (parts.length === 2) return parts[0] + parts[1] / 60;
    if (parts.length === 3) return parts[0] * 60 + parts[1] + parts[2] / 60;
    return 0;
  }

  function computeCourseStats(course) {
    let mainCount = 0;
    let extraCount = 0;
    let mainMin = 0;
    let extraMin = 0;
    (course.modules || []).forEach((m) => {
      (m.lessons || []).forEach((l) => {
        if (l.mainVideo) {
          mainCount++;
          mainMin += parseDurationMin(l.mainVideo.duration);
        }
        (l.extraVideos || []).forEach((v) => {
          extraCount++;
          extraMin += parseDurationMin(v.duration);
        });
      });
    });
    return { mainCount, extraCount, mainHours: mainMin / 60, extraHours: extraMin / 60 };
  }

  function renderPreCourseOverview(lesson) {
    const stats = computeCourseStats(currentCourse);
    const practiceHrs = lesson.estimatedPracticeHours || 12;
    const days = lesson.targetDays || 7;
    const speeds = [1, 1.25, 1.5, 1.75, 2];

    const container = $('lessonSummary');
    const mainAtSpeed = stats.mainHours / preferredSpeed;
    // Realistic estimate: all main videos + ~50% of extra practice videos
    const realisticVideoHrs = (stats.mainHours + stats.extraHours * 0.5) / preferredSpeed;
    const allVideoHrs = (stats.mainHours + stats.extraHours) / preferredSpeed;
    const totalHrs = realisticVideoHrs + practiceHrs;
    const dailyHrs = totalHrs / days;

    container.innerHTML = `
      <div class="speed-picker">
        <span class="speed-picker-label">Videoları kaç x hızda izleyeceksin?</span>
        <div class="speed-pills">
          ${speeds.map((s) => `<button type="button" class="speed-pill${s === preferredSpeed ? ' active' : ''}" data-speed="${s}">${s}x</button>`).join('')}
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-box">
          <div class="stat-value">${stats.mainCount} ders</div>
          <div class="stat-label">Ana konu (~${mainAtSpeed.toFixed(1)} sa @ ${preferredSpeed}x)</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">${stats.extraCount} video</div>
          <div class="stat-label">Soru çözümü (tümü ~${allVideoHrs.toFixed(1)} sa)</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">~${practiceHrs} sa</div>
          <div class="stat-label">Tahmini kağıt-kalem pratik</div>
        </div>
        <div class="stat-box">
          <div class="stat-value">~${Math.round(totalHrs)} sa</div>
          <div class="stat-label">Toplam gerçekçi efor</div>
        </div>
      </div>

      <p class="pace-line">
        <strong>${days} günlük tempo:</strong> Günde ortalama <strong>~${dailyHrs.toFixed(1)} saat</strong> ayırarak (${preferredSpeed}x video + PDF pratiği) tüm müfredatı rahatça bitirebilirsin.
      </p>
    `;

    container.querySelectorAll('.speed-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        preferredSpeed = parseFloat(btn.dataset.speed);
        renderPreCourseOverview(lesson);
      });
    });
  }

  function renderPracticeExam() {
    const examData = (window.STUDYHUB_EXAMS && window.STUDYHUB_EXAMS[currentCourse.id]) || null;
    const container = $('lessonSummary');
    if (!examData || !Array.isArray(examData.sets) || examData.sets.length === 0) {
      container.innerHTML = '<p class="muted">Bu ders için pratik sınav seti eklenmemiş.</p>';
      return;
    }

    const cs = getCourseState();
    cs.examResults = cs.examResults || {};

    const currentSet = examData.sets.find((s) => s.id === activeExamSetId) || examData.sets[0];
    activeExamSetId = currentSet.id;
    const setResults = cs.examResults[currentSet.id] || {};

    const setTabsHtml = examData.sets
      .map((s) => {
        const res = cs.examResults[s.id] || {};
        const okCount = s.questions.filter((q) => res[q.id] === 'correct').length;
        const ansCount = s.questions.filter((q) => res[q.id]).length;
        const badge = ansCount > 0 ? ` (${okCount}/${s.questions.length})` : '';
        return `<button type="button" class="exam-set-tab${s.id === currentSet.id ? ' active' : ''}" data-examset="${s.id}">${s.title}${badge}</button>`;
      })
      .join('');

    const qCardsHtml = currentSet.questions
      .map((q, idx) => {
        const grade = setResults[q.id] || null;
        const isRevealed = revealedExamQuestions.has(q.id) || grade !== null;
        const tagKey = `exam:${q.id}`;
        const tagShown = revealedTopicTags.has(tagKey);
        const cardCls = grade === 'correct' ? ' is-correct' : grade === 'wrong' ? ' is-wrong' : '';

        return `
          <div class="exam-q-card${cardCls}" data-qid="${q.id}">
            <div class="exam-q-head">
              <span class="exam-q-num">Soru ${idx + 1} / ${currentSet.questions.length}</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="topic-hint-pill${tagShown ? ' revealed' : ''}" data-tagkey="${tagKey}" title="${tagShown ? 'Konu etiketi' : 'Konu ipucunu görmek için tıkla'}">
                  <span class="topic-hint-blur">${q.topic}</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm solve-on-wb-btn" data-qid="${q.id}">Tahtada Çöz</button>
              </div>
            </div>
            <div class="exam-q-stem">${q.question}</div>

            <div class="exam-answer-wrap${isRevealed ? '' : ' blurred'}">
              <div class="exam-answer-body">${q.solution}</div>
              ${
                isRevealed
                  ? ''
                  : `<div class="exam-blur-overlay"><button type="button" class="btn btn-primary btn-sm reveal-answer-btn" data-qid="${q.id}">Cevabı Göster</button></div>`
              }
            </div>

            ${
              isRevealed
                ? `<div class="exam-grade-row">
                    <span class="muted" style="margin:0;">Kendini değerlendir:</span>
                    <div class="exam-grade-btns">
                      <button type="button" class="grade-btn correct${grade === 'correct' ? ' selected' : ''}" data-qid="${q.id}" data-grade="correct">✓ Doğru Yaptım</button>
                      <button type="button" class="grade-btn wrong${grade === 'wrong' ? ' selected' : ''}" data-qid="${q.id}" data-grade="wrong">✕ Yanlış Yaptım</button>
                    </div>
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    // Build Weak-Topic Diagnostic Report + Estimated Final Grade
    const total = currentSet.questions.length;
    const correctQs = currentSet.questions.filter((q) => setResults[q.id] === 'correct');
    const wrongQs = currentSet.questions.filter((q) => setResults[q.id] === 'wrong');
    const answeredCount = correctQs.length + wrongQs.length;
    const pct = total ? Math.round((correctQs.length / total) * 100) : 0;

    function estimateFinalGrade(scorePct) {
      const low = Math.max(0, scorePct - 5);
      const high = Math.min(100, scorePct + 5);
      let letter = 'FF';
      let comment = 'Önce aşağıdaki eksik konuları tekrar edip 2. tura geçmelisin.';
      if (scorePct >= 90) {
        letter = 'AA';
        comment = 'Harika seviye! İşlem hızını koruyarak doğrudan sınava hazırsın.';
      } else if (scorePct >= 85) {
        letter = 'BA / AA';
        comment = 'Çok sağlam durumdasın; ufak pürüzleri kapatırsan tam puan bandındasın.';
      } else if (scorePct >= 75) {
        letter = 'BB / BA';
        comment = 'İyi yoldasın! Yanlış yaptığın 1–2 konuyu kapatırsan 85+ bandına rahat çıkarsın.';
      } else if (scorePct >= 65) {
        letter = 'CB / BB';
        comment = 'Temelin oturmuş; aşağıdaki eksik konulara dönüp tekrar çözersen notun hızla yükselir.';
      } else if (scorePct >= 50) {
        letter = 'CC / DC';
        comment = 'Geçme sınırındasın; özellikle eksik listendeki yüksek getirili konulara odaklan.';
      }
      return { band: `${low}–${high}`, letter, comment };
    }

    let reportInner = '';
    if (answeredCount === 0) {
      reportInner = `<h4>Sınav Analizi, Tahmini Not &amp; Eksik Konu Tespiti</h4><p class="muted">Soruları çözdükçe <strong>Doğru / Yanlış</strong> işaretle; tahmini final notun ve eksik olduğun konular burada otomatik hesaplanacak.</p>`;
    } else {
      const projectedPct = answeredCount === total
        ? pct
        : Math.round((correctQs.length / answeredCount) * 100);
      const est = estimateFinalGrade(projectedPct);
      const isComplete = answeredCount === total;

      const scoreGrid = `
        <div class="exam-score-grid">
          <div class="exam-score-box">
            <div class="exam-score-val">${correctQs.length} / ${isComplete ? total : answeredCount}</div>
            <div class="exam-score-lbl">${isComplete ? 'Doğru Sayısı' : `Cevaplanan (${answeredCount}/${total})`}</div>
          </div>
          <div class="exam-score-box">
            <div class="exam-score-val">~${est.band}</div>
            <div class="exam-score-lbl">${isComplete ? 'Tahmini Final Notu (100 üzerinden)' : 'Mevcut Tempoda Tahmini Not'}</div>
          </div>
          <div class="exam-score-box">
            <div class="exam-score-val">${est.letter}</div>
            <div class="exam-score-lbl">Tahmini Harf Bandı</div>
          </div>
        </div>
        <p class="muted" style="margin-bottom:8px;">${est.comment}</p>
      `;

      if (wrongQs.length > 0) {
        const weakRows = wrongQs
          .map(
            (q) => `
              <div class="weak-topic-row">
                <div><strong>${q.topic}</strong><div class="muted" style="margin:0;">Tekrar etmen önerilen ders</div></div>
                <button type="button" class="btn btn-outline-primary btn-sm goto-lesson-btn" data-lesson="${q.lessonId}">Derse Git →</button>
              </div>
            `
          )
          .join('');
        reportInner = `
          <h4>Sınav Analizi &amp; Eksik Olduğun Konular</h4>
          ${scoreGrid}
          <div class="weak-topic-list">${weakRows}</div>
        `;
      } else if (isComplete) {
        reportInner = `
          <h4>Sınav Analizi — Tam Puan!</h4>
          ${scoreGrid}
        `;
      } else {
        reportInner = `
          <h4>Sınav Analizi (Devam Ediyor)</h4>
          ${scoreGrid}
        `;
      }
    }

    container.innerHTML = `
      <div class="exam-disclaimer">${examData.disclaimer}</div>
      <div class="exam-set-bar">
        <div class="exam-set-tabs">${setTabsHtml}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline-primary btn-sm open-wb-inline-btn">Temiz Tahta Aç</button>
          <button type="button" class="btn btn-outline btn-sm" id="resetExamSetBtn">Bu Seti Sıfırla</button>
        </div>
      </div>
      <p class="panel-intro">${currentSet.subtitle}</p>
      <div class="exam-q-list">${qCardsHtml}</div>
      <div class="exam-report-card">${reportInner}</div>
    `;

    renderMathIn(container);

    // Event handlers
    container.querySelectorAll('.exam-set-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExamSetId = btn.dataset.examset;
        const activeLesson = flatLessons.find((l) => l.id === activeLessonId);
        if (activeLesson) syncWhiteboardPagesForLesson(activeLesson);
        renderPracticeExam();
      });
    });

    container.querySelectorAll('.solve-on-wb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.StudyWhiteboard) StudyWhiteboard.open(false, btn.dataset.qid);
      });
    });

    container.querySelectorAll('.topic-hint-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.tagkey;
        if (revealedTopicTags.has(k)) revealedTopicTags.delete(k);
        else revealedTopicTags.add(k);
        btn.classList.toggle('revealed', revealedTopicTags.has(k));
        btn.title = revealedTopicTags.has(k) ? 'Konu etiketi' : 'Konu ipucunu görmek için tıkla';
      });
    });

    container.querySelectorAll('.reveal-answer-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        revealedExamQuestions.add(btn.dataset.qid);
        renderPracticeExam();
      });
    });

    container.querySelectorAll('.grade-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const grade = btn.dataset.grade;
        cs.examResults[currentSet.id] = cs.examResults[currentSet.id] || {};
        cs.examResults[currentSet.id][qid] = grade;
        revealedExamQuestions.add(qid);
        StudyStorage.saveState(state);
        renderPracticeExam();
      });
    });

    container.querySelectorAll('.goto-lesson-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectLesson(btn.dataset.lesson);
      });
    });

    container.querySelector('#resetExamSetBtn').addEventListener('click', () => {
      if (!confirm(`${currentSet.title} içindeki işaretlemeler sıfırlansın mı?`)) return;
      if (cs.examResults[currentSet.id]) {
        delete cs.examResults[currentSet.id];
      }
      currentSet.questions.forEach((q) => revealedExamQuestions.delete(q.id));
      StudyStorage.saveState(state);
      renderPracticeExam();
    });

    container.querySelectorAll('.open-wb-inline-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.StudyWhiteboard) StudyWhiteboard.open(false);
      });
    });
  }

  function syncWhiteboardPagesForLesson(lesson) {
    if (!window.StudyWhiteboard) return;
    if (lesson.isPracticeExam) {
      const examData = window.STUDYHUB_EXAMS && window.STUDYHUB_EXAMS[currentCourse.id];
      const currentSet = examData && examData.sets
        ? (examData.sets.find((s) => s.id === activeExamSetId) || examData.sets[0])
        : null;
      const pages = currentSet
        ? currentSet.questions.map((q, i) => ({
            id: q.id,
            label: `Soru ${i + 1}`,
            badge: q.topic,
            questionHtml: q.question
          }))
        : [];
      StudyWhiteboard.setLesson(`${lesson.id}-${currentSet ? currentSet.id : 'a'}`, currentSet ? currentSet.title : lesson.title, pages);
      return;
    }

    const qs = getLessonPracticeQuestions(lesson);
    const pages = qs.map((q, i) => ({
      id: q.id,
      label: `Soru ${i + 1}`,
      badge: q.level || 'Alıştırma',
      questionHtml: q.question
    }));
    StudyWhiteboard.setLesson(lesson.id, lesson.title, pages);
  }

  function selectLesson(lessonId, requestedVideoIndex = null, options = {}) {
    const lesson = flatLessons.find((l) => l.id === lessonId);
    if (!lesson) return;

    if (window.StudyStory && StudyStory.isOpen()) StudyStory.close();
    closeHomeMenu();
    const isSameLesson = activeLessonId === lesson.id;
    activeLessonId = lesson.id;
    const cs = getCourseState();
    cs.lastLessonId = lesson.id;

    // Ensure parent module is expanded
    collapsedModules.delete(lesson.module.id);

    // Update header info
    $('lessonModuleTag').textContent = `${lesson.module.stepLabel} — ${lesson.module.title}`;
    const pBadge = $('lessonPriorityBadge');
    pBadge.textContent = lesson.priorityLabel || 'Ders';
    pBadge.className = `priority-tag priority-${lesson.priority || 'base'}`;

    $('lessonTitle').textContent = lesson.title;
    $('lessonSubtitle').textContent = lesson.subtitle || '';

    // Build watch-ordered video list: [Before Lectures, Main Lecture, After Lectures, ...Practice Videos]
    const { lectureSeq, allVideos } = buildLessonVideos(lesson);
    activeVideoList = allVideos;
    activeLectureCount = lectureSeq.length;

    if (requestedVideoIndex !== null && requestedVideoIndex >= 0 && requestedVideoIndex < allVideos.length) {
      activeVideoIndex = requestedVideoIndex;
    } else if (lectureSeq.length > 1) {
      const firstUnwatched = lectureSeq.findIndex((v) => !isSubVideoWatched(v.id, lesson.id));
      activeVideoIndex = firstUnwatched >= 0 ? firstUnwatched : 0;
    } else {
      activeVideoIndex = 0;
    }
    cs.lastVideoIndex = activeVideoIndex;
    StudyStorage.saveState(state);
    activeTimestampSec = null;
    activeSummaryTab = activeVideoIndex < activeLectureCount ? String(activeVideoIndex) : 'all';
    renderVideoTheater(lesson);

    // If user simply switched between sub-videos of the SAME lesson, preserve tabs/notes/scroll cleanly
    if (isSameLesson && requestedVideoIndex !== null) {
      renderLessonSummaryArea(lesson);
      updateCompleteButtonUI();
      updateFooterNavUI();
      renderCurriculum();
      const tc = $('theaterCard');
      if (tc && !tc.classList.contains('hidden')) {
        tc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    // Hints
    const hintsEl = $('lessonHints');
    hintsEl.innerHTML = (lesson.hints || []).map((h) => `<li>${h}</li>`).join('');

    // Classroom Resources
    const resEl = $('lessonResources');
    const resources = lesson.resources || [];
    $('tabResourcesCount').textContent = resources.length;
    resEl.innerHTML = resources.length
      ? resources.map((r) => `<li><span>${r.name}</span><span class="res-tag">${r.tag}</span></li>`).join('')
      : '<li><span>Bu ders için ek PDF belirtilmemiş.</span></li>';

    // Quick Summary / Formulas (with per-sub-video sub-tabs when applicable)
    renderLessonSummaryArea(lesson);
    renderMathIn($('panelOverview'));

    // Reset to Overview tab, fresh wizard state, lesson quiz, whiteboard pages sync, and text reading summary
    wizardState = { step: 0, topicIdx: null, issueIdx: null, aiMode: 'explain', customText: '' };
    syncWhiteboardPagesForLesson(lesson);
    const wizardTopics = getWizardTopics(lesson);
    $('wizardTeaser').classList.toggle('hidden', !!lesson.isOverviewWidget || !!lesson.isPracticeExam);
    renderWizard(lesson, wizardTopics);
    renderLessonQuiz(lesson);
    renderReadingSummary(lesson);

    // Restore last active tab on reload/course switch (if that tab is available on this lesson)
    let targetTab = 'overview';
    if (options && options.restoreTab && cs.lastTab) {
      const tabBtn = document.querySelector(`.ctab[data-ctab="${cs.lastTab}"]`);
      if (tabBtn && !tabBtn.classList.contains('hidden')) {
        targetTab = cs.lastTab;
      }
    }
    switchContentTab(targetTab, !(options && options.restoreTab));

    // Notes
    $('lessonNotes').value = (cs.notes && cs.notes[lesson.id]) || '';
    $('noteStatus').textContent = 'Otomatik kaydedilir';

    // Prev / Next & Complete buttons state
    updateCompleteButtonUI();
    updateFooterNavUI();
    renderCurriculum();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchContentTab(tab, persist = true) {
    activeContentTab = tab;
    if (persist && currentCourse) {
      const cs = getCourseState();
      cs.lastTab = tab;
      StudyStorage.saveState(state);
    }
    syncUrlHash();
    document.querySelectorAll('.ctab').forEach((b) => {
      b.classList.toggle('active', b.dataset.ctab === tab);
    });
    $('panelOverview').classList.toggle('hidden', tab !== 'overview');
    $('panelPractice').classList.toggle('hidden', tab !== 'practice');
    $('panelQuiz').classList.toggle('hidden', tab !== 'quiz');
    $('panelResources').classList.toggle('hidden', tab !== 'resources');
    $('panelNotes').classList.toggle('hidden', tab !== 'notes');
    $('panelWizard').classList.toggle('hidden', tab !== 'wizard');
    $('panelReading').classList.toggle('hidden', tab !== 'reading');
    if (tab === 'quiz') renderMathIn($('panelQuiz'));
    if (tab === 'wizard') renderMathIn($('panelWizard'));
    if (tab === 'reading') renderMathIn($('panelReading'));
  }

  function getLessonPracticeQuestions(lesson) {
    if (Array.isArray(lesson.practiceQuestions) && lesson.practiceQuestions.length > 0) {
      return lesson.practiceQuestions;
    }
    const registry = window.STUDYHUB_PRACTICE || {};
    if (registry[lesson.id]) return registry[lesson.id];
    if (window.MAT203_PRACTICE && window.MAT203_PRACTICE[lesson.id]) {
      return window.MAT203_PRACTICE[lesson.id];
    }
    return [];
  }

  function renderLessonQuiz(lesson) {
    const questions = getLessonPracticeQuestions(lesson);
    const tabBtn = $('tabQuizBtn');
    const countBadge = $('tabQuizCount');
    const body = $('lessonQuizBody');

    if (!questions.length) {
      tabBtn.classList.add('hidden');
      body.innerHTML = '';
      return;
    }
    tabBtn.classList.remove('hidden');

    const cs = getCourseState();
    cs.practiceResults = cs.practiceResults || {};
    const results = cs.practiceResults[lesson.id] || {};
    const okCount = questions.filter((q) => results[q.id] === 'correct').length;
    const ansCount = questions.filter((q) => results[q.id]).length;
    countBadge.textContent = ansCount > 0 ? `${okCount}/${questions.length}` : `${questions.length}`;

    const qHtml = questions
      .map((q, idx) => {
        const grade = results[q.id] || null;
        const isRevealed = revealedQuizQuestions.has(q.id) || grade !== null;
        const tagKey = `quiz:${q.id}`;
        const tagShown = revealedTopicTags.has(tagKey);
        const cardCls = grade === 'correct' ? ' is-correct' : grade === 'wrong' ? ' is-wrong' : '';

        return `
          <div class="exam-q-card${cardCls}">
            <div class="exam-q-head">
              <span class="exam-q-num">Alıştırma ${idx + 1} / ${questions.length}</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                ${
                  q.topic
                    ? `<button type="button" class="topic-hint-pill${tagShown ? ' revealed' : ''}" data-tagkey="${tagKey}" title="${tagShown ? 'Konu etiketi' : 'Konu ipucunu görmek için tıkla'}"><span class="topic-hint-blur">${q.topic}</span></button>`
                    : ''
                }
                <span class="res-tag">${q.level || 'Soru'}</span>
                <button type="button" class="btn btn-outline btn-sm solve-on-wb-btn" data-qid="${q.id}">Tahtada Çöz</button>
              </div>
            </div>
            <div class="exam-q-stem">${q.question}</div>

            <div class="exam-answer-wrap${isRevealed ? '' : ' blurred'}">
              <div class="exam-answer-body">${q.solution}</div>
              ${
                isRevealed
                  ? ''
                  : `<div class="exam-blur-overlay"><button type="button" class="btn btn-primary btn-sm quiz-reveal-btn" data-qid="${q.id}">Cevabı Göster</button></div>`
              }
            </div>

            ${
              isRevealed
                ? `<div class="exam-grade-row">
                    <span class="muted" style="margin:0;">Kendini değerlendir:</span>
                    <div class="exam-grade-btns">
                      <button type="button" class="grade-btn correct${grade === 'correct' ? ' selected' : ''}" data-qid="${q.id}" data-grade="correct">✓ Doğru Yaptım</button>
                      <button type="button" class="grade-btn wrong${grade === 'wrong' ? ' selected' : ''}" data-qid="${q.id}" data-grade="wrong">✕ Yanlış Yaptım</button>
                    </div>
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="exam-disclaimer">Bu bölümdeki sorular ve çözümler yapay zeka desteğiyle hazırlanmıştır. Bir çözümde hata olduğunu düşünüyorsan lütfen ayrıca kontrol et.</div>
      <div class="exam-set-bar">
        <span class="muted" style="margin:0;">Önce kağıt-kalemle çöz, sonra cevabı açıp kendini değerlendir (${okCount}/${questions.length} doğru).</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline-primary btn-sm open-wb-inline-btn">Temiz Tahta Aç</button>
          <button type="button" class="btn btn-outline btn-sm" id="resetLessonQuizBtn">Soruları Sıfırla</button>
        </div>
      </div>
      <div class="exam-q-list">${qHtml}</div>
    `;

    renderMathIn(body);

    body.querySelectorAll('.quiz-reveal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        revealedQuizQuestions.add(btn.dataset.qid);
        renderLessonQuiz(lesson);
      });
    });

    body.querySelectorAll('.grade-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const grade = btn.dataset.grade;
        cs.practiceResults[lesson.id] = cs.practiceResults[lesson.id] || {};
        cs.practiceResults[lesson.id][qid] = grade;
        revealedQuizQuestions.add(qid);
        StudyStorage.saveState(state);
        renderLessonQuiz(lesson);
      });
    });

    body.querySelector('#resetLessonQuizBtn').addEventListener('click', () => {
      if (cs.practiceResults[lesson.id]) delete cs.practiceResults[lesson.id];
      questions.forEach((q) => revealedQuizQuestions.delete(q.id));
      StudyStorage.saveState(state);
      renderLessonQuiz(lesson);
    });

    body.querySelectorAll('.open-wb-inline-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.StudyWhiteboard) StudyWhiteboard.open(false);
      });
    });

    body.querySelectorAll('.solve-on-wb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.StudyWhiteboard) StudyWhiteboard.open(false, btn.dataset.qid);
      });
    });

    body.querySelectorAll('.topic-hint-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.tagkey;
        if (revealedTopicTags.has(k)) revealedTopicTags.delete(k);
        else revealedTopicTags.add(k);
        btn.classList.toggle('revealed', revealedTopicTags.has(k));
        btn.title = revealedTopicTags.has(k) ? 'Konu etiketi' : 'Konu ipucunu görmek için tıkla';
      });
    });
  }

  function getReadingSummary(lesson) {
    if (lesson.readingSummary && lesson.readingSummary.trim()) {
      return lesson.readingSummary;
    }
    const registry = window.STUDYHUB_NOTES || {};
    if (registry[lesson.id]) return registry[lesson.id];
    if (window.MAT203_NOTES && window.MAT203_NOTES[lesson.id]) {
      return window.MAT203_NOTES[lesson.id];
    }
    return '';
  }

  function renderReadingSummary(lesson) {
    const body = $('readingSummaryBody');
    const promptArea = $('readingPromptArea');
    const html = getReadingSummary(lesson);

    body.innerHTML = html || `<p class="muted">Bu ders için ayrı bir metin özeti eklenmemiş. Aşağıdaki hazır promptu kopyalayarak konuyu doğrudan kişisel yapay zekana anlattırabilirsin.</p>`;
    promptArea.value = `"${currentCourse.title}" dersindeki "${lesson.title}" konusunu bana sıfırdan, sezgisel mantığı ve temel yapıtaşlarıyla anlatır mısın? Anlatımın ardından sınavda en sık sorulan kalıptan 1 çözümlü örnek göster ve pekiştirmem için bana 1 kısa soru sor.`;
    renderMathIn(body);
  }

  function getWizardTopics(lesson) {
    if (Array.isArray(lesson.troubleshooter) && lesson.troubleshooter.length > 0) {
      return lesson.troubleshooter;
    }
    const registry = window.STUDYHUB_WIZARDS || {};
    if (registry[lesson.id]) return registry[lesson.id];
    if (window.MAT203_WIZARD && window.MAT203_WIZARD[lesson.id]) {
      return window.MAT203_WIZARD[lesson.id];
    }
    return [];
  }

  function buildWizardPrompt(lesson, topicObj, issueObj, mode) {
    const baseTopic = topicObj ? topicObj.topic : lesson.title;
    const baseIssue = issueObj ? issueObj.q : (wizardState.customText || lesson.title);

    if (mode === 'explain' && issueObj && issueObj.aiPrompt) {
      return issueObj.aiPrompt;
    }
    if (mode === 'quiz') {
      return `"${currentCourse.title}" dersindeki "${baseTopic}" konusunda özellikle "${baseIssue}" kısmında takıldım. Bana konuyu pekiştirecek kolaydan zora 3 kısa alıştırma sorusu sor; ama cevapları hemen verme, ben yanıtladıkça tek tek kontrol edip yanlışımı açıkla.`;
    }
    if (mode === 'trap') {
      return `"${currentCourse.title}" final sınavında "${baseTopic}" ("${baseIssue}") konusunda öğrencilerin en sık yaptığı 3 işlem veya kavram hatasını somut örneklerle göster ve her biri için 10 saniyelik hızlı sağlama yöntemi ver.`;
    }
    return `"${currentCourse.title}" dersindeki "${baseTopic}" konusunda "${baseIssue}" noktasını tam oturtamadım. Bana bunu en temel yapıtaşlarından başlayarak, sezgisel mantığı ve adım adım somut bir sayısal örnekle anlatır mısın?`;
  }

  function renderWizard(lesson, topics) {
    const box = $('wizardContainer');
    if (!box) return;

    // Step 0: Pick atomic building block ("Nerede takıldın?")
    if (wizardState.step === 0) {
      box.innerHTML = `
        <div class="wizard-top">
          <span class="wizard-crumb">Adım 1 / 3 · Teşhis</span>
        </div>
        <h3 class="wizard-question">Bu derste tam olarak nerede takıldın?</h3>
        <p class="wizard-sub">Konuyu yapıtaşlarına ayırdık. Aklına yatmayan parçayı seç, tek tek çözelim.</p>
        <div class="wizard-options" id="wizardTopicList"></div>
      `;

      const list = box.querySelector('#wizardTopicList');
      topics.forEach((t, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wizard-option';
        btn.innerHTML = `
          <div>
            <span class="wizard-option-title">${t.topic}</span>
            <span class="wizard-option-desc">${t.desc || ''}</span>
          </div>
          <span class="wizard-arrow">→</span>
        `;
        btn.addEventListener('click', () => {
          wizardState = { step: 1, topicIdx: idx, issueIdx: null, aiMode: 'explain', customText: '' };
          renderWizard(lesson, topics);
        });
        list.appendChild(btn);
      });

      // Always offer custom question AI prompt builder
      const customBtn = document.createElement('button');
      customBtn.type = 'button';
      customBtn.className = 'wizard-option';
      customBtn.innerHTML = `
        <div>
          <span class="wizard-option-title">Farklı bir noktada takıldım (Özel AI Promptu Oluştur)</span>
          <span class="wizard-option-desc">Kendi takıldığın yeri yaz, kişisel yapay zekana sorman için nokta atışı prompt hazırlayalım.</span>
        </div>
        <span class="wizard-arrow">→</span>
      `;
      customBtn.addEventListener('click', () => {
        wizardState = { step: 3, topicIdx: null, issueIdx: null, aiMode: 'explain', customText: '' };
        renderWizard(lesson, topics);
      });
      list.appendChild(customBtn);
      return;
    }

    // Step 1: Pick exact sub-issue ("Sorun tam olarak ne?")
    if (wizardState.step === 1 && topics[wizardState.topicIdx]) {
      const topicObj = topics[wizardState.topicIdx];
      box.innerHTML = `
        <div class="wizard-top">
          <span class="wizard-crumb">Adım 2 / 3 · ${topicObj.topic}</span>
          <button type="button" class="btn btn-outline btn-sm" id="wizardBackBtn">← Geri</button>
        </div>
        <h3 class="wizard-question">"${topicObj.topic}" kısmında sorun tam olarak ne?</h3>
        <p class="wizard-sub">Sana en yakın seçeneğe tıkla; sadece o noktayı detaya inerek açalım.</p>
        <div class="wizard-options" id="wizardIssueList"></div>
      `;

      box.querySelector('#wizardBackBtn').addEventListener('click', () => {
        wizardState.step = 0;
        renderWizard(lesson, topics);
      });

      const list = box.querySelector('#wizardIssueList');
      topicObj.issues.forEach((iss, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wizard-option';
        btn.innerHTML = `
          <span class="wizard-option-title">${iss.q}</span>
          <span class="wizard-arrow">→</span>
        `;
        btn.addEventListener('click', () => {
          wizardState.step = 2;
          wizardState.issueIdx = idx;
          wizardState.aiMode = 'explain';
          renderWizard(lesson, topics);
        });
        list.appendChild(btn);
      });
      return;
    }

    // Step 2: Deep Focused Explanation + Ready AI Prompts
    if (wizardState.step === 2 && topics[wizardState.topicIdx]) {
      const topicObj = topics[wizardState.topicIdx];
      const issueObj = topicObj.issues[wizardState.issueIdx];
      const promptText = buildWizardPrompt(lesson, topicObj, issueObj, wizardState.aiMode);

      box.innerHTML = `
        <div class="wizard-top">
          <span class="wizard-crumb">Adım 3 / 3 · ${topicObj.topic}</span>
          <button type="button" class="btn btn-outline btn-sm" id="wizardBackBtn">← Sorunlara Dön</button>
        </div>
        <h3 class="wizard-question">${issueObj.q}</h3>
        <div class="wizard-answer">${issueObj.answer}</div>

        <div class="wizard-ai-panel">
          <div class="wizard-ai-header">
            <strong>Hâlâ tam oturmadı mı? Kişisel yapay zekana direkt sor:</strong>
            <button type="button" class="btn btn-primary btn-sm" id="wizardCopyPromptBtn">Promptu Kopyala</button>
          </div>
          <div class="wizard-ai-modes">
            <button type="button" class="speed-pill${wizardState.aiMode === 'explain' ? ' active' : ''}" data-aimode="explain">Derin Anlatım</button>
            <button type="button" class="speed-pill${wizardState.aiMode === 'quiz' ? ' active' : ''}" data-aimode="quiz">Beni Test Et</button>
            <button type="button" class="speed-pill${wizardState.aiMode === 'trap' ? ' active' : ''}" data-aimode="trap">Sınav Tuzakları</button>
          </div>
          <textarea class="wizard-prompt-text" id="wizardPromptArea" rows="3" readonly></textarea>
        </div>

        <div class="wizard-footer">
          <button type="button" class="btn btn-outline btn-sm" id="wizardRestartBtn">Başka bir yere bak</button>
          <button type="button" class="btn btn-success btn-sm" id="wizardSolvedBtn">✓ Şimdi oturdu</button>
        </div>
      `;

      box.querySelector('#wizardPromptArea').value = promptText;
      renderMathIn(box);

      box.querySelector('#wizardBackBtn').addEventListener('click', () => {
        wizardState.step = 1;
        renderWizard(lesson, topics);
      });
      box.querySelector('#wizardRestartBtn').addEventListener('click', () => {
        wizardState = { step: 0, topicIdx: null, issueIdx: null, aiMode: 'explain', customText: '' };
        renderWizard(lesson, topics);
      });
      box.querySelector('#wizardSolvedBtn').addEventListener('click', () => {
        wizardState = { step: 0, topicIdx: null, issueIdx: null, aiMode: 'explain', customText: '' };
        renderWizard(lesson, topics);
        switchContentTab('overview');
      });
      box.querySelectorAll('[data-aimode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wizardState.aiMode = btn.dataset.aimode;
          renderWizard(lesson, topics);
        });
      });
      box.querySelector('#wizardCopyPromptBtn').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(box.querySelector('#wizardPromptArea').value);
          const b = box.querySelector('#wizardCopyPromptBtn');
          b.textContent = '✓ Kopyalandı!';
          setTimeout(() => (b.textContent = 'Promptu Kopyala'), 1600);
        } catch (_) {}
      });
      return;
    }

    // Step 3: Custom question prompt builder
    if (wizardState.step === 3) {
      box.innerHTML = `
        <div class="wizard-top">
          <span class="wizard-crumb">Özel AI Prompt Oluşturucu</span>
          <button type="button" class="btn btn-outline btn-sm" id="wizardBackBtn">← Geri</button>
        </div>
        <h3 class="wizard-question">Tam olarak neyi anlamadığını kısaca yaz:</h3>
        <p class="wizard-sub">Yazdığın ifadeyi "${lesson.title}" bağlamıyla birleştirip doğrudan yapay zekaya yapıştırabileceğin profesyonel bir soruya dönüştürelim.</p>
        <textarea class="wizard-prompt-text" id="wizardCustomInput" rows="2" placeholder="Örn: 3x3 matriste köşegenleştirirken iki aynı özdeğer gelince ne yapacağımı karıştırdım..."></textarea>
        <div class="wizard-ai-panel" style="margin-top:12px;">
          <div class="wizard-ai-header">
            <strong>Hazır Prompt:</strong>
            <button type="button" class="btn btn-primary btn-sm" id="wizardCopyCustomBtn">Promptu Kopyala</button>
          </div>
          <textarea class="wizard-prompt-text" id="wizardCustomOutput" rows="3" readonly></textarea>
        </div>
      `;

      const inp = box.querySelector('#wizardCustomInput');
      const out = box.querySelector('#wizardCustomOutput');
      const updateOut = () => {
        wizardState.customText = inp.value.trim();
        out.value = buildWizardPrompt(lesson, null, null, 'explain');
      };
      inp.value = wizardState.customText || '';
      updateOut();
      inp.addEventListener('input', updateOut);

      box.querySelector('#wizardBackBtn').addEventListener('click', () => {
        wizardState.step = 0;
        renderWizard(lesson, topics);
      });
      box.querySelector('#wizardCopyCustomBtn').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(out.value);
          const b = box.querySelector('#wizardCopyCustomBtn');
          b.textContent = '✓ Kopyalandı!';
          setTimeout(() => (b.textContent = 'Promptu Kopyala'), 1600);
        } catch (_) {}
      });
    }
  }

  function seekVideoTo(sec) {
    const currentVid = activeVideoList[activeVideoIndex];
    if (!currentVid) return;
    const startSec = Math.max(0, Math.floor(Number(sec) || 0));
    activeTimestampSec = startSec;

    const iframe = $('ytPlayer');
    const targetUrl = `https://www.youtube-nocookie.com/embed/${currentVid.id}?rel=0&modestbranding=1&start=${startSec}&autoplay=1&enablejsapi=1`;
    if (iframe.src === targetUrl) {
      // Force rewind when clicking the same chapter timestamp again
      iframe.src = '';
      setTimeout(() => {
        iframe.src = targetUrl;
      }, 25);
    } else {
      iframe.src = targetUrl;
    }

    const extYt = $('ytOpenExternalLink');
    if (extYt) {
      extYt.href = `https://www.youtube.com/watch?v=${currentVid.id}&t=${startSec}s`;
    }

    document.querySelectorAll('#videoChaptersList .chapter-item').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.sec) === startSec);
    });

    const tc = $('theaterCard');
    if (tc) {
      const rect = tc.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.45) {
        tc.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function renderVideoChapters(vid) {
    const wrap = $('videoChapters');
    const listEl = $('videoChaptersList');
    const countEl = $('videoChaptersCount');
    const toggleBtn = $('toggleChaptersBtn');
    if (!wrap || !listEl) return;

    const chapters = getVideoTimestamps(vid);
    if (!chapters.length) {
      wrap.classList.add('hidden');
      listEl.innerHTML = '';
      return;
    }

    wrap.classList.remove('hidden');
    wrap.classList.toggle('collapsed', chaptersCollapsed);
    if (toggleBtn) {
      toggleBtn.textContent = chaptersCollapsed ? 'Göster' : 'Gizle';
      toggleBtn.setAttribute('aria-expanded', String(!chaptersCollapsed));
    }
    countEl.textContent = `${chapters.length} bölüm`;

    listEl.innerHTML = '';
    chapters.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chapter-item${activeTimestampSec === ch.t ? ' active' : ''}`;
      btn.dataset.sec = String(ch.t);
      btn.title = `${formatTimestamp(ch.t)} — ${ch.label}`;
      btn.innerHTML = `
        <span class="chapter-time">${formatTimestamp(ch.t)}</span>
        <span class="chapter-label">${ch.label}</span>
      `;
      btn.addEventListener('click', () => seekVideoTo(ch.t));
      listEl.appendChild(btn);
    });
  }

  function renderVideoTheater(lesson) {
    const extEl = $('videoExternalActions');
    const practiceListEl = $('practiceVideoList');
    const currentVid = activeVideoList[activeVideoIndex];
    const theaterCard = $('theaterCard');

    const practiceEntries = activeVideoList
      .map((vid, idx) => ({ vid, idx }))
      .filter((item) => item.vid.type === 'practice');
    $('tabPracticeCount').textContent = practiceEntries.length;
    const practiceTabBtn = $('tabPracticeBtn');
    if (practiceTabBtn) {
      practiceTabBtn.classList.toggle('hidden', activeVideoList.length === 0);
    }

    if (!currentVid) {
      theaterCard.classList.add('hidden');
      $('ytPlayer').src = '';
      renderVideoChapters(null);
    } else {
      theaterCard.classList.remove('hidden');

      // External & Sequential Sub-Video Actions
      extEl.innerHTML = '';
      if (activeLectureCount > 1 && activeVideoIndex < activeLectureCount) {
        if (activeVideoIndex > 0) {
          const prevVidBtn = document.createElement('button');
          prevVidBtn.type = 'button';
          prevVidBtn.className = 'btn btn-outline btn-sm';
          prevVidBtn.textContent = '← Önceki Video';
          prevVidBtn.addEventListener('click', () => {
            activeVideoIndex -= 1;
            activeTimestampSec = null;
            activeSummaryTab = String(activeVideoIndex);
            getCourseState().lastVideoIndex = activeVideoIndex;
            StudyStorage.saveState(state);
            renderVideoTheater(lesson);
            renderLessonSummaryArea(lesson);
            updateCompleteButtonUI();
            updateFooterNavUI();
            renderCurriculum();
          });
          extEl.appendChild(prevVidBtn);
        }
        if (activeVideoIndex < activeLectureCount - 1) {
          const nextVidBtn = document.createElement('button');
          nextVidBtn.type = 'button';
          nextVidBtn.className = 'btn btn-primary btn-sm';
          nextVidBtn.textContent = 'Sıradaki Video →';
          nextVidBtn.addEventListener('click', () => {
            toggleSubVideoWatched(currentVid.id, true, lesson.id);
            activeVideoIndex += 1;
            activeTimestampSec = null;
            activeSummaryTab = String(activeVideoIndex);
            getCourseState().lastVideoIndex = activeVideoIndex;
            StudyStorage.saveState(state);
            renderVideoTheater(lesson);
            renderLessonSummaryArea(lesson);
            updateCompleteButtonUI();
            updateFooterNavUI();
            renderCurriculum();
          });
          extEl.appendChild(nextVidBtn);
        }
      } else if (activeVideoIndex >= activeLectureCount && activeLectureCount > 0) {
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'btn btn-outline-primary btn-sm';
        backBtn.textContent = '← Derse Dön';
        backBtn.addEventListener('click', () => {
          activeVideoIndex = 0;
          activeTimestampSec = null;
          activeSummaryTab = '0';
          renderVideoTheater(lesson);
          renderLessonSummaryArea(lesson);
          updateCompleteButtonUI();
          updateFooterNavUI();
          renderCurriculum();
        });
        extEl.appendChild(backBtn);
      }

      if (lesson.externalSpecialLink) {
        const a = document.createElement('a');
        a.href = lesson.externalSpecialLink.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.className = 'btn btn-outline-primary btn-sm';
        a.textContent = lesson.externalSpecialLink.label;
        extEl.appendChild(a);
      }
      const ytBtn = document.createElement('a');
      ytBtn.id = 'ytOpenExternalLink';
      ytBtn.href = activeTimestampSec !== null
        ? `https://www.youtube.com/watch?v=${currentVid.id}&t=${activeTimestampSec}s`
        : `https://www.youtube.com/watch?v=${currentVid.id}`;
      ytBtn.target = '_blank';
      ytBtn.rel = 'noopener';
      ytBtn.className = 'btn btn-outline btn-sm';
      ytBtn.textContent = "YouTube'da Aç ↗";
      extEl.appendChild(ytBtn);

      // Update iframe player
      const iframe = $('ytPlayer');
      const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVid.id}?rel=0&modestbranding=1&enablejsapi=1`;
      if (!iframe.src.startsWith(`https://www.youtube-nocookie.com/embed/${currentVid.id}`)) {
        iframe.src = embedUrl;
      }
      const typePill = $('activeVideoType');
      if (currentVid.type === 'practice') {
        typePill.textContent = 'Soru Çözümü';
        typePill.className = 'video-kind is-practice';
      } else if (activeLectureCount > 1) {
        typePill.textContent = `${activeVideoIndex + 1}/${activeLectureCount} · ${currentVid.roleLabel || 'Konu Anlatımı'}`;
        typePill.className = 'video-kind';
      } else {
        typePill.textContent = 'Konu Anlatımı';
        typePill.className = 'video-kind';
      }
      $('activeVideoTitle').textContent = currentVid.title;
      $('activeVideoDuration').textContent = currentVid.duration || '';

      renderVideoChapters(currentVid);
    }

    // Populate "Soru Videoları" tab list (dedicated to practice videos; prerequisite/continuation lectures live in sidebar watch-order)
    practiceListEl.innerHTML = '';
    if (practiceEntries.length === 0) {
      const hintExtra = activeLectureCount > 1
        ? ' Bu konunun ön bilgi ve devam videoları sol menüdeki ana başlığın altında izleme sırasıyla yer alır.'
        : '';
      practiceListEl.innerHTML = `<div class="video-row"><span class="muted">Bu ders için ayrı soru çözüm videosu eklenmemiş; konu anlatımı içinde örnekler yer alır.${hintExtra}</span></div>`;
    } else {
      practiceEntries.forEach(({ vid, idx }) => {
        const row = document.createElement('div');
        row.className = `video-row${idx === activeVideoIndex ? ' playing' : ''}`;
        row.innerHTML = `
          <div class="video-row-left">
            <span class="play-icon">${idx === activeVideoIndex ? '❚❚' : '▶'}</span>
            <div>
              <div class="video-row-title">${vid.title}</div>
              <div class="video-row-meta">Soru Çözüm Videosu${vid.duration ? ` · ${vid.duration}` : ''}</div>
            </div>
          </div>
          <span class="res-tag">${idx === activeVideoIndex ? 'Oynatılıyor' : 'İzle'}</span>
        `;
        row.addEventListener('click', () => {
          activeVideoIndex = idx;
          activeTimestampSec = null;
          renderVideoTheater(lesson);
          updateCompleteButtonUI();
          updateFooterNavUI();
          renderCurriculum();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        practiceListEl.appendChild(row);
      });
    }
  }

  function isOnMultiSubVideo() {
    return activeLectureCount > 1 && activeVideoIndex < activeLectureCount && Boolean(activeVideoList[activeVideoIndex]);
  }

  function updateCompleteButtonUI() {
    const btn = $('toggleCompleteBtn');
    if (isOnMultiSubVideo()) {
      const curVid = activeVideoList[activeVideoIndex];
      const watched = isSubVideoWatched(curVid.id, activeLessonId);
      btn.className = watched ? 'btn btn-success' : 'btn btn-outline-primary';
      $('toggleCompleteIcon').textContent = watched ? '✓' : '○';
      $('toggleCompleteText').textContent = watched
        ? `Video Tamamlandı (${activeVideoIndex + 1}/${activeLectureCount})`
        : `Bu Videoyu Tamamla (${activeVideoIndex + 1}/${activeLectureCount})`;
      return;
    }
    const done = isCompleted(activeLessonId);
    btn.className = done ? 'btn btn-success' : 'btn btn-outline-primary';
    $('toggleCompleteIcon').textContent = done ? '✓' : '○';
    $('toggleCompleteText').textContent = done ? 'Tamamlandı' : 'Tamamlandı İşaretle';
  }

  function updateFooterNavUI() {
    const idx = flatLessons.findIndex((l) => l.id === activeLessonId);
    const hasPrevLesson = idx > 0;
    const hasNextLesson = idx < flatLessons.length - 1;
    const inSub = isOnMultiSubVideo();
    const hasPrevSub = inSub && activeVideoIndex > 0;
    const hasNextSub = inSub && activeVideoIndex < activeLectureCount - 1;

    $('bottomPrevBtn').disabled = !(hasPrevSub || hasPrevLesson);
    $('bottomPrevBtn').textContent = hasPrevSub ? '← Önceki Video' : '← Önceki Ders';

    $('nextLessonBtn').disabled = !(hasNextSub || hasNextLesson);
    $('nextLessonBtn').textContent = hasNextSub ? 'Sonraki Video →' : 'Sonraki Ders →';

    if (hasNextSub) {
      $('completeAndNextBtn').textContent = 'Tamamla ve Sıradaki Videoya Geç →';
    } else if (hasNextLesson) {
      $('completeAndNextBtn').textContent = 'Tamamla ve İlerle →';
    } else {
      $('completeAndNextBtn').textContent = '✓ Rotayı Tamamla';
    }
  }

  function navigateLesson(delta) {
    const idx = flatLessons.findIndex((l) => l.id === activeLessonId);
    const target = flatLessons[idx + delta];
    if (target) selectLesson(target.id);
  }

  function handleStepPrev() {
    if (isOnMultiSubVideo() && activeVideoIndex > 0) {
      selectLesson(activeLessonId, activeVideoIndex - 1);
      return;
    }
    const idx = flatLessons.findIndex((l) => l.id === activeLessonId);
    const prevLesson = flatLessons[idx - 1];
    if (!prevLesson) return;
    const { lectureSeq } = buildLessonVideos(prevLesson);
    selectLesson(prevLesson.id, lectureSeq.length > 1 ? lectureSeq.length - 1 : 0);
  }

  function handleStepNext() {
    if (isOnMultiSubVideo() && activeVideoIndex < activeLectureCount - 1) {
      selectLesson(activeLessonId, activeVideoIndex + 1);
      return;
    }
    navigateLesson(1);
  }

  function handleCompleteAndNext() {
    if (isOnMultiSubVideo()) {
      const curVid = activeVideoList[activeVideoIndex];
      toggleSubVideoWatched(curVid.id, true, activeLessonId);
      if (activeVideoIndex < activeLectureCount - 1) {
        selectLesson(activeLessonId, activeVideoIndex + 1);
        return;
      }
      // Last sub-video in sequence: if any earlier sub-video is still unwatched, jump there; otherwise advance to next lesson
      const lesson = getLessonById(activeLessonId);
      if (lesson) {
        const { lectureSeq } = buildLessonVideos(lesson);
        const remainingIdx = lectureSeq.findIndex((v) => !isSubVideoWatched(v.id, lesson.id));
        if (remainingIdx >= 0) {
          selectLesson(activeLessonId, remainingIdx);
          return;
        }
      }
      navigateLesson(1);
      return;
    }
    toggleLessonComplete(activeLessonId, true);
    navigateLesson(1);
  }

  function renderCourseModal() {
    const grid = $('courseGrid');
    grid.innerHTML = '';

    getAllCourses().forEach((c) => {
      const cs = StudyStorage.ensureCourse(state, c.id);
      const total = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      const done = (cs.completed || []).length;
      const pct = total ? Math.round((done / total) * 100) : 0;

      const card = document.createElement('div');
      card.className = `course-card${c.id === currentCourse.id ? ' active-course' : ''}`;
      card.innerHTML = `
        <div class="course-card-top">
          <strong style="color:var(--primary)">${c.code}</strong>
          <span class="res-tag">%${pct} (${done}/${total})</span>
        </div>
        <h3>${c.title}</h3>
        <p>${c.description}</p>
        <div class="course-card-actions">
          <button class="btn btn-outline btn-sm export-course-btn">Dışa Aktar</button>
          ${c.isCustom ? '<button class="btn btn-danger-outline btn-sm delete-course-btn">Sil</button>' : '<span class="res-tag">Yerleşik</span>'}
        </div>
      `;

      card.querySelector('.export-course-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        downloadCoursePackage(c);
      });

      const delBtn = card.querySelector('.delete-course-btn');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!confirm(`"${c.title}" özel ders paketi silinsin mi?`)) return;
          StudyStorage.deleteCustomCourse(state, c.id);
          syncCustomCourseRegistries();
          if (currentCourse.id === c.id) {
            loadCourse(getAllCourses()[0].id);
          }
          renderCourseModal();
        });
      }

      card.addEventListener('click', () => {
        loadCourse(c.id);
        $('courseModal').classList.add('hidden');
      });
      grid.appendChild(card);
    });

    (window.STUDYHUB_UPCOMING || []).forEach((u) => {
      const card = document.createElement('div');
      card.className = 'course-card coming-soon';
      card.innerHTML = `
        <div class="course-card-top">
          <strong>${u.code}</strong>
          <span class="res-tag">Modüler Yuva</span>
        </div>
        <h3>${u.title}</h3>
        <p>${u.description}</p>
      `;
      grid.appendChild(card);
    });
  }

  function openPackageStudio(tab = 'import') {
    $('courseModal').classList.add('hidden');
    $('packageModal').classList.remove('hidden');
    $('aiPromptPreview').textContent = AI_PROMPT_TEXT;
    $('importFeedback').classList.add('hidden');
    switchPackageTab(tab);
    renderExportCourseList();
  }

  function switchPackageTab(tab) {
    document.querySelectorAll('.pkg-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pkgtab === tab);
    });
    $('pkgPanelImport').classList.toggle('hidden', tab !== 'import');
    $('pkgPanelSchema').classList.toggle('hidden', tab !== 'schema');
    $('pkgPanelExport').classList.toggle('hidden', tab !== 'export');
  }

  function renderExportCourseList() {
    const list = $('exportCourseList');
    list.innerHTML = '';
    getAllCourses().forEach((c) => {
      const total = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      const row = document.createElement('div');
      row.className = 'export-row';
      row.innerHTML = `
        <div>
          <strong>${c.title}</strong>
          <small>${c.modules.length} modül • ${total} ders ${c.isCustom ? '• Özel Paket' : '• Yerleşik'}</small>
        </div>
        <button class="btn btn-outline btn-sm">.json İndir</button>
      `;
      row.querySelector('button').addEventListener('click', () => {
        downloadCoursePackage(c);
      });
      list.appendChild(row);
    });
  }

  function showImportFeedback(type, msg) {
    const box = $('importFeedback');
    box.className = `feedback-box ${type}`;
    box.textContent = msg;
    box.classList.remove('hidden');
  }

  function handleImportCourseJson(rawText) {
    if (!rawText || !rawText.trim()) {
      showImportFeedback('error', 'Lütfen bir JSON dosyası seçin veya JSON içeriğini yapıştırın.');
      return;
    }
    let parsed;
    try {
      // Strip optional markdown code fences if pasted straight from an AI chat
      const cleaned = rawText.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showImportFeedback('error', `JSON sözdizimi hatası: ${err.message}`);
      return;
    }

    const result = StudyStorage.normalizeCoursePackage(parsed);
    if (!result.ok) {
      showImportFeedback('error', `Şema hatası: ${result.error}`);
      return;
    }

    const saveRes = StudyStorage.upsertCustomCourse(state, result.course);
    syncCustomCourseRegistries();

    const lessonCount = result.course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const extras = [];
    if (result.course.story) extras.push('Adım Adım Simülatör');
    if (result.course.exam) extras.push('Final Provası');
    const summaryTxt = `${lessonCount} ders${extras.length ? ' · ' + extras.join(' · ') : ''}`;
    const actionTxt = saveRes.replaced ? 'güncellendi' : 'eklendi';

    if (!saveRes.saved) {
      showImportFeedback('error', `Tarayıcı hafızası dolu olduğu için "${result.course.title}" kaydedilemedi. Eski tahta çizimlerini veya kullanılmayan özel dersleri silip tekrar dene.`);
      return;
    }

    showImportFeedback('success', `✓ "${result.course.title}" ${actionTxt}! (${summaryTxt}) Derse geçiliyor...`);
    renderExportCourseList();
    setTimeout(() => {
      $('packageModal').classList.add('hidden');
      $('importCourseTextarea').value = '';
      loadCourse(result.course.id);
    }, 700);
  }

  function flashSaved() {
    // Auto-save runs silently in background
  }

  function closeMobileSidebar() {
    $('sidebar').classList.remove('open');
    $('sidebarBackdrop').classList.remove('open');
  }

  function setFocusMode(enabled) {
    document.body.classList.toggle('focus-mode', enabled);
    $('focusFloatingBar').classList.toggle('hidden', !enabled);
    if (enabled) closeMobileSidebar();
  }

  function toggleSidebar() {
    if (window.innerWidth <= 960) {
      $('sidebar').classList.toggle('open');
      $('sidebarBackdrop').classList.toggle('open');
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  }

  function bindGlobalEvents() {
    // Theme toggle
    $('themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Sidebar toggle (desktop collapse + mobile drawer)
    $('sidebarToggle').addEventListener('click', toggleSidebar);
    $('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Whiteboard toggle (Topbar button & W shortcut)
    const wbBtn = $('whiteboardToggleBtn');
    if (wbBtn && window.StudyWhiteboard) {
      wbBtn.addEventListener('click', () => StudyWhiteboard.toggle());
    }

    // Focus Mode (hides both topbar and sidebar)
    $('focusToggleBtn').addEventListener('click', () => {
      setFocusMode(!document.body.classList.contains('focus-mode'));
    });
    $('exitFocusBtn').addEventListener('click', () => setFocusMode(false));

    // Keyboard shortcuts: W = Whiteboard, F = Focus Mode, S = Sidebar toggle, Esc = Exit Focus Mode
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'textarea' || tag === 'input') return;
      if (e.key === 'Escape' && document.body.classList.contains('focus-mode') && !(window.StudyWhiteboard && StudyWhiteboard.isOpen())) {
        setFocusMode(false);
      } else if (e.key.toLowerCase() === 'w' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (window.StudyWhiteboard) StudyWhiteboard.toggle();
      } else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setFocusMode(!document.body.classList.contains('focus-mode'));
      } else if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!document.body.classList.contains('focus-mode')) toggleSidebar();
      }
    });

    // Filter chips
    document.querySelectorAll('.filter-btn').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        sidebarFilter = chip.dataset.filter;
        renderCurriculum();
      });
    });

    // Content Tabs
    document.querySelectorAll('.ctab').forEach((btn) => {
      btn.addEventListener('click', () => switchContentTab(btn.dataset.ctab));
    });
    $('openWizardFromOverview').addEventListener('click', () => switchContentTab('wizard'));
    $('copyReadingPromptBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText($('readingPromptArea').value);
        const b = $('copyReadingPromptBtn');
        b.textContent = '✓ Kopyalandı!';
        setTimeout(() => (b.textContent = 'Promptu Kopyala'), 1600);
      } catch (_) {}
    });

    // Lesson & sub-video navigation & completion
    $('toggleCompleteBtn').addEventListener('click', () => {
      if (isOnMultiSubVideo()) {
        toggleSubVideoWatched(activeVideoList[activeVideoIndex].id, null, activeLessonId);
      } else {
        toggleLessonComplete(activeLessonId);
      }
    });
    $('bottomPrevBtn').addEventListener('click', handleStepPrev);
    $('nextLessonBtn').addEventListener('click', handleStepNext);
    $('completeAndNextBtn').addEventListener('click', handleCompleteAndNext);

    // Auto-save lesson notes
    $('lessonNotes').addEventListener('input', (e) => {
      $('noteStatus').textContent = 'Kaydediliyor...';
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(() => {
        const cs = getCourseState();
        cs.notes = cs.notes || {};
        cs.notes[activeLessonId] = e.target.value;
        StudyStorage.saveState(state);
        $('noteStatus').textContent = '✓ Kaydedildi';
        flashSaved();
      }, 350);
    });

    // Course Switcher Modal
    $('courseSwitcherBtn').addEventListener('click', () => {
      renderCourseModal();
      $('courseModal').classList.remove('hidden');
    });
    $('brandHomeBtn').addEventListener('click', (e) => {
      e.preventDefault();
      if (isHomeMenuOpen) closeHomeMenu();
      else openHomeMenu();
    });
    if ($('homeResumeBtn')) {
      $('homeResumeBtn').addEventListener('click', () => closeHomeMenu());
    }
    if ($('homeOpenStudioBtn')) {
      $('homeOpenStudioBtn').addEventListener('click', () => openPackageStudio('import'));
    }
    $('closeCourseModal').addEventListener('click', () => $('courseModal').classList.add('hidden'));
    $('courseModal').addEventListener('click', (e) => {
      if (e.target.id === 'courseModal') $('courseModal').classList.add('hidden');
    });

    // Course Package Studio Modal
    $('openPackageStudioBtn').addEventListener('click', () => openPackageStudio('import'));
    $('closePackageModal').addEventListener('click', () => $('packageModal').classList.add('hidden'));
    $('packageModal').addEventListener('click', (e) => {
      if (e.target.id === 'packageModal') $('packageModal').classList.add('hidden');
    });
    document.querySelectorAll('.pkg-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchPackageTab(btn.dataset.pkgtab));
    });
    $('importCourseFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        $('importCourseTextarea').value = reader.result;
        handleImportCourseJson(reader.result);
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    $('importCourseSubmitBtn').addEventListener('click', () => {
      handleImportCourseJson($('importCourseTextarea').value);
    });
    $('copyAiPromptBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(AI_PROMPT_TEXT);
        const btn = $('copyAiPromptBtn');
        const old = btn.textContent;
        btn.textContent = '✓ Kopyalandı!';
        setTimeout(() => (btn.textContent = old), 1800);
      } catch (_) {
        alert('Kopyalama başarısız; aşağıdaki kutudan manuel kopyalayabilirsin.');
      }
    });
    $('downloadSchemaBtn').addEventListener('click', () => {
      downloadJsonFile(AI_SCHEMA_TEMPLATE, 'studyhub-ders-semasi.json');
    });

    // Backup Modal
    $('backupBtn').addEventListener('click', () => $('backupModal').classList.remove('hidden'));
    $('closeBackupModal').addEventListener('click', () => $('backupModal').classList.add('hidden'));
    $('backupModal').addEventListener('click', (e) => {
      if (e.target.id === 'backupModal') $('backupModal').classList.add('hidden');
    });

    $('exportProgressBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `studyhub-yedek-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    $('importProgressInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          state = imported;
          StudyStorage.saveState(state);
          syncCustomCourseRegistries();
          loadCourse(state.activeCourseId || 'mat203');
          $('backupModal').classList.add('hidden');
        } catch (_) {
          alert('Geçersiz yedek dosyası.');
        }
      };
      reader.readAsText(file);
    });

    $('resetProgressBtn').addEventListener('click', () => {
      if (!confirm(`${currentCourse.code} dersindeki tüm ilerleme işaretleri sıfırlansın mı?`)) return;
      const cs = getCourseState();
      cs.completed = [];
      cs.watchedSubVideos = [];
      StudyStorage.saveState(state);
      renderCurriculum();
      updateProgressUI();
      updateCompleteButtonUI();
      $('backupModal').classList.add('hidden');
    });

    // Video Chapters Collapse Toggle
    const toggleChaptersBtn = $('toggleChaptersBtn');
    if (toggleChaptersBtn) {
      toggleChaptersBtn.addEventListener('click', () => {
        chaptersCollapsed = !chaptersCollapsed;
        const wrap = $('videoChapters');
        wrap.classList.toggle('collapsed', chaptersCollapsed);
        toggleChaptersBtn.textContent = chaptersCollapsed ? 'Göster' : 'Gizle';
        toggleChaptersBtn.setAttribute('aria-expanded', String(!chaptersCollapsed));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
