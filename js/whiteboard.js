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
  let toastTimer = null;
  let lastTap = { time: 0, x: 0, y: 0, addedStroke: false };
  let touchGesture = { maxFingers: 0, startTime: 0, moved: false, lastY: 0 };
  let activeDownTime = 0;
  let activeDownPt = null;

  // DOM refs
  let drawerEl, scrollEl, canvasEl, ctx, titleEl, eraserCursorEl, toastEl;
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

  function showToast(msg, duration = 900) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, duration);
  }

  function onPointerDown(e) {
    if (isLockedMode) return;
    if (touchGesture.maxFingers >= 2) return;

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

    // Support hardware stylus eraser / side barrel button (button 5 or buttons bitmask 32)
    const isStylusEraser = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32) !== 0);
    if (!isStylusEraser && e.button !== 0 && e.pointerType === 'mouse') return;

    e.preventDefault();
    try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
    drawing = true;
    activeDownTime = Date.now();
    const pt = getPoint(e);
    activeDownPt = pt;
    const toolForStroke = isStylusEraser ? 'eraser' : activeTool;

    currentStroke = {
      t: toolForStroke,
      c: penColor,
      w: toolForStroke === 'eraser' ? eraserSize : PEN_SIZES[penSizeKey],
      p: [pt]
    };
    redoStack = [];
    drawStroke(currentStroke);
  }

  function onPointerMove(e) {
    if (isLockedMode) return;
    if (touchGesture.maxFingers >= 2) return;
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

    const now = Date.now();
    const tapDur = now - activeDownTime;
    const isTinyTap = currentStroke.p.length <= 2 && tapDur < 190;

    // Quick double-tap in place toggles Pen <-> Eraser (tablet/touch friendly)
    if (isTinyTap && e.pointerType !== 'mouse' && activeDownPt) {
      const dist = Math.hypot(activeDownPt[0] - lastTap.x, activeDownPt[1] - lastTap.y);
      if (now - lastTap.time < 300 && dist < 24) {
        // Cancel current stray dot + remove previous stray tap dot if one was added
        currentStroke = null;
        if (lastTap.addedStroke && strokes.length > 0) {
          strokes.pop();
        }
        lastTap = { time: 0, x: 0, y: 0, addedStroke: false };
        redraw();
        persistCurrentPage();
        selectTool(activeTool === 'eraser' ? 'pen' : 'eraser', true);
        return;
      }
      strokes.push(currentStroke);
      currentStroke = null;
      lastTap = { time: now, x: activeDownPt[0], y: activeDownPt[1], addedStroke: true };
      persistCurrentPage();
      return;
    }

    lastTap = { time: 0, x: 0, y: 0, addedStroke: false };
    strokes.push(currentStroke);
    currentStroke = null;
    persistCurrentPage();
  }

  function undo(notify = false) {
    if (strokes.length === 0) return;
    redoStack.push(strokes.pop());
    redraw();
    persistCurrentPage();
    if (notify) showToast('↶ Geri Alındı');
  }

  function redo(notify = false) {
    if (redoStack.length === 0) return;
    strokes.push(redoStack.pop());
    redraw();
    persistCurrentPage();
    if (notify) showToast('↷ İleri Alındı');
  }

  let selectTool = () => {};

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

  function htmlToCleanMathText(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html.replace(/<br\s*\/?>/gi, '\n');
    return (tmp.textContent || tmp.innerText || '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{2,}/g, '\n')
      .trim();
  }

  function wrapCanvasLines(c, text, maxWidth) {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    paragraphs.forEach((para) => {
      const words = para.split(' ');
      let current = '';
      words.forEach((word) => {
        const test = current ? `${current} ${word}` : word;
        if (c.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      });
      if (current) lines.push(current);
    });
    return lines;
  }

  function renderStrokesToContext(targetCtx, strokeList, offsetX, offsetY, scale = 1) {
    targetCtx.save();
    targetCtx.scale(scale, scale);
    targetCtx.translate(offsetX, offsetY);
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';

    for (let sIdx = 0; sIdx < strokeList.length; sIdx++) {
      const st = strokeList[sIdx];
      if (!st || !st.p || st.p.length === 0) continue;
      targetCtx.save();
      if (st.t === 'eraser') {
        targetCtx.globalCompositeOperation = 'source-over';
        targetCtx.strokeStyle = '#ffffff';
        targetCtx.lineWidth = st.w || 28;
      } else {
        // Always export crisp high-contrast ink on pure white for maximum AI readability
        const col = PEN_PALETTE_LIGHT[st.c] || st.c || '#111827';
        targetCtx.globalCompositeOperation = 'source-over';
        targetCtx.strokeStyle = col;
        targetCtx.lineWidth = st.w || 2.8;
      }

      const pts = st.p;
      targetCtx.beginPath();
      if (pts.length === 1) {
        targetCtx.arc(pts[0][0], pts[0][1], (st.w || 2.8) / 2, 0, Math.PI * 2);
        targetCtx.fillStyle = st.t === 'eraser' ? '#ffffff' : (PEN_PALETTE_LIGHT[st.c] || st.c || '#111827');
        targetCtx.fill();
        targetCtx.restore();
        continue;
      }
      targetCtx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i][0] + pts[i + 1][0]) / 2;
        const midY = (pts[i][1] + pts[i + 1][1]) / 2;
        targetCtx.quadraticCurveTo(pts[i][0], pts[i][1], midX, midY);
      }
      const last = pts[pts.length - 1];
      targetCtx.lineTo(last[0], last[1]);
      targetCtx.stroke();
      targetCtx.restore();
    }
    targetCtx.restore();
  }

  function buildFullCaptureCanvas() {
    const pg = pages[activePageIdx];
    const hasStrokes = strokes.some((s) => s.t !== 'eraser' && s.p && s.p.length > 0);
    if (!hasStrokes) return null;

    // Compute full bounding box across all strokes (including scrolled/extended areas)
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    strokes.forEach((st) => {
      if (!st.p) return;
      st.p.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      });
    });

    const boardPad = 40;
    const drawW = Math.max(920, Math.ceil(maxX - Math.min(0, minX) + boardPad * 2));
    const drawMinY = Math.max(0, Math.floor(minY - boardPad));
    const drawH = Math.max(360, Math.ceil(maxY - drawMinY + boardPad * 2));

    // Measure dedicated non-overlapping top header band (Prompt + Question)
    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');
    const padX = 28;
    const textMaxW = drawW - padX * 2;

    const promptText =
      'GÖREV: Aşağıdaki soruyu ve öğrencinin el yazısı çözümünü adım adım kontrol et. Çözüm doğruysa onayla; yanlışsa tam olarak hangi adımda hata yapıldığını açıkla ve doğru çözümü göster.';
    const cleanQ = pg && pg.questionHtml ? htmlToCleanMathText(pg.questionHtml) : '';

    mCtx.font = '600 15px "Source Sans 3", "Segoe UI", sans-serif';
    const promptLines = wrapCanvasLines(mCtx, promptText, textMaxW);

    mCtx.font = '500 15px "JetBrains Mono", Consolas, monospace';
    const qLines = cleanQ ? wrapCanvasLines(mCtx, `SORU (${pg.label}): ${cleanQ}`, textMaxW) : [];

    const lineH = 22;
    let headerH = 24 + 24 + promptLines.length * lineH + 14;
    if (qLines.length > 0) {
      headerH += qLines.length * lineH + 18;
    }
    headerH += 14; // Bottom breathing room before divider

    const totalH = headerH + drawH;
    const out = document.createElement('canvas');
    out.width = drawW;
    out.height = totalH;
    const oCtx = out.getContext('2d');

    // 1. Pure white background for entire image
    oCtx.fillStyle = '#ffffff';
    oCtx.fillRect(0, 0, drawW, totalH);

    // 2. Dedicated top header band (strictly ABOVE the drawing — zero overlap)
    oCtx.fillStyle = '#f5f8fc';
    oCtx.fillRect(0, 0, drawW, headerH);

    let y = 26;
    oCtx.fillStyle = '#0056d2';
    oCtx.font = '700 14px "Source Sans 3", "Segoe UI", sans-serif';
    oCtx.fillText(`StudyHub · ${currentLessonTitle} · ${pg ? pg.label : 'Çözüm'}`, padX, y);
    y += 24;

    oCtx.fillStyle = '#1f2937';
    oCtx.font = '600 15px "Source Sans 3", "Segoe UI", sans-serif';
    promptLines.forEach((line) => {
      oCtx.fillText(line, padX, y);
      y += lineH;
    });

    if (qLines.length > 0) {
      y += 10;
      oCtx.fillStyle = '#0f172a';
      oCtx.font = '500 15px "JetBrains Mono", Consolas, monospace';
      qLines.forEach((line) => {
        oCtx.fillText(line, padX, y);
        y += lineH;
      });
    }

    // Crisp divider separating Question/Prompt from Student Solution
    oCtx.strokeStyle = '#cbd5e1';
    oCtx.lineWidth = 2;
    oCtx.beginPath();
    oCtx.moveTo(0, headerH - 1);
    oCtx.lineTo(drawW, headerH - 1);
    oCtx.stroke();

    // 3. Draw full whiteboard solution strictly BELOW headerH (zero overlap!)
    const offsetX = minX < 0 ? -minX + boardPad : 0;
    const offsetY = headerH - drawMinY;
    renderStrokesToContext(oCtx, strokes, offsetX, offsetY, 1);

    return out;
  }

  let lastExportBlob = null;
  let lastExportDataUrl = '';
  let lastPromptText = '';

  function setAiModalStatus(type, msg) {
    const el = document.getElementById('wbAiStatus');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      return;
    }
    el.className = `feedback-box ${type}`;
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function tryWriteBlobToClipboard(blob) {
    if (!blob || !navigator.clipboard || !window.ClipboardItem) {
      return Promise.resolve(false);
    }
    return navigator.clipboard
      .write([new ClipboardItem({ 'image/png': blob })])
      .then(() => true)
      .catch(() => false);
  }

  function copyBoardForAI() {
    const modal = document.getElementById('wbAiModal');
    const previewWrap = document.getElementById('wbAiPreviewWrap');
    const previewImg = document.getElementById('wbAiPreviewImg');
    const copyImgBtn = document.getElementById('wbAiCopyImgBtn');
    const dlBtn = document.getElementById('wbAiDownloadBtn');
    const pg = pages[activePageIdx];

    const cleanQ = pg && pg.questionHtml ? htmlToCleanMathText(pg.questionHtml) : '';
    lastPromptText = cleanQ
      ? `Aşağıdaki soruyu ve çözümümü adım adım kontrol et. Doğruysa onayla; yanlışsa hangi adımda hata yaptığımı göster.\n\nSORU (${pg.label}): ${cleanQ}`
      : `Aşağıdaki el yazısı çözümümü adım adım kontrol et. Doğruysa onayla; yanlışsa hangi adımda hata yaptığımı göster.`;

    const outCanvas = buildFullCaptureCanvas();
    if (!outCanvas) {
      lastExportBlob = null;
      lastExportDataUrl = '';
      previewWrap.classList.add('hidden');
      copyImgBtn.classList.add('hidden');
      dlBtn.classList.add('hidden');
      setAiModalStatus(
        'error',
        'Tahtada henüz dahili kalemle yazılmış bir çizim yok. Önce tahtanın Kalem aracıyla çözümünü yaz; istersen şimdilik sadece soru promptunu kopyalayabilirsin.'
      );
      modal.classList.remove('hidden');
      return;
    }

    previewWrap.classList.remove('hidden');
    copyImgBtn.classList.remove('hidden');
    dlBtn.classList.remove('hidden');

    lastExportDataUrl = outCanvas.toDataURL('image/png');
    previewImg.src = lastExportDataUrl;
    modal.classList.remove('hidden');
    setAiModalStatus('success', 'Görsel hazırlandı! Panoya kopyalanıyor...');

    // Keep ClipboardItem created synchronously inside the click handler using a Blob Promise
    const blobPromise = new Promise((resolve) => {
      outCanvas.toBlob((b) => {
        lastExportBlob = b;
        resolve(b);
      }, 'image/png');
    });

    if (navigator.clipboard && window.ClipboardItem) {
      navigator.clipboard
        .write([new ClipboardItem({ 'image/png': blobPromise })])
        .then(() => {
          setAiModalStatus(
            'success',
            '✓ Görsel panoya otomatik kopyalandı! Şimdi AI sohbetini açıp Ctrl+V + Enter yapabilirsin.'
          );
        })
        .catch(() => {
          setAiModalStatus(
            'error',
            'Tarayıcı otomatik kopyalamayı engelledi. Aşağıdaki "Görseli Panoya Kopyala" butonuna bas, görsele sağ tıklayıp "Resmi Kopyala" de veya PNG olarak indir.'
          );
        });
    } else {
      blobPromise.then(() => {
        setAiModalStatus(
          'error',
          'Bu tarayıcı tek tık görsel panosunu desteklemiyor. Görsele sağ tıklayıp "Resmi Kopyala" diyebilir veya "PNG Olarak İndir" butonunu kullanabilirsin.'
        );
      });
    }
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
    toastEl = document.getElementById('wbToast');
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

    // Multi-touch tablet gestures:
    // - 2-finger quick tap -> Undo
    // - 3-finger quick tap -> Redo
    // - 2-finger vertical drag -> Smooth page scroll without leaving Pen mode
    canvasEl.addEventListener('touchstart', (e) => {
      if (isLockedMode) return;
      const count = e.touches.length;
      if (count >= 2) {
        // Cancel any accidental 1-finger stroke that just started
        if (drawing) {
          drawing = false;
          currentStroke = null;
          redraw();
        }
        touchGesture.maxFingers = Math.max(touchGesture.maxFingers, count);
        if (!touchGesture.startTime) touchGesture.startTime = Date.now();
        touchGesture.moved = false;
        touchGesture.lastY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      }
    }, { passive: true });

    canvasEl.addEventListener('touchmove', (e) => {
      if (isLockedMode || e.touches.length < 2 || touchGesture.maxFingers < 2) return;
      const avgY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      const dy = avgY - touchGesture.lastY;
      if (Math.abs(dy) > 3) {
        touchGesture.moved = true;
        scrollEl.scrollTop -= dy;
        touchGesture.lastY = avgY;
      }
    }, { passive: true });

    canvasEl.addEventListener('touchend', (e) => {
      if (touchGesture.maxFingers >= 2 && e.touches.length === 0) {
        const dur = Date.now() - touchGesture.startTime;
        if (!touchGesture.moved && dur < 320) {
          if (touchGesture.maxFingers === 2) undo(true);
          else if (touchGesture.maxFingers >= 3) redo(true);
        }
        touchGesture = { maxFingers: 0, startTime: 0, moved: false, lastY: 0 };
      }
    }, { passive: true });

    // Header actions
    document.getElementById('wbAiCheckBtn').addEventListener('click', copyBoardForAI);
    document.getElementById('wbCloseBtn').addEventListener('click', close);

    // AI Solution Check Modal actions
    const aiModal = document.getElementById('wbAiModal');
    const closeAiBtn = document.getElementById('closeWbAiModal');
    if (aiModal && closeAiBtn) {
      closeAiBtn.addEventListener('click', () => aiModal.classList.add('hidden'));
      aiModal.addEventListener('click', (e) => {
        if (e.target.id === 'wbAiModal') aiModal.classList.add('hidden');
      });
    }
    const aiCopyImgBtn = document.getElementById('wbAiCopyImgBtn');
    if (aiCopyImgBtn) {
      aiCopyImgBtn.addEventListener('click', async () => {
        if (!lastExportBlob) return;
        const ok = await tryWriteBlobToClipboard(lastExportBlob);
        if (ok) {
          setAiModalStatus('success', '✓ Görsel panoya kopyalandı! AI sohbetine Ctrl+V + Enter yap.');
        } else {
          setAiModalStatus('error', 'Panoya doğrudan yazılamadı — aşağıdaki görsele sağ tıklayıp "Resmi Kopyala" de veya PNG indir.');
        }
      });
    }
    const aiDlBtn = document.getElementById('wbAiDownloadBtn');
    if (aiDlBtn) {
      aiDlBtn.addEventListener('click', () => {
        if (!lastExportDataUrl) return;
        const a = document.createElement('a');
        a.href = lastExportDataUrl;
        a.download = `studyhub-cozum-${activePageIdx + 1}.png`;
        a.click();
        setAiModalStatus('success', '✓ PNG dosyası indirildi; AI sohbetine sürükleyip bırakabilirsin.');
      });
    }
    const aiCopyTextBtn = document.getElementById('wbAiCopyTextBtn');
    if (aiCopyTextBtn) {
      aiCopyTextBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(lastPromptText);
          setAiModalStatus('success', '✓ Soru promptu metin olarak panoya kopyalandı!');
        } catch (_) {
          setAiModalStatus('error', 'Metin kopyalanamadı.');
        }
      });
    }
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

    selectTool = (toolName, notify = false) => {
      activeTool = toolName;
      drawerEl.querySelectorAll('[data-wbtool]').forEach((b) => {
        b.classList.toggle('active', b.dataset.wbtool === activeTool);
      });
      syncToolControls();
      if (notify) {
        const labels = { pen: 'Kalem', eraser: 'Silgi', hand: 'El (Kaydır)' };
        showToast(labels[activeTool] || activeTool);
      }
    };

    drawerEl.querySelectorAll('[data-wbtool]').forEach((btn) => {
      btn.addEventListener('click', () => selectTool(btn.dataset.wbtool, false));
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
      if (!isOpen) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo(true);
        else undo(true);
      } else if ((e.ctrlKey || e.metaKey) && k === 'y') {
        e.preventDefault();
        redo(true);
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (k === 'p' || k === 'b') selectTool('pen', true);
        else if (k === 'e') selectTool('eraser', true);
        else if (k === 'h') selectTool('hand', true);
        else if (e.key === 'Escape') close();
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
