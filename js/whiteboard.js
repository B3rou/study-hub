/**
 * StudyHub Multi-Page Interactive Whiteboard (Temiz Tahta)
 * - Per-question pages (question rendered with KaTeX at top of each page) + "+ Boş Sayfa"
 * - Smooth Pointer Events pen + adjustable Eraser (8px-180px) with live circular cursor
 * - Split-screen & True Fullscreen (native browser fullscreen + full-viewport fallback)
 * - Canvas Lock Mode ("Sadece Tahta") for clean surface with external overlay tools
 * - Auto-saves compact vector strokes per lesson & page in localStorage
 */
window.StudyWhiteboard = (() => {
  const WB_LS_KEY = 'studyhub_whiteboard_v1';
  const BASE_HEIGHT = 1500;
  const EXTEND_STEP = 900;

  let isOpen = false;
  let isFullscreen = false;
  let isLockedMode = false;
  let isQuestionHidden = false;
  let paperStyle = 'grid'; // 'plain' | 'dots' | 'grid'
  let activeTool = 'pen'; // 'pen' | 'eraser' | 'hand'
  let penColor = '#111827';
  const PEN_SIZES = { sm: 1.8, md: 2.8, lg: 5 };
  let penSizeKey = 'md';
  let eraserSize = 28;
  let panning = false;
  let panStartY = 0;
  let panStartScroll = 0;

  let currentLessonId = 'global';
  let currentLessonTitle = 'Temiz Tahta';
  let pages = []; // [{ id, label, badge, questionHtml }]
  let activePageIdx = 0;

  let allBoards = {};
  let strokes = [];
  let redoStack = [];
  let canvasHeight = BASE_HEIGHT;

  let drawing = false;
  let currentStroke = null;
  let clearConfirmTimer = null;

  // DOM refs
  let drawerEl, scrollEl, canvasEl, ctx, titleEl, eraserCursorEl;
  let pageBarEl, pageLabelEl, pagePrevBtn, pageNextBtn, questionBannerEl, questionBodyEl, toggleQBtn;

  const PEN_PALETTE_LIGHT = {
    '#111827': '#111827',
    '#0056d2': '#0056d2',
    '#dc2626': '#dc2626',
    '#0e7c4d': '#0e7c4d'
  };
  const PEN_PALETTE_DARK = {
    '#111827': '#f1f5f9',
    '#0056d2': '#60a5fa',
    '#dc2626': '#f87171',
    '#0e7c4d': '#34d399'
  };

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function resolveStrokeColor(baseColor) {
    const map = isDarkTheme() ? PEN_PALETTE_DARK : PEN_PALETTE_LIGHT;
    return map[baseColor] || baseColor || (isDarkTheme() ? '#f1f5f9' : '#111827');
  }

  function syncSwatchColors() {
    if (!drawerEl) return;
    drawerEl.querySelectorAll('[data-wbcolor]').forEach((btn) => {
      const base = btn.dataset.wbcolor;
      btn.style.background = resolveStrokeColor(base);
    });
  }

  function onThemeChange() {
    syncSwatchColors();
    if (isOpen) redraw();
  }
  function loadAll() {
    try {
      const raw = localStorage.getItem(WB_LS_KEY);
      if (raw) allBoards = JSON.parse(raw) || {};
    } catch (_) {
      allBoards = {};
    }
  }

  function storageKeyForPage(pageIdx) {
    const pg = pages[pageIdx];
    if (!pg) return currentLessonId;
    return `${currentLessonId}::${pg.id}`;
  }

  function persistCurrentPage() {
    if (!pages[activePageIdx]) return;
    const key = storageKeyForPage(activePageIdx);
    try {
      if (strokes.length === 0 && canvasHeight === BASE_HEIGHT) {
        delete allBoards[key];
      } else {
        allBoards[key] = { h: canvasHeight, s: strokes };
      }
      localStorage.setItem(WB_LS_KEY, JSON.stringify(allBoards));
    } catch (_) {
      // Ignore quota exceeded
    }
  }

  function loadPageData(pageIdx) {
    activePageIdx = Math.max(0, Math.min(pageIdx, pages.length - 1));
    const key = storageKeyForPage(activePageIdx);
    // Backward compatibility: migrate legacy single-board strokes into page 0 if present
    let saved = allBoards[key];
    if (!saved && activePageIdx === 0 && allBoards[currentLessonId] && Array.isArray(allBoards[currentLessonId].s)) {
      saved = allBoards[currentLessonId];
    }
    strokes = saved && Array.isArray(saved.s) ? saved.s : [];
    canvasHeight = saved && saved.h ? Math.max(BASE_HEIGHT, saved.h) : BASE_HEIGHT;
    redoStack = [];
    renderPageHeader();
    if (isOpen) {
      resizeCanvas();
      redraw();
      scrollEl.scrollTop = 0;
    }
  }

  function renderMathSafe(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  }

  function renderPageHeader() {
    if (!pageLabelEl) return;
    const pg = pages[activePageIdx];
    const total = pages.length;
    pageLabelEl.textContent = pg ? `${pg.label} (${activePageIdx + 1} / ${total})` : `Sayfa 1 / 1`;
    if (pagePrevBtn) pagePrevBtn.disabled = activePageIdx <= 0;
    if (pageNextBtn) pageNextBtn.disabled = activePageIdx >= total - 1;

    if (questionBannerEl && questionBodyEl) {
      if (pg && pg.questionHtml) {
        questionBannerEl.classList.remove('hidden');
        questionBannerEl.classList.toggle('collapsed', isQuestionHidden);
        questionBodyEl.innerHTML = `<div class="wb-q-meta"><strong>${pg.label}</strong>${pg.badge ? ` <span class="wb-q-tag">${pg.badge}</span>` : ''}</div><div class="wb-q-stem">${pg.questionHtml}</div>`;
        if (toggleQBtn) toggleQBtn.textContent = isQuestionHidden ? 'Soruyu Göster' : 'Soruyu Gizle';
        renderMathSafe(questionBodyEl);
      } else {
        questionBannerEl.classList.add('hidden');
        questionBodyEl.innerHTML = '';
      }
    }
  }

  function setLesson(lessonId, lessonTitle, questionPages = []) {
    if (drawerEl && pages.length) persistCurrentPage();
    currentLessonId = lessonId || 'global';
    currentLessonTitle = lessonTitle || 'Temiz Tahta';

    const basePages = Array.isArray(questionPages) && questionPages.length > 0
      ? questionPages.map((q, i) => ({
          id: q.id || `q-${i + 1}`,
          label: q.label || `Soru ${i + 1}`,
          badge: q.badge || '',
          questionHtml: q.questionHtml || ''
        }))
      : [{ id: 'blank-1', label: 'Sayfa 1', badge: '', questionHtml: '' }];

    // Restore any extra blank pages saved for this lesson
    const extraMeta = allBoards[`${currentLessonId}::__extras`];
    if (Array.isArray(extraMeta)) {
      extraMeta.forEach((ep) => {
        if (!basePages.some((p) => p.id === ep.id)) basePages.push(ep);
      });
    }

    pages = basePages;
    activePageIdx = 0;
    if (titleEl) {
      titleEl.textContent = lessonTitle ? `Tahta · ${lessonTitle}` : 'Temiz Tahta';
    }
    loadPageData(0);
  }

  function goToPage(indexOrId) {
    persistCurrentPage();
    let idx = typeof indexOrId === 'number'
      ? indexOrId
      : pages.findIndex((p) => p.id === indexOrId);
    if (idx < 0) idx = 0;
    loadPageData(idx);
  }

  function addBlankPage() {
    persistCurrentPage();
    const extraCount = pages.filter((p) => p.id.startsWith('extra-')).length + 1;
    const newPage = {
      id: `extra-${Date.now()}-${extraCount}`,
      label: `Boş Sayfa ${extraCount}`,
      badge: 'Ek Kağıt',
      questionHtml: ''
    };
    pages.push(newPage);
    const extras = pages.filter((p) => p.id.startsWith('extra-'));
    try {
      allBoards[`${currentLessonId}::__extras`] = extras;
      localStorage.setItem(WB_LS_KEY, JSON.stringify(allBoards));
    } catch (_) {}
    loadPageData(pages.length - 1);
  }

  function open(fullscreen = false, pageIndexOrId = null) {
    isOpen = true;
    if (pageIndexOrId !== null && pageIndexOrId !== undefined) {
      goToPage(pageIndexOrId);
    }
    drawerEl.classList.remove('hidden');
    document.body.classList.add('wb-open');
    if (fullscreen && !isFullscreen) {
      setFullscreen(true);
    } else {
      drawerEl.classList.toggle('wb-fullscreen', isFullscreen);
      document.body.classList.toggle('wb-full-open', isFullscreen);
    }
    renderPageHeader();
    requestAnimationFrame(() => {
      resizeCanvas();
      redraw();
    });
  }

  function close() {
    if (!isOpen) return;
    persistCurrentPage();
    isOpen = false;
    isFullscreen = false;
    drawerEl.classList.add('hidden');
    drawerEl.classList.remove('wb-fullscreen');
    document.body.classList.remove('wb-open', 'wb-full-open');
    const fsBtn = document.getElementById('wbFullscreenBtn');
    if (fsBtn) fsBtn.textContent = 'Tam Ekran';
  }

  function toggle() {
    if (isOpen) close();
    else open(false);
  }

  function setFullscreen(enabled) {
    isFullscreen = enabled;
    drawerEl.classList.toggle('wb-fullscreen', isFullscreen);
    document.body.classList.toggle('wb-full-open', isFullscreen);
    const btn = document.getElementById('wbFullscreenBtn');
    if (btn) btn.textContent = isFullscreen ? 'Yarım Ekran' : 'Tam Ekran';

    requestAnimationFrame(() => {
      resizeCanvas();
      redraw();
    });
  }

  function toggleFullscreen() {
    setFullscreen(!isFullscreen);
  }

  function toggleLockMode() {
    isLockedMode = !isLockedMode;
    drawerEl.classList.toggle('wb-locked-mode', isLockedMode);
    const btn = document.getElementById('wbLockBtn');
    if (btn) {
      btn.classList.toggle('active', isLockedMode);
      btn.textContent = isLockedMode ? 'Çizim Kilitli' : 'Sadece Tahta';
    }
  }

  function setPaperStyle(style) {
    paperStyle = style;
    scrollEl.dataset.paper = style;
    drawerEl.querySelectorAll('[data-wbpaper]').forEach((b) => {
      b.classList.toggle('active', b.dataset.wbpaper === style);
    });
  }

  function resizeCanvas() {
    if (!canvasEl || !scrollEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssWidth = Math.max(320, scrollEl.clientWidth);
    const cssHeight = canvasHeight;

    canvasEl.style.width = `${cssWidth}px`;
    canvasEl.style.height = `${cssHeight}px`;
    canvasEl.width = Math.round(cssWidth * dpr);
    canvasEl.height = Math.round(cssHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }

  function drawStroke(st) {
    if (!st || !st.p || st.p.length === 0) return;
    ctx.save();
    if (st.t === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = st.w || 28;
    } else {
      const col = resolveStrokeColor(st.c || '#111827');
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = col;
      ctx.lineWidth = st.w || 2.8;
    }

    const pts = st.p;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0][0], pts[0][1], (st.w || 2.8) / 2, 0, Math.PI * 2);
      ctx.fillStyle = st.t === 'eraser' ? 'rgba(0,0,0,1)' : resolveStrokeColor(st.c || '#111827');
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const midX = (pts[i][0] + pts[i + 1][0]) / 2;
      const midY = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
    ctx.stroke();
    ctx.restore();
  }

  function redraw() {
    if (!ctx || !canvasEl) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    ctx.restore();
    for (let i = 0; i < strokes.length; i++) {
      drawStroke(strokes[i]);
    }
  }

  function getPoint(e) {
    const rect = canvasEl.getBoundingClientRect();
    return [
      Math.round((e.clientX - rect.left) * 10) / 10,
      Math.round((e.clientY - rect.top) * 10) / 10
    ];
  }

  function onPointerDown(e) {
    if (isLockedMode) return;
    if (activeTool === 'hand') {
      // Allow native touch scrolling on tablets; enable drag-panning for mouse & stylus
      if (e.pointerType === 'touch') return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      panning = true;
      panStartY = e.clientY;
      panStartScroll = scrollEl.scrollTop;
      canvasEl.style.cursor = 'grabbing';
      try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    canvasEl.setPointerCapture(e.pointerId);
    drawing = true;
    const pt = getPoint(e);
    currentStroke = {
      t: activeTool,
      c: penColor,
      w: activeTool === 'eraser' ? eraserSize : PEN_SIZES[penSizeKey],
      p: [pt]
    };
    redoStack = [];
    drawStroke(currentStroke);
  }

  function onPointerMove(e) {
    if (isLockedMode) return;
    if (panning && activeTool === 'hand') {
      e.preventDefault();
      const dy = e.clientY - panStartY;
      scrollEl.scrollTop = panStartScroll - dy;
      return;
    }
    if (!drawing || !currentStroke) return;
    e.preventDefault();
    const pt = getPoint(e);
    const prev = currentStroke.p[currentStroke.p.length - 1];
    const dx = pt[0] - prev[0];
    const dy = pt[1] - prev[1];
    if (dx * dx + dy * dy < 2.25) return;
    currentStroke.p.push(pt);
    redraw();
    drawStroke(currentStroke);
  }

  function onPointerUp(e) {
    if (panning) {
      panning = false;
      canvasEl.style.cursor = activeTool === 'hand' ? 'grab' : 'crosshair';
      try { canvasEl.releasePointerCapture(e.pointerId); } catch (_) {}
      return;
    }
    if (!drawing || !currentStroke) return;
    drawing = false;
    try { canvasEl.releasePointerCapture(e.pointerId); } catch (_) {}
    strokes.push(currentStroke);
    currentStroke = null;
    persistCurrentPage();
  }

  function undo() {
    if (strokes.length === 0) return;
    redoStack.push(strokes.pop());
    redraw();
    persistCurrentPage();
  }

  function redo() {
    if (redoStack.length === 0) return;
    strokes.push(redoStack.pop());
    redraw();
    persistCurrentPage();
  }

  function handleClearClick(btn) {
    if (strokes.length === 0) return;
    if (btn.dataset.confirming === '1') {
      clearTimeout(clearConfirmTimer);
      btn.dataset.confirming = '0';
      btn.textContent = 'Temizle';
      strokes = [];
      redoStack = [];
      redraw();
      persistCurrentPage();
      return;
    }
    btn.dataset.confirming = '1';
    btn.textContent = 'Emin misin?';
    clearConfirmTimer = setTimeout(() => {
      btn.dataset.confirming = '0';
      btn.textContent = 'Temizle';
    }, 3000);
  }

  function extendPage() {
    canvasHeight += EXTEND_STEP;
    resizeCanvas();
    redraw();
    persistCurrentPage();
    scrollEl.scrollBy({ top: 320, behavior: 'smooth' });
  }

  function init() {
    loadAll();
    drawerEl = document.getElementById('whiteboardDrawer');
    scrollEl = document.getElementById('wbScrollArea');
    canvasEl = document.getElementById('wbCanvas');
    titleEl = document.getElementById('wbTitle');
    eraserCursorEl = document.getElementById('wbEraserCursor');
    pageBarEl = document.getElementById('wbPageBar');
    pageLabelEl = document.getElementById('wbPageLabel');
    pagePrevBtn = document.getElementById('wbPrevPageBtn');
    pageNextBtn = document.getElementById('wbNextPageBtn');
    questionBannerEl = document.getElementById('wbQuestionBanner');
    questionBodyEl = document.getElementById('wbQuestionBody');
    toggleQBtn = document.getElementById('wbToggleQBtn');
    if (!drawerEl || !canvasEl) return;

    ctx = canvasEl.getContext('2d');
    setPaperStyle('grid');
    syncSwatchColors();

    function updateEraserCursor(e) {
      if (!eraserCursorEl) return;
      if (activeTool !== 'eraser' || isLockedMode) {
        eraserCursorEl.classList.add('hidden');
        return;
      }
      const pt = getPoint(e);
      eraserCursorEl.style.width = `${eraserSize}px`;
      eraserCursorEl.style.height = `${eraserSize}px`;
      eraserCursorEl.style.left = `${pt[0]}px`;
      eraserCursorEl.style.top = `${pt[1]}px`;
      eraserCursorEl.classList.remove('hidden');
    }

    canvasEl.addEventListener('pointerdown', (e) => {
      updateEraserCursor(e);
      onPointerDown(e);
    });
    canvasEl.addEventListener('pointermove', (e) => {
      updateEraserCursor(e);
      onPointerMove(e);
    });
    canvasEl.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointercancel', onPointerUp);
    canvasEl.addEventListener('pointerleave', () => {
      if (eraserCursorEl) eraserCursorEl.classList.add('hidden');
    });

    // Header actions
    document.getElementById('wbCloseBtn').addEventListener('click', close);
    document.getElementById('wbFullscreenBtn').addEventListener('click', toggleFullscreen);
    document.getElementById('wbLockBtn').addEventListener('click', toggleLockMode);

    // Draggable left-edge resize handle
    const resizeHandle = document.getElementById('wbResizeHandle');
    const savedWidth = allBoards.__wbWidth;
    if (savedWidth && typeof savedWidth === 'number') {
      const clamped = Math.max(340, Math.min(Math.round(window.innerWidth * 0.92), savedWidth));
      document.documentElement.style.setProperty('--wb-width', `${clamped}px`);
    }
    if (resizeHandle) {
      let resizing = false;
      resizeHandle.addEventListener('pointerdown', (e) => {
        if (isFullscreen) return;
        e.preventDefault();
        resizing = true;
        drawerEl.classList.add('wb-resizing');
        resizeHandle.setPointerCapture(e.pointerId);
      });
      resizeHandle.addEventListener('pointermove', (e) => {
        if (!resizing) return;
        const maxW = Math.round(window.innerWidth * 0.92);
        const newW = Math.max(340, Math.min(maxW, Math.round(window.innerWidth - e.clientX)));
        document.documentElement.style.setProperty('--wb-width', `${newW}px`);
        allBoards.__wbWidth = newW;
        resizeCanvas();
        redraw();
      });
      const stopResize = (e) => {
        if (!resizing) return;
        resizing = false;
        drawerEl.classList.remove('wb-resizing');
        try { resizeHandle.releasePointerCapture(e.pointerId); } catch (_) {}
        try { localStorage.setItem(WB_LS_KEY, JSON.stringify(allBoards)); } catch (_) {}
        resizeCanvas();
        redraw();
      };
      resizeHandle.addEventListener('pointerup', stopResize);
      resizeHandle.addEventListener('pointercancel', stopResize);
    }

    // Page navigation
    pagePrevBtn.addEventListener('click', () => {
      if (activePageIdx > 0) goToPage(activePageIdx - 1);
    });
    pageNextBtn.addEventListener('click', () => {
      if (activePageIdx < pages.length - 1) goToPage(activePageIdx + 1);
    });
    document.getElementById('wbAddPageBtn').addEventListener('click', addBlankPage);
    toggleQBtn.addEventListener('click', () => {
      isQuestionHidden = !isQuestionHidden;
      renderPageHeader();
    });

    const penSizeGroup = document.getElementById('wbPenSizeGroup');
    const eraserSizeGroup = document.getElementById('wbEraserSizeGroup');
    const eraserRange = document.getElementById('wbEraserRange');
    const eraserVal = document.getElementById('wbEraserVal');

    function syncToolControls() {
      const isEraser = activeTool === 'eraser';
      const isHand = activeTool === 'hand';
      penSizeGroup.classList.toggle('hidden', isEraser || isHand);
      eraserSizeGroup.classList.toggle('hidden', !isEraser);
      canvasEl.style.touchAction = isHand ? 'pan-y' : 'none';
      canvasEl.style.cursor = isHand ? 'grab' : (isEraser ? 'none' : 'crosshair');
      if (!isEraser && eraserCursorEl) eraserCursorEl.classList.add('hidden');
      drawerEl.querySelectorAll('[data-wbsize]').forEach((b) => {
        b.classList.toggle('active', b.dataset.wbsize === penSizeKey);
      });
    }

    drawerEl.querySelectorAll('[data-wbtool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.wbtool;
        drawerEl.querySelectorAll('[data-wbtool]').forEach((b) => b.classList.toggle('active', b === btn));
        syncToolControls();
      });
    });

    drawerEl.querySelectorAll('[data-wbcolor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        penColor = btn.dataset.wbcolor;
        activeTool = 'pen';
        drawerEl.querySelectorAll('[data-wbcolor]').forEach((b) => b.classList.toggle('active', b === btn));
        drawerEl.querySelectorAll('[data-wbtool]').forEach((b) => b.classList.toggle('active', b.dataset.wbtool === 'pen'));
        syncToolControls();
      });
    });

    drawerEl.querySelectorAll('[data-wbsize]').forEach((btn) => {
      btn.addEventListener('click', () => {
        penSizeKey = btn.dataset.wbsize;
        syncToolControls();
      });
    });

    if (eraserRange) {
      eraserRange.addEventListener('input', (e) => {
        eraserSize = parseInt(e.target.value, 10) || 28;
        if (eraserVal) eraserVal.textContent = `${eraserSize}px`;
      });
    }

    drawerEl.querySelectorAll('[data-wbpaper]').forEach((btn) => {
      btn.addEventListener('click', () => setPaperStyle(btn.dataset.wbpaper));
    });

    document.getElementById('wbUndoBtn').addEventListener('click', undo);
    document.getElementById('wbRedoBtn').addEventListener('click', redo);
    const clearBtn = document.getElementById('wbClearBtn');
    clearBtn.addEventListener('click', () => handleClearClick(clearBtn));
    document.getElementById('wbExtendBtn').addEventListener('click', extendPage);

    window.addEventListener('resize', () => {
      if (isOpen) {
        resizeCanvas();
        redraw();
      }
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'textarea' || tag === 'input') return;
      if (isOpen && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (isOpen && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      } else if (isOpen && e.key === 'Escape') {
        close();
      }
    });
  }

  return {
    init,
    setLesson,
    open,
    close,
    toggle,
    goToPage,
    onThemeChange,
    isOpen: () => isOpen
  };
})();
