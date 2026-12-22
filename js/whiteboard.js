/**
 * StudyHub Interactive Whiteboard (Temiz Tahta)
 * - Smooth Pointer Events pen (mouse, touch, stylus) + Eraser + Undo/Redo
 * - Scrollable paper (+ Sayfa Uzat) with Plain / Dotted / Grid backgrounds
 * - Canvas Lock Mode ("Sadece Tahta") for clean surface with external overlay tools
 * - Split-screen (read question on left, solve on right) & Fullscreen toggle
 * - Auto-saves compact vector strokes per lesson in localStorage
 */
window.StudyWhiteboard = (() => {
  const WB_LS_KEY = 'studyhub_whiteboard_v1';
  const BASE_HEIGHT = 1600;
  const EXTEND_STEP = 900;

  let isOpen = false;
  let isFullscreen = false;
  let isLockedMode = false;
  let paperStyle = 'grid'; // 'plain' | 'dots' | 'grid'
  let activeTool = 'pen'; // 'pen' | 'eraser'
  let penColor = '#111827';
  const PEN_SIZES = { sm: 1.8, md: 2.8, lg: 5 };
  let penSizeKey = 'md';
  let eraserSize = 28;

  let currentKey = 'global';
  let allBoards = {};
  let strokes = [];
  let redoStack = [];
  let canvasHeight = BASE_HEIGHT;

  let drawing = false;
  let currentStroke = null;

  // DOM refs
  let drawerEl, scrollEl, canvasEl, ctx, titleEl, toolbarEl, eraserCursorEl;

  function loadAll() {
    try {
      const raw = localStorage.getItem(WB_LS_KEY);
      if (raw) allBoards = JSON.parse(raw) || {};
    } catch (_) {
      allBoards = {};
    }
  }

  function persistCurrent() {
    try {
      if (strokes.length === 0 && canvasHeight === BASE_HEIGHT) {
        delete allBoards[currentKey];
      } else {
        allBoards[currentKey] = {
          h: canvasHeight,
          s: strokes
        };
      }
      localStorage.setItem(WB_LS_KEY, JSON.stringify(allBoards));
    } catch (_) {
      // Ignore quota exceeded
    }
  }

  function setLesson(lessonId, lessonTitle) {
    if (currentKey && drawerEl) persistCurrent();
    currentKey = lessonId || 'global';
    const saved = allBoards[currentKey];
    strokes = saved && Array.isArray(saved.s) ? saved.s : [];
    canvasHeight = saved && saved.h ? Math.max(BASE_HEIGHT, saved.h) : BASE_HEIGHT;
    redoStack = [];
    if (titleEl) {
      titleEl.textContent = lessonTitle ? `Tahta · ${lessonTitle}` : 'Temiz Tahta';
    }
    if (isOpen) {
      resizeCanvas();
      redraw();
    }
  }

  function open(fullscreen = false) {
    isOpen = true;
    if (fullscreen) isFullscreen = true;
    drawerEl.classList.remove('hidden');
    drawerEl.classList.toggle('wb-fullscreen', isFullscreen);
    document.body.classList.add('wb-open');
    document.body.classList.toggle('wb-full-open', isFullscreen);
    requestAnimationFrame(() => {
      resizeCanvas();
      redraw();
    });
  }

  function close() {
    if (!isOpen) return;
    persistCurrent();
    isOpen = false;
    drawerEl.classList.add('hidden');
    document.body.classList.remove('wb-open', 'wb-full-open');
  }

  function toggle() {
    if (isOpen) close();
    else open(false);
  }

  function toggleFullscreen() {
    isFullscreen = !isFullscreen;
    drawerEl.classList.toggle('wb-fullscreen', isFullscreen);
    document.body.classList.toggle('wb-full-open', isFullscreen);
    const btn = document.getElementById('wbFullscreenBtn');
    if (btn) btn.textContent = isFullscreen ? 'Yarım Ekran' : 'Tam Ekran';
    requestAnimationFrame(() => {
      resizeCanvas();
      redraw();
    });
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
      ctx.lineWidth = st.w || 22;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = st.c || '#111827';
      ctx.lineWidth = st.w || 2.5;
    }

    const pts = st.p;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0][0], pts[0][1], (st.w || 2.5) / 2, 0, Math.PI * 2);
      ctx.fillStyle = st.t === 'eraser' ? 'rgba(0,0,0,1)' : (st.c || '#111827');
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
    if (!drawing || !currentStroke || isLockedMode) return;
    e.preventDefault();
    const pt = getPoint(e);
    const prev = currentStroke.p[currentStroke.p.length - 1];
    const dx = pt[0] - prev[0];
    const dy = pt[1] - prev[1];
    if (dx * dx + dy * dy < 2.25) return; // Keep vector data crisp & compact
    currentStroke.p.push(pt);
    redraw();
    drawStroke(currentStroke);
  }

  function onPointerUp(e) {
    if (!drawing || !currentStroke) return;
    drawing = false;
    try { canvasEl.releasePointerCapture(e.pointerId); } catch (_) {}
    strokes.push(currentStroke);
    currentStroke = null;
    persistCurrent();
  }

  function undo() {
    if (strokes.length === 0) return;
    redoStack.push(strokes.pop());
    redraw();
    persistCurrent();
  }

  function redo() {
    if (redoStack.length === 0) return;
    strokes.push(redoStack.pop());
    redraw();
    persistCurrent();
  }

  function clearBoard() {
    if (strokes.length === 0) return;
    if (!confirm('Bu dersin tahtası tamamen temizlensin mi?')) return;
    strokes = [];
    redoStack = [];
    redraw();
    persistCurrent();
  }

  function extendPage() {
    canvasHeight += EXTEND_STEP;
    resizeCanvas();
    redraw();
    persistCurrent();
    scrollEl.scrollBy({ top: 320, behavior: 'smooth' });
  }

  function init() {
    loadAll();
    drawerEl = document.getElementById('whiteboardDrawer');
    scrollEl = document.getElementById('wbScrollArea');
    canvasEl = document.getElementById('wbCanvas');
    titleEl = document.getElementById('wbTitle');
    toolbarEl = document.getElementById('wbTools');
    eraserCursorEl = document.getElementById('wbEraserCursor');
    if (!drawerEl || !canvasEl) return;

    ctx = canvasEl.getContext('2d');
    setPaperStyle('grid');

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

    // Pointer listeners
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

    const penSizeGroup = document.getElementById('wbPenSizeGroup');
    const eraserSizeGroup = document.getElementById('wbEraserSizeGroup');
    const eraserRange = document.getElementById('wbEraserRange');
    const eraserVal = document.getElementById('wbEraserVal');

    function syncToolControls() {
      const isEraser = activeTool === 'eraser';
      penSizeGroup.classList.toggle('hidden', isEraser);
      eraserSizeGroup.classList.toggle('hidden', !isEraser);
      canvasEl.style.cursor = isEraser ? 'none' : 'crosshair';
      if (!isEraser && eraserCursorEl) eraserCursorEl.classList.add('hidden');
      drawerEl.querySelectorAll('[data-wbsize]').forEach((b) => {
        b.classList.toggle('active', b.dataset.wbsize === penSizeKey);
      });
    }

    // Tool selection
    drawerEl.querySelectorAll('[data-wbtool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTool = btn.dataset.wbtool;
        drawerEl.querySelectorAll('[data-wbtool]').forEach((b) => b.classList.toggle('active', b === btn));
        syncToolControls();
      });
    });

    // Color swatches
    drawerEl.querySelectorAll('[data-wbcolor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        penColor = btn.dataset.wbcolor;
        activeTool = 'pen';
        drawerEl.querySelectorAll('[data-wbcolor]').forEach((b) => b.classList.toggle('active', b === btn));
        drawerEl.querySelectorAll('[data-wbtool]').forEach((b) => b.classList.toggle('active', b.dataset.wbtool === 'pen'));
        syncToolControls();
      });
    });

    // Pen size buttons
    drawerEl.querySelectorAll('[data-wbsize]').forEach((btn) => {
      btn.addEventListener('click', () => {
        penSizeKey = btn.dataset.wbsize;
        syncToolControls();
      });
    });

    // Adjustable Eraser slider (8px - 180px)
    if (eraserRange) {
      eraserRange.addEventListener('input', (e) => {
        eraserSize = parseInt(e.target.value, 10) || 28;
        if (eraserVal) eraserVal.textContent = `${eraserSize}px`;
      });
    }

    // Paper background
    drawerEl.querySelectorAll('[data-wbpaper]').forEach((btn) => {
      btn.addEventListener('click', () => setPaperStyle(btn.dataset.wbpaper));
    });

    // Undo / Redo / Clear / Extend
    document.getElementById('wbUndoBtn').addEventListener('click', undo);
    document.getElementById('wbRedoBtn').addEventListener('click', redo);
    document.getElementById('wbClearBtn').addEventListener('click', clearBoard);
    document.getElementById('wbExtendBtn').addEventListener('click', extendPage);

    // Resize handling
    window.addEventListener('resize', () => {
      if (isOpen) {
        resizeCanvas();
        redraw();
      }
    });

    // Keyboard shortcuts when whiteboard is open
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
    isOpen: () => isOpen
  };
})();
