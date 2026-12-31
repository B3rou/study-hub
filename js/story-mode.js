/**
 * StudyHub Story Mode ("Animasyonlu Anlatım")
 * Sahne sahne akan, ok animasyonlu, daktilo efektli ve ADIM ADIM İNTERAKTİF SİMÜLASYON motoru.
 * Her görsel kendi ◀ Önceki Adım / Sonraki Adım ▶ / ▶ Otomatik kontrolleriyle kontrol edilir.
 */
window.StudyStory = (() => {
  let hooks = null;
  let isOpen = false;
  let activeStory = null;
  let chapterIdx = 0;
  let sceneIdx = 0;
  let typingTimer = null;
  let bulletTimers = [];
  let isTyping = false;
  let currentFullLead = '';
  let speedMode = 'normal'; // 'normal' (14ms), 'fast' (5ms), 'instant' (0ms)
  let keepPseudoOpen = false;
  let parseMode = (() => {
    try { return localStorage.getItem('studyhub_story_parse_mode') === '1'; } catch (_) { return false; }
  })();

  function setParseMode(on) {
    parseMode = Boolean(on);
    try {
      if (parseMode) localStorage.setItem('studyhub_story_parse_mode', '1');
      else localStorage.removeItem('studyhub_story_parse_mode');
    } catch (_) {}
  }

  // Interactive Simulation Controller State
  let simState = {
    steps: [],
    idx: 0,
    renderFn: null,
    autoTimer: null
  };

  // Interactive Collapsible Formula Sheet Dock State
  let dockState = {
    open: true,
    userToggled: false,
    sheetId: null,
    activeZoneId: null,
    lastChapterIdx: -1
  };

  const $ = (id) => document.getElementById(id);

  function saveStoryPosition(courseId, ch, sc) {
    if (!courseId) return;
    try {
      localStorage.setItem(`studyhub_story_pos_${courseId}`, JSON.stringify({ ch, sc }));
    } catch (_) {}
  }

  function loadStoryPosition(courseId) {
    if (!courseId) return null;
    try {
      const raw = localStorage.getItem(`studyhub_story_pos_${courseId}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Number.isInteger(parsed.ch) && Number.isInteger(parsed.sc)) {
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function setStoryOpenFlag(courseIdOrNull) {
    try {
      if (courseIdOrNull) localStorage.setItem('studyhub_story_open', courseIdOrNull);
      else localStorage.removeItem('studyhub_story_open');
    } catch (_) {}
  }

  function getSavedOpenCourseId() {
    try {
      return localStorage.getItem('studyhub_story_open') || null;
    } catch (_) {
      return null;
    }
  }

  function stopSimAuto() {
    if (simState.autoTimer) {
      clearInterval(simState.autoTimer);
      simState.autoTimer = null;
    }
    const autoBtn = $('storySimAutoBtn');
    if (autoBtn) {
      autoBtn.classList.remove('is-playing');
      autoBtn.textContent = 'Otomatik';
    }
  }

  function clearAllTimers() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    bulletTimers.forEach((t) => clearTimeout(t));
    bulletTimers = [];
    stopSimAuto();
    isTyping = false;
  }

  function getStoryForCourse(courseId) {
    const reg = window.STUDYHUB_STORIES || {};
    return reg[courseId] || null;
  }

  function hasStory(courseId) {
    return Boolean(getStoryForCourse(courseId));
  }

  function getLaunchLabel(courseId) {
    const story = getStoryForCourse(courseId);
    return (story && story.launchLabel) ? story.launchLabel : 'Animasyonlu Anlatım';
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    } catch (_) {
      // Ignore KaTeX edge errors
    }
  }

  function init(appHooks) {
    hooks = appHooks;
    const overlay = $('storyModeView');
    if (!overlay) return;

    $('storyExitBtn')?.addEventListener('click', close);
    $('storyPrevBtn')?.addEventListener('click', prevStep);
    $('storyNextBtn')?.addEventListener('click', nextStep);
    $('storySheetToggleBtn')?.addEventListener('click', () => {
      dockState.userToggled = true;
      dockState.open = !dockState.open;
      renderSheetDock();
    });
    $('storySheetCloseBtn')?.addEventListener('click', () => {
      dockState.userToggled = true;
      dockState.open = false;
      renderSheetDock();
    });
    $('storyChapterSelect')?.addEventListener('change', (e) => {
      if (!activeStory) return;
      const idx = Number(e.target.value);
      if (Number.isNaN(idx) || idx < 0 || idx >= activeStory.chapters.length) return;
      chapterIdx = idx;
      sceneIdx = 0;
      const ch = activeStory.chapters[chapterIdx];
      if (hooks && hooks.syncLessonQuietly) hooks.syncLessonQuietly(ch.lessonId);
      renderChapterRail();
      renderScene(false);
    });

    // Interactive simulation controls
    $('storySimPrevBtn')?.addEventListener('click', () => {
      stopSimAuto();
      goSimStep(simState.idx - 1);
    });
    $('storySimNextBtn')?.addEventListener('click', () => {
      stopSimAuto();
      goSimStep(simState.idx + 1);
    });
    $('storySimAutoBtn')?.addEventListener('click', toggleSimAuto);
    $('storyPseudoBox')?.addEventListener('toggle', () => {
      const box = $('storyPseudoBox');
      const stage = $('storyVisualStage');
      if (box && !box.classList.contains('hidden')) {
        keepPseudoOpen = box.open;
      }
      if (box && stage) {
        stage.classList.toggle('pseudo-vars-on', box.open);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (simState.steps.length > 1 && simState.idx < simState.steps.length - 1) {
          stopSimAuto();
          goSimStep(simState.idx + 1);
        } else {
          nextStep();
        }
      }
    });
  }

  function cycleSpeed() {
    const order = ['normal', 'fast', 'instant'];
    speedMode = order[(order.indexOf(speedMode) + 1) % order.length];
    updateSpeedBtn();
    if (isTyping && speedMode === 'instant') finishTypingImmediately();
  }

  function updateSpeedBtn() {
    const btn = $('storySpeedBtn');
    if (!btn) return;
    const labels = {
      normal: 'Hız: Normal',
      fast: 'Hız: Hızlı',
      instant: 'Hız: Anında'
    };
    btn.textContent = labels[speedMode];
  }

  function open(courseId, lessonId) {
    const story = getStoryForCourse(courseId);
    if (!story) return;
    activeStory = story;
    isOpen = true;
    setStoryOpenFlag(courseId);

    const saved = loadStoryPosition(courseId);
    if (saved && saved.ch >= 0 && saved.ch < story.chapters.length) {
      chapterIdx = saved.ch;
      const maxSc = Math.max(0, (story.chapters[chapterIdx].scenes || []).length - 1);
      sceneIdx = Math.max(0, Math.min(saved.sc, maxSc));
    } else {
      let idx = story.chapters.findIndex((c) => c.lessonId === lessonId);
      if (idx < 0 && hooks) {
        idx = story.chapters.findIndex((c) => !hooks.isLessonCompleted(c.lessonId));
      }
      chapterIdx = idx >= 0 ? idx : 0;
      sceneIdx = 0;
    }
    if (hooks && hooks.syncLessonQuietly && story.chapters[chapterIdx]) {
      hooks.syncLessonQuietly(story.chapters[chapterIdx].lessonId);
    }

    document.body.classList.add('story-mode-open');
    $('lessonWrap')?.classList.add('hidden');
    $('homeMenuView')?.classList.add('hidden');
    const viewEl = $('storyModeView');
    viewEl?.classList.remove('hidden');
    viewEl?.classList.toggle('is-minimal', Boolean(story.minimalMode));
    $('storyChapterSelect')?.classList.toggle('hidden', !story.minimalMode);
    $('storyMinProgress')?.classList.toggle('hidden', !story.minimalMode);

    const modeBadge = document.querySelector('#storyModeView .story-mode-badge');
    if (modeBadge) modeBadge.textContent = story.badge || 'Animasyonlu Anlatım';

    // Initialize collapsible interactive formula sheet dock if course provides one
    if (story.formulaDock && Array.isArray(story.formulaDock.sheets) && story.formulaDock.sheets.length > 0) {
      if (!dockState.userToggled) {
        dockState.open = window.innerWidth > 980;
      }
      dockState.activeZoneId = null;
      dockState.lastChapterIdx = -1;
      syncDockSheetForChapter();
    } else {
      dockState.open = false;
      dockState.sheetId = null;
      dockState.activeZoneId = null;
    }
    renderSheetDock();

    updateSpeedBtn();
    renderChapterRail();
    if (story.minimalMode) {
      renderScene(false);
    } else {
      showChapterBridge(story.chapters[chapterIdx].moduleLabel, story.chapters[chapterIdx].shortTitle, () => {
        renderScene(true);
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function close() {
    if (!isOpen) return;
    clearAllTimers();
    setStoryOpenFlag(null);
    const shelf = $('storyVideoShelf');
    if (shelf) {
      shelf.innerHTML = '';
      shelf.classList.add('hidden');
    }
    isOpen = false;
    document.body.classList.remove('story-mode-open');
    $('storyModeView')?.classList.add('hidden');
    $('storyModeView')?.classList.remove('sheet-dock-open');
    $('storySheetDock')?.classList.add('hidden');
    $('storySheetToggleBtn')?.classList.add('hidden');
    $('lessonWrap')?.classList.remove('hidden');
  }

  function syncDockSheetForChapter() {
    if (!activeStory || !activeStory.formulaDock) return;
    const sheets = activeStory.formulaDock.sheets || [];
    if (!sheets.length) return;
    if (dockState.lastChapterIdx === chapterIdx && dockState.sheetId) return;
    dockState.lastChapterIdx = chapterIdx;
    const ch = getCurrentChapter();
    const preferred = (ch && ch.defaultSheetId) || activeStory.formulaDock.defaultSheetId || sheets[0].id;
    if (preferred !== dockState.sheetId) {
      dockState.sheetId = preferred;
      dockState.activeZoneId = null;
    }
  }

  function renderSheetDock() {
    const viewEl = $('storyModeView');
    const dockEl = $('storySheetDock');
    const toggleBtn = $('storySheetToggleBtn');
    const tabsEl = $('storySheetTabs');
    const zoomEl = $('storySheetZoom');
    const canvasEl = $('storySheetCanvas');
    if (!viewEl || !dockEl || !toggleBtn) return;

    const dockCfg = activeStory && activeStory.formulaDock;
    const sheets = (dockCfg && Array.isArray(dockCfg.sheets)) ? dockCfg.sheets : [];
    const available = sheets.length > 0;

    toggleBtn.classList.toggle('hidden', !available);
    if (!available) {
      viewEl.classList.remove('sheet-dock-open');
      dockEl.classList.add('hidden');
      return;
    }

    const isOpenNow = Boolean(dockState.open);
    viewEl.classList.toggle('sheet-dock-open', isOpenNow);
    dockEl.classList.toggle('hidden', !isOpenNow);
    toggleBtn.textContent = isOpenNow ? 'Formül Kâğıdını Gizle' : 'Formül Kâğıdı';
    toggleBtn.classList.toggle('btn-primary', isOpenNow);
    toggleBtn.classList.toggle('btn-outline', !isOpenNow);

    if (!isOpenNow) return;

    const activeSheet = sheets.find((s) => s.id === dockState.sheetId) || sheets[0];
    dockState.sheetId = activeSheet.id;
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Sheet switcher tabs (Final / Vize)
    if (tabsEl) {
      tabsEl.innerHTML = sheets
        .map((s) => `<button type="button" class="sd-tab-btn${s.id === activeSheet.id ? ' is-active' : ''}" data-sid="${esc(s.id)}">${esc(s.label)}</button>`)
        .join('');
      tabsEl.querySelectorAll('.sd-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          dockState.sheetId = btn.dataset.sid;
          dockState.activeZoneId = null;
          renderSheetDock();
        });
      });
    }

    // Full sheet with hoverable + clickable highlight zones + in-place blurred-backdrop zoom overlay
    const zones = activeSheet.zones || [];
    const activeZone = zones.find((z) => z.id === dockState.activeZoneId) || null;
    if (zoomEl) {
      zoomEl.classList.add('hidden');
      zoomEl.innerHTML = '';
    }

    if (canvasEl) {
      canvasEl.classList.toggle('is-zoomed', Boolean(activeZone && activeZone.zoomImg));
      const zonesHtml = zones
        .map((z) => {
          const isAct = z.id === dockState.activeZoneId;
          return `
            <button
              type="button"
              class="sd-zone${isAct ? ' is-active' : ''}"
              data-zid="${esc(z.id)}"
              style="left:${z.left}; top:${z.top}; width:${z.width}; height:${z.height};"
              aria-label="${esc(z.label)}"
              title="${esc(z.label)}"
            >
              <span class="sd-zone-tip">${esc(z.label)}</span>
            </button>
          `;
        })
        .join('');

      const overlayHtml = (activeZone && activeZone.zoomImg)
        ? `
          <div class="sd-zoom-overlay" id="sdZoomOverlay">
            <div class="sd-zoom-card">
              <div class="sd-zoom-head">
                <span>${esc(activeZone.label)}</span>
                <button type="button" class="sd-back-btn" id="sdZoomBackBtn">← Kâğıda Dön</button>
              </div>
              <div class="sd-zoom-img-wrap">
                <img src="${esc(activeZone.zoomImg)}" alt="${esc(activeZone.label)}" />
              </div>
            </div>
          </div>
        `
        : '';

      canvasEl.innerHTML = `
        <div class="sd-sheet-layer">
          <img src="${esc(activeSheet.img)}" alt="${esc(activeSheet.label)}" />
          ${zonesHtml}
        </div>
        ${overlayHtml}
      `;

      canvasEl.querySelectorAll('.sd-zone').forEach((btn) => {
        btn.addEventListener('click', () => {
          const zid = btn.dataset.zid;
          dockState.activeZoneId = dockState.activeZoneId === zid ? null : zid;
          renderSheetDock();
        });
      });

      const closeZoom = () => {
        dockState.activeZoneId = null;
        renderSheetDock();
      };
      canvasEl.querySelector('#sdZoomBackBtn')?.addEventListener('click', closeZoom);
      canvasEl.querySelector('#sdZoomOverlay')?.addEventListener('click', (e) => {
        if (e.target.id === 'sdZoomOverlay') closeZoom();
      });
    }
  }

  function highlightPseudo(code) {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const kwRe = /\b(if|else|and|or|not|for|each|in|while|repeat|times|return|break|new|true|false|NULL|INFINITY|is|empty|char|edge|neighbor|of)\b/g;
    const fnRe = /\b(RightRotate|LeftRotate|LR_Fix|RL_Fix|RB_Insert|CheckBalance|Rebalance|height|BF|Inorder|Trie_Insert|Trie_Search|TrieNode|IsBipartite|WelchPowell|BFS|DFS|Dijkstra|ReconstructPath|reverse|Prim|Kruskal|Hash_Insert_Chain|Hash_Insert_Probe|MinHeap_Insert|swap|append|findSet|unionSet|enqueue|dequeue|print|weight|max|h|bf)\b(?=\s*\()/g;
    const numRe = /\b(-?\d+)\b/g;

    return String(code)
      .split('\n')
      .map((line) => {
        const cmIdx = line.indexOf('//');
        const codePart = cmIdx >= 0 ? line.slice(0, cmIdx) : line;
        const cmPart = cmIdx >= 0 ? line.slice(cmIdx) : '';

        let html = esc(codePart)
          .replace(fnRe, '<span class="tok-fn">$1</span>')
          .replace(kwRe, '<span class="tok-kw">$1</span>')
          .replace(numRe, '<span class="tok-num">$1</span>');

        if (cmPart) {
          html += `<span class="tok-cm">${esc(cmPart)}</span>`;
        }
        return html;
      })
      .join('\n');
  }

  function renderScenePseudocode(pseudo) {
    const box = $('storyPseudoBox');
    const sum = $('storyPseudoSummary');
    const body = $('storyPseudoBody');
    if (!box || !sum || !body) return;
    const stage = $('storyVisualStage');
    if (stage) {
      stage.classList.toggle('pseudo-vars-on', Boolean(box.open));
    }
    if (!pseudo || !pseudo.code) {
      box.classList.add('hidden');
      box.removeAttribute('open');
      if (stage) stage.classList.remove('pseudo-vars-on');
      body.innerHTML = '';
      return;
    }
    box.classList.remove('hidden');
    if (keepPseudoOpen) box.setAttribute('open', '');
    else box.removeAttribute('open');
    if (stage) stage.classList.toggle('pseudo-vars-on', keepPseudoOpen);
    sum.textContent = `Merak Edenler İçin: ${pseudo.title || 'Algoritma & Pseudocode'}`;
    const stepsHtml = Array.isArray(pseudo.steps) && pseudo.steps.length
      ? `<ol class="story-pseudo-steps">${pseudo.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`
      : '';
    body.innerHTML = `${stepsHtml}<pre class="pseudo-code pseudo-hl">${highlightPseudo(pseudo.code)}</pre>`;
  }

  function renderChapterVideos(ch, isLastScene) {
    const shelf = $('storyVideoShelf');
    if (!shelf) return;
    const vids = (ch && Array.isArray(ch.videos)) ? ch.videos : [];
    if (!isLastScene || vids.length === 0) {
      shelf.innerHTML = '';
      shelf.classList.add('hidden');
      return;
    }

    shelf.classList.remove('hidden');
    shelf.innerHTML = `
      <div class="story-video-shelf-head">
        <strong>Bölüm Sonu · Kısa Görsel Video</strong>
        <span>Dilersen bu bölümün kısa görsel anlatımını buradan izleyebilirsin:</span>
      </div>
      <div class="story-video-shelf-list"></div>
    `;
    const list = shelf.querySelector('.story-video-shelf-list');
    vids.forEach((v) => {
      const card = document.createElement('div');
      card.className = 'inline-video-card';
      card.innerHTML = `
        <button type="button" class="inline-video-toggle" aria-expanded="false">
          <span class="inline-video-play">▶</span>
          <span class="inline-video-title">${v.title}</span>
          ${v.dur ? `<span class="inline-video-dur">${v.dur}</span>` : ''}
          <span class="inline-video-action">İzle</span>
        </button>
        <div class="inline-video-embed hidden"></div>
      `;
      const btn = card.querySelector('.inline-video-toggle');
      const embed = card.querySelector('.inline-video-embed');
      const act = card.querySelector('.inline-video-action');
      btn.addEventListener('click', () => {
        const opening = embed.classList.contains('hidden');
        if (opening) {
          embed.innerHTML = `<iframe src="https://www.youtube.com/embed/${v.id}?rel=0&autoplay=1" title="${v.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
          embed.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
          act.textContent = 'Gizle';
        } else {
          embed.innerHTML = '';
          embed.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
          act.textContent = 'İzle';
        }
      });
      list.appendChild(card);
    });
  }

  function getCurrentChapter() {
    return activeStory?.chapters[chapterIdx] || null;
  }

  function getCurrentScene() {
    const ch = getCurrentChapter();
    return ch?.scenes[sceneIdx] || null;
  }

  function showChapterBridge(fromText, toText, onDone) {
    const bridge = $('storyArrowBridge');
    if (!bridge) {
      if (onDone) onDone();
      return;
    }
    bridge.innerHTML = `
      <div class="story-bridge-pill from">${fromText}</div>
      <svg class="story-bridge-svg" viewBox="0 0 120 26" aria-hidden="true">
        <path class="story-bridge-path" d="M 6 13 L 106 13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        <polyline class="story-bridge-head" points="98,6 108,13 98,20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="story-bridge-pill to">${toText}</div>
    `;
    bridge.classList.remove('hidden');
    void bridge.offsetWidth;
    bridge.classList.add('animate');
    if (onDone) onDone();
  }

  function renderChapterRail() {
    const rail = $('storyChapterRail');
    if (!rail || !activeStory) return;
    rail.innerHTML = '';

    activeStory.chapters.forEach((ch, idx) => {
      const done = hooks ? hooks.isLessonCompleted(ch.lessonId) : false;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `story-ch-pill${idx === chapterIdx ? ' active' : ''}${done ? ' completed' : ''}`;
      btn.innerHTML = `
        <span class="story-ch-dot">${done ? '✓' : idx + 1}</span>
        <span>${ch.shortTitle}</span>
      `;
      btn.addEventListener('click', () => {
        if (idx === chapterIdx) return;
        const prevTitle = activeStory.chapters[chapterIdx].shortTitle;
        chapterIdx = idx;
        sceneIdx = 0;
        if (hooks && hooks.syncLessonQuietly) hooks.syncLessonQuietly(ch.lessonId);
        renderChapterRail();
        showChapterBridge(prevTitle, ch.shortTitle, () => renderScene(true));
      });
      rail.appendChild(btn);

      if (idx < activeStory.chapters.length - 1) {
        const sep = document.createElement('span');
        sep.className = `story-ch-arrow${idx < chapterIdx ? ' passed' : ''}`;
        sep.textContent = '→';
        rail.appendChild(sep);
      }
    });

    const sel = $('storyChapterSelect');
    if (sel && activeStory) {
      sel.innerHTML = activeStory.chapters
        .map((ch, idx) => `<option value="${idx}"${idx === chapterIdx ? ' selected' : ''}>${idx + 1}. ${ch.shortTitle}</option>`)
        .join('');
    }
  }

  function updateMinimalProgress() {
    if (!activeStory || !activeStory.minimalMode) return;
    let total = 0;
    let passed = 0;
    activeStory.chapters.forEach((c, ci) => {
      total += c.scenes.length;
      if (ci < chapterIdx) passed += c.scenes.length;
      else if (ci === chapterIdx) passed += sceneIdx + 1;
    });
    const pct = total ? Math.round((passed / total) * 100) : 0;
    const fill = $('storyMinProgressFill');
    if (fill) fill.style.width = `${pct}%`;

    const sel = $('storyChapterSelect');
    if (sel) sel.value = String(chapterIdx);

    const prevBtn = $('storyPrevBtn');
    const nextBtn = $('storyNextBtn');
    const kbdHint = document.querySelector('#storyModeView .story-kbd-hint');
    const ch = getCurrentChapter();
    const isFirstAll = chapterIdx === 0 && sceneIdx === 0 && simState.idx === 0;
    if (prevBtn) prevBtn.disabled = isFirstAll;

    const hasMoreSim = simState.steps.length > 1 && simState.idx < simState.steps.length - 1;
    const isLastSceneOfChapter = ch && sceneIdx === ch.scenes.length - 1;
    const isLastChapter = chapterIdx === activeStory.chapters.length - 1;

    if (kbdHint) {
      const counterTxt = simState.steps.length > 1
        ? `${simState.idx + 1} / ${simState.steps.length}`
        : `${sceneIdx + 1} / ${ch ? ch.scenes.length : 1}`;
      if (hasMoreSim) {
        kbdHint.innerHTML = `<span>${counterTxt}</span> · <button type="button" class="ms-link-btn" id="storySkipSceneBtn">Bu kısmı geç →</button>`;
        $('storySkipSceneBtn')?.addEventListener('click', () => {
          stopSimAuto();
          simState.idx = Math.max(0, simState.steps.length - 1);
          nextStep();
        });
      } else {
        kbdHint.textContent = counterTxt;
      }
    }

    if (nextBtn) {
      if (hasMoreSim) {
        nextBtn.className = 'btn btn-primary';
        nextBtn.textContent = 'Devam Et →';
      } else if (isLastSceneOfChapter && isLastChapter) {
        nextBtn.className = 'btn btn-success';
        nextBtn.textContent = 'Final Provasına Geç →';
      } else if (isLastSceneOfChapter) {
        const nextCh = activeStory.chapters[chapterIdx + 1];
        nextBtn.className = 'btn btn-primary';
        nextBtn.textContent = `${nextCh.shortTitle} →`;
      } else {
        nextBtn.className = 'btn btn-primary';
        nextBtn.textContent = 'Devam Et →';
      }
    }
  }

  function renderSceneStepper(animateArrow) {
    const stepper = $('storySceneStepper');
    const ch = getCurrentChapter();
    if (!stepper || !ch) return;
    stepper.innerHTML = '';

    ch.scenes.forEach((sc, idx) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = `story-step-node${idx === sceneIdx ? ' active' : ''}${idx < sceneIdx ? ' passed' : ''}`;
      node.innerHTML = `<span class="story-step-num">${idx + 1}</span><span class="story-step-lbl">${sc.tag}</span>`;
      node.addEventListener('click', () => {
        if (idx === sceneIdx) return;
        sceneIdx = idx;
        renderScene(true);
      });
      stepper.appendChild(node);

      if (idx < ch.scenes.length - 1) {
        const conn = document.createElement('div');
        conn.className = `story-step-conn${idx < sceneIdx ? ' filled' : ''}${animateArrow && idx === sceneIdx - 1 ? ' sweeping' : ''}`;
        conn.innerHTML = `
          <svg viewBox="0 0 46 14" aria-hidden="true">
            <line class="conn-bg" x1="2" y1="7" x2="38" y2="7" stroke-width="2" stroke-linecap="round"/>
            <line class="conn-fg" x1="2" y1="7" x2="38" y2="7" stroke-width="2.4" stroke-linecap="round"/>
            <polyline class="conn-head" points="33,3 40,7 33,11" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `;
        stepper.appendChild(conn);
      }
    });
  }

  function renderScene(animateArrow = false) {
    clearAllTimers();
    const ch = getCurrentChapter();
    const scene = getCurrentScene();
    if (!ch || !scene) return;
    if (activeStory && activeStory.courseId) {
      saveStoryPosition(activeStory.courseId, chapterIdx, sceneIdx);
    }

    renderSceneStepper(animateArrow);

    const card = $('storyStageCard');
    if (card) {
      card.classList.toggle('story-minimal', Boolean(activeStory && activeStory.minimalMode));
      card.classList.remove('story-enter');
      void card.offsetWidth;
      card.classList.add('story-enter');
    }

    $('storySceneTag').textContent = `${ch.shortTitle} · ${scene.tag}`;
    $('storySceneCounter').textContent = `Sahne ${sceneIdx + 1} / ${ch.scenes.length}`;
    $('storySceneTitle').textContent = scene.title;

    const bulletsEl = $('storyBullets');
    bulletsEl.innerHTML = (scene.bullets || [])
      .map((b, i) => `<li class="story-bullet-item visible" data-bidx="${i}">${b}</li>`)
      .join('');

    const leadEl = $('storyLeadText');
    if (leadEl) leadEl.textContent = scene.lead || '';
    renderMath($('storyTextBox'));

    // Initialize interactive step-by-step simulation at Step 1 (index 0)
    runVisual(scene.visual, scene);

    // Optional collapsible algorithm & pseudocode block below bullets
    renderScenePseudocode(scene.pseudocode);

    // Optional short recap videos at end of chapter
    renderChapterVideos(ch, sceneIdx === ch.scenes.length - 1);

    if (activeStory && activeStory.minimalMode) {
      syncDockSheetForChapter();
      renderSheetDock();
      updateMinimalProgress();
      return;
    }

    const prevBtn = $('storyPrevBtn');
    const nextBtn = $('storyNextBtn');
    prevBtn.disabled = chapterIdx === 0 && sceneIdx === 0;

    const isLastSceneOfChapter = sceneIdx === ch.scenes.length - 1;
    const isLastChapter = chapterIdx === activeStory.chapters.length - 1;
    const alreadyDone = hooks ? hooks.isLessonCompleted(ch.lessonId) : false;

    if (isLastSceneOfChapter) {
      nextBtn.className = 'btn btn-success';
      if (isLastChapter) {
        nextBtn.textContent = alreadyDone
          ? '✓ Tüm Bölümler Tamam · Final Provasına Geç →'
          : '✓ Son Adımı Tamamla & Final Provasına Geç →';
      } else {
        const nextCh = activeStory.chapters[chapterIdx + 1];
        nextBtn.textContent = alreadyDone
          ? `Sonraki Bölüm: ${nextCh.shortTitle} →`
          : `✓ Adımı Tamamla & İlerle (${nextCh.shortTitle}) →`;
      }
    } else {
      nextBtn.className = 'btn btn-primary';
      nextBtn.textContent = 'Sonraki Sahne →';
    }
  }

  function startTypewriter(text) {
    const leadEl = $('storyLeadText');
    const hintEl = $('storySkipHint');
    currentFullLead = text;
    if (!leadEl) return;

    if (speedMode === 'instant') {
      leadEl.textContent = text;
      leadEl.classList.remove('typing');
      if (hintEl) hintEl.classList.add('hidden');
      revealBullets(false);
      return;
    }

    const delay = speedMode === 'fast' ? 5 : 14;
    let pos = 0;
    isTyping = true;
    leadEl.textContent = '';
    leadEl.classList.add('typing');
    if (hintEl) hintEl.classList.remove('hidden');

    function tick() {
      if (!isTyping) return;
      pos += speedMode === 'fast' ? 2 : 1;
      leadEl.textContent = text.slice(0, pos);
      if (pos < text.length) {
        typingTimer = setTimeout(tick, delay);
      } else {
        isTyping = false;
        typingTimer = null;
        leadEl.classList.remove('typing');
        if (hintEl) hintEl.classList.add('hidden');
        revealBullets(true);
      }
    }
    tick();
  }

  function finishTypingImmediately() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    isTyping = false;
    const leadEl = $('storyLeadText');
    if (leadEl) {
      leadEl.textContent = currentFullLead;
      leadEl.classList.remove('typing');
    }
    $('storySkipHint')?.classList.add('hidden');
    revealBullets(false);
  }

  function revealBullets(stagger) {
    const items = document.querySelectorAll('#storyBullets .story-bullet-item');
    items.forEach((el, idx) => {
      if (!stagger) {
        el.classList.add('visible');
      } else {
        bulletTimers.push(setTimeout(() => el.classList.add('visible'), idx * 120));
      }
    });
  }

  function prevStep() {
    if (!activeStory) return;
    if (activeStory.minimalMode && simState.steps.length > 1 && simState.idx > 0) {
      stopSimAuto();
      goSimStep(simState.idx - 1);
      return;
    }
    if (sceneIdx > 0) {
      sceneIdx -= 1;
      renderScene(false);
    } else if (chapterIdx > 0) {
      const fromTitle = activeStory.chapters[chapterIdx].shortTitle;
      chapterIdx -= 1;
      const ch = activeStory.chapters[chapterIdx];
      sceneIdx = ch.scenes.length - 1;
      if (hooks && hooks.syncLessonQuietly) hooks.syncLessonQuietly(ch.lessonId);
      renderChapterRail();
      if (activeStory.minimalMode) {
        renderScene(false);
      } else {
        showChapterBridge(fromTitle, ch.shortTitle, () => renderScene(false));
      }
    }
  }

  function nextStep() {
    if (!activeStory) return;
    if (activeStory.minimalMode && simState.steps.length > 1 && simState.idx < simState.steps.length - 1) {
      stopSimAuto();
      goSimStep(simState.idx + 1);
      return;
    }
    const ch = getCurrentChapter();
    if (!ch) return;

    if (sceneIdx < ch.scenes.length - 1) {
      sceneIdx += 1;
      renderScene(!activeStory.minimalMode);
      return;
    }

    const hasMoreSameLesson = activeStory.chapters
      .slice(chapterIdx + 1)
      .some((c) => c.lessonId === ch.lessonId);
    if (!hasMoreSameLesson && hooks && hooks.markLessonCompleted) {
      hooks.markLessonCompleted(ch.lessonId);
    }
    renderChapterRail();

    if (chapterIdx < activeStory.chapters.length - 1) {
      const prevTitle = ch.shortTitle;
      chapterIdx += 1;
      sceneIdx = 0;
      const nextCh = activeStory.chapters[chapterIdx];
      if (hooks && hooks.syncLessonQuietly) hooks.syncLessonQuietly(nextCh.lessonId);
      renderChapterRail();
      if (activeStory.minimalMode) {
        renderScene(false);
      } else {
        showChapterBridge(prevTitle, nextCh.shortTitle, () => renderScene(true));
      }
    } else {
      close();
      if (hooks && hooks.selectLesson) {
        hooks.selectLesson(activeStory.finalExamLessonId || 'bil211-6-1');
      }
    }
  }

  /* =========================================================================
   *  INTERACTIVE STEP-BY-STEP SIMULATION ENGINE
   * ========================================================================= */
  function setupSim(steps, renderFn) {
    stopSimAuto();
    simState.steps = steps || [];
    simState.idx = 0;
    simState.renderFn = renderFn;
    goSimStep(0);
  }

  function goSimStep(newIdx) {
    const total = simState.steps.length;
    if (!total) return;
    const clamped = Math.max(0, Math.min(total - 1, newIdx));
    simState.idx = clamped;

    const step = simState.steps[clamped];
    if (simState.renderFn) simState.renderFn(step, clamped);

    // Live pseudocode variable trace strip (shown when Pseudocode dropdown is open)
    const stage = $('storyVisualStage');
    if (stage) {
      let strip = stage.querySelector('.sv-var-strip');
      if (step.vars) {
        if (!strip) {
          strip = document.createElement('div');
          strip.className = 'sv-var-strip';
          stage.appendChild(strip);
        }
        strip.innerHTML = `<span class="sv-var-lbl">Değişkenler:</span> ${step.vars}`;
      } else if (strip) {
        strip.remove();
      }
    }

    const cap = $('storyVisualCaption');
    if (cap) cap.innerHTML = step.cap || '';

    renderMath(stage);
    renderMath(cap);

    const badge = $('storySimStepBadge');
    if (badge) badge.textContent = `${clamped + 1} / ${total}`;

    const prevB = $('storySimPrevBtn');
    const nextB = $('storySimNextBtn');
    const autoB = $('storySimAutoBtn');
    const ctrl = $('storySimControls');

    if (ctrl) ctrl.classList.toggle('hidden', total <= 1);
    if (prevB) prevB.disabled = clamped === 0;
    if (nextB) {
      nextB.disabled = clamped === total - 1;
      nextB.textContent = clamped === total - 1 ? '✓ Bitti' : 'İleri ▶';
    }
    if (autoB && clamped === total - 1) stopSimAuto();
    if (activeStory && activeStory.minimalMode) updateMinimalProgress();
  }

  function toggleSimAuto() {
    if (simState.autoTimer) {
      stopSimAuto();
      return;
    }
    if (simState.idx >= simState.steps.length - 1) {
      goSimStep(0);
    }
    const autoBtn = $('storySimAutoBtn');
    if (autoBtn) {
      autoBtn.classList.add('is-playing');
      autoBtn.textContent = '⏸ Durdur';
    }
    simState.autoTimer = setInterval(() => {
      if (simState.idx < simState.steps.length - 1) {
        goSimStep(simState.idx + 1);
      } else {
        stopSimAuto();
      }
    }, 1650);
  }

  /* =========================================================================
   *  DECLARATIVE STEP-BY-STEP SIMULATIONS (BIL211 + MAT105 DRILLS)
   * ========================================================================= */
  function runVisual(key, scene) {
    stopSimAuto();
    const stage = $('storyVisualStage');
    if (!stage) return;
    stage.innerHTML = '';

    // Helper: Smooth moving SVG tree with generous 460x250 canvas, auto-sized side variable pills, and zero overlap
    function createTreeCanvas(nodeDefs) {
      stage.innerHTML = `
        <svg class="sv-svg" viewBox="0 0 460 250" role="img">
          <g class="sv-edges"></g>
          <g class="sv-overlay"></g>
          <g class="sv-nodes"></g>
        </svg>
      `;
      const svg = stage.querySelector('svg');
      const gEdges = svg.querySelector('.sv-edges');
      const gOver = svg.querySelector('.sv-overlay');
      const gNodes = svg.querySelector('.sv-nodes');

      const nodeEls = {};
      nodeDefs.forEach((n) => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'sv-node');
        g.style.transform = `translate(${n.x}px, ${n.y}px)`;
        if (n.shape === 'null') {
          g.innerHTML = `
            <rect class="sv-null-rect" x="-30" y="-12" width="60" height="24" rx="5"></rect>
            <text class="sv-null-lbl" y="4" text-anchor="middle">${n.label}</text>
            <text class="sv-badge" y="25" text-anchor="middle"></text>
            <g class="sv-var-tag"><rect rx="4" height="17" y="-8.5"/><text y="3.5" text-anchor="middle"></text></g>
          `;
        } else {
          g.innerHTML = `
            <circle r="20" class="sv-circle"></circle>
            <text class="sv-label" y="5" text-anchor="middle">${n.label}</text>
            <text class="sv-badge" y="-27" text-anchor="middle"></text>
            <g class="sv-var-tag"><rect rx="4" height="17" y="-8.5"/><text y="3.5" text-anchor="middle"></text></g>
          `;
        }
        gNodes.appendChild(g);
        nodeEls[n.id] = { g, shape: n.shape || 'circle' };
      });

      return function applyTreeState(step) {
        const pos = {};
        step.nodes.forEach((n) => {
          pos[n.id] = { x: n.x, y: n.y };
          const entry = nodeEls[n.id];
          if (!entry) return;
          const { g, shape } = entry;
          g.style.transform = `translate(${n.x}px, ${n.y}px)`;
          g.style.opacity = n.hidden ? '0.15' : '1';
          const c = g.querySelector('.sv-circle');
          if (c) c.setAttribute('class', `sv-circle ${n.cls || ''}`);
          const nr = g.querySelector('.sv-null-rect');
          if (nr) nr.setAttribute('class', `sv-null-rect ${n.cls || ''}`);
          const b = g.querySelector('.sv-badge');
          if (b) {
            b.textContent = n.bf || '';
            b.setAttribute('y', n.by !== undefined ? String(n.by) : (shape === 'null' ? '26' : '-27'));
          }
          const vt = g.querySelector('.sv-var-tag');
          if (vt) {
            if (n.vtag) {
              const w = Math.max(24, Math.round(n.vtag.length * 7.2 + 12));
              const offsetBase = shape === 'null' ? 36 : 25;
              const side = n.vside === 'left' ? -1 : 1;
              const cx = side * (offsetBase + w / 2);
              vt.style.display = '';
              vt.setAttribute('transform', `translate(${cx}, 0)`);
              const rect = vt.querySelector('rect');
              rect.setAttribute('x', String(-w / 2));
              rect.setAttribute('width', String(w));
              vt.querySelector('text').textContent = n.vtag;
            } else {
              vt.style.display = 'none';
            }
          }
        });
        gEdges.innerHTML = '';
        (step.edges || []).forEach(([aId, bId, cls]) => {
          const a = pos[aId];
          const b = pos[bId];
          if (!a || !b) return;
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', a.x);
          line.setAttribute('y1', a.y);
          line.setAttribute('x2', b.x);
          line.setAttribute('y2', b.y);
          line.setAttribute('class', `sv-edge ${cls || ''}`);
          gEdges.appendChild(line);
        });
        gOver.innerHTML = step.overlay || '';
      };
    }

    switch (key) {
      /* ---------------- 1. AVL PREREQ (Count Height & Subtract BF) ---------------- */
      case 'avl-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 440 218" role="img">
            <line id="ape1" x1="220" y1="42" x2="136" y2="104" class="sv-edge"/>
            <line id="ape2" x1="220" y1="42" x2="304" y2="104" class="sv-edge"/>
            <line id="ape3" x1="136" y1="104" x2="88" y2="168" class="sv-edge"/>
            <line id="ape4" x1="136" y1="104" x2="184" y2="168" class="sv-edge dashed"/>
            <g transform="translate(220,42)"><circle id="apR" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">20</text><text id="apRb" y="-25" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(136,104)"><circle id="apL" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">10</text><text id="apLb" x="-64" y="4" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(304,104)"><circle id="apRt" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">30</text><text id="apRtb" x="56" y="4" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(88,168)"><circle id="apLL" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">5</text><text id="apLLb" y="32" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(184,168)"><rect x="-20" y="-12" width="40" height="24" rx="4" class="sv-null-rect"/><text y="4" text-anchor="middle" class="sv-null-lbl">NULL</text><text id="apNb" y="30" text-anchor="middle" class="sv-callout"></text></g>
          </svg>
          <div class="sv-struct-bar" id="apBar"></div>
        `;
        setupSim(
          [
            {
              r: '', rb: 'h=?', l: '', lb: 'h=?', rt: '', rtb: 'h=?', ll: '', llb: 'h=?', nb: 'h = 0',
              bar: 'Başlangıç: En alttaki boş uçlar (NULL) daima h = 0 sayılır.',
              vars: '<code>u = NULL</code> → <code>return 0</code>',
              cap: '1) En alttan başlanır: Boş çocuk (NULL) yüksekliği daima <strong>h = 0</strong> sayılır.'
            },
            {
              r: '', rb: 'h=?', l: '', lb: 'h=?', rt: 'primary', rtb: 'h = 1', ll: 'primary', llb: 'Yaprak: h = 1', nb: 'h = 0',
              bar: 'Yapraklar (5 ve 30): h = 1 + max(0, 0) = 1 · BF = 0 − 0 = 0 ✓',
              vars: '<code>height(5) = 1 + max(0, 0) = 1</code> · <code>height(30) = 1</code>',
              cap: '2) Çocuğu olmayan yapraklar (5 ve 30): <strong>h = 1 + max(0, 0) = 1</strong>.'
            },
            {
              r: '', rb: 'h=?', l: 'warn', lb: 'h=2 · BF=+1', rt: 'success', rtb: 'h=1 · 0', ll: 'success', llb: 'h=1 · 0', nb: 'h = 0',
              bar: 'Düğüm 10: sol=1, sağ=0 → max(1,0)=1 ⇒ h=2 · BF = 1 − 0 = +1 ✓',
              vars: '<code>height(10) = 1 + max(1, 0) = 2</code> · <code>BF(10) = 1 - 0 = +1</code>',
              cap: '3) 10 düğümü: sol h=1, sağ h=0 → büyük olanı al: <strong>max(1, 0) = 1</strong> → <strong>h(10) = 1 + 1 = 2</strong> · <strong>BF(10) = 1 − 0 = +1 ✓</strong>'
            },
            {
              r: 'success', rb: 'h=3 · BF = 2−1 = +1 ✓', l: 'success', lb: 'h=2 · +1', rt: 'success', rtb: 'h=1 · 0', ll: 'success', llb: 'h=1 · 0', nb: 'h = 0',
              bar: 'Kök 20: sol=2, sağ=1 → max(2,1)=2 ⇒ h=3 · BF = 2 − 1 = +1 (Dengeli ✓)',
              vars: '<code>height(20) = 1 + max(2, 1) = 3</code> · <code>BF(20) = 2 - 1 = +1</code>',
              cap: '4) Kök 20: sol h=2, sağ h=1 → büyük olan <strong>max(2, 1) = 2</strong> → <strong>h(20) = 3</strong> · <strong>BF = 2 − 1 = +1 ✓</strong>'
            }
          ],
          (s) => {
            stage.querySelector('#apR').setAttribute('class', `sv-circle ${s.r}`);
            stage.querySelector('#apL').setAttribute('class', `sv-circle ${s.l}`);
            stage.querySelector('#apRt').setAttribute('class', `sv-circle ${s.rt}`);
            stage.querySelector('#apLL').setAttribute('class', `sv-circle ${s.ll}`);
            stage.querySelector('#apRb').textContent = s.rb;
            stage.querySelector('#apLb').textContent = s.lb;
            stage.querySelector('#apRtb').textContent = s.rtb;
            stage.querySelector('#apLLb').textContent = s.llb;
            stage.querySelector('#apNb').textContent = s.nb;
            stage.querySelector('#apBar').textContent = s.bar;
          }
        );
        break;
      }

      /* ---------------- 2. AVL BF (Why BST Breaks) ---------------- */
      case 'avl-bf': {
        const apply = createTreeCanvas([
          { id: '10', label: '10', x: 155, y: 48 },
          { id: '20', label: '20', x: 230, y: 112 },
          { id: '30', label: '30', x: 305, y: 176 }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '10', x: 155, y: 48, cls: '', bf: '' },
                { id: '20', x: 230, y: 112, cls: '', bf: '' },
                { id: '30', x: 305, y: 176, cls: 'primary', bf: 'Yeni · BF=0', by: 34, vtag: 'u' }
              ],
              edges: [['10', '20'], ['20', '30']],
              vars: '<code>u = 30</code> → <code>bf = 0 - 0 = 0</code> (sorun yok ✓)',
              cap: '1) 10, 20, 30 sırayla eklendi. Aşağıdan yukarı BF kontrolü yapalım: <strong>BF(30) = 0</strong> (sorun yok).'
            },
            {
              nodes: [
                { id: '10', x: 155, y: 48, cls: '', bf: '' },
                { id: '20', x: 230, y: 112, cls: 'success', bf: 'BF = −1 ✓', vtag: 'u' },
                { id: '30', x: 305, y: 176, cls: 'success', bf: '0 ✓', by: 34 }
              ],
              edges: [['10', '20'], ['20', '30']],
              vars: '<code>u = 20</code> → <code>bf = 0 - 1 = -1</code> (sınır içinde ✓)',
              cap: '2) 20\'ye çık: sol 0, sağ 1 → <strong>BF(20) = −1</strong> (sınır içinde, sorun yok ✓).'
            },
            {
              nodes: [
                { id: '10', x: 155, y: 48, cls: 'danger', bf: 'BF = 0−2 = −2 ✕', vtag: 'u', vside: 'left' },
                { id: '20', x: 230, y: 112, cls: 'warn', bf: '−1' },
                { id: '30', x: 305, y: 176, cls: '', bf: '0', by: 34 }
              ],
              edges: [['10', '20', 'danger'], ['20', '30', 'danger']],
              vars: '<code>u = 10</code> → <code>bf = -2</code> → <code>Rebalance(10)</code> çağrılır!',
              cap: '3) 10\'a çık: sol 0, sağ 2 → <strong>BF(10) = −2</strong>! |BF| > 1 olduğu için ilk kırılma burada!'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 60, cls: 'success', bf: 'Yeni Kök · BF = 0 ✓', vtag: 'u' },
                { id: '10', x: 140, y: 156, cls: 'success', bf: '0 ✓', by: 34 },
                { id: '30', x: 320, y: 156, cls: 'success', bf: '0 ✓', by: 34 }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active']],
              vars: '<code>Rebalance(10)</code> → yeni kök <code>20</code>, tüm <code>bf = 0</code> ✓',
              cap: '4) AVL rotasyonla 20\'yi köke alır → yükseklik 3\'ten 2\'ye düşer, arama <strong>O(log n)</strong> kalır ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 3. AVL LL (Track Up → Detect LL → RightRotate + T2 NULL move) ---------------- */
      case 'avl-ll': {
        const apply = createTreeCanvas([
          { id: '30', label: '30', x: 275, y: 46 },
          { id: '20', label: '20', x: 200, y: 112 },
          { id: '10', label: '10', x: 125, y: 178 },
          { id: 'T2', label: 'T2(NULL)', x: 265, y: 178, shape: 'null' }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '30', x: 275, y: 46, cls: '', bf: '', vtag: 'z' },
                { id: '20', x: 200, y: 112, cls: '', bf: '', vtag: 'y', vside: 'left' },
                { id: '10', x: 125, y: 178, cls: 'success', bf: 'Yeni · BF=0 ✓', by: 34 },
                { id: 'T2', x: 265, y: 178, cls: '', bf: '', vtag: 'T2' }
              ],
              edges: [['30', '20'], ['20', '10'], ['20', 'T2', 'dashed']],
              vars: '<code>z = 30</code> · <code>y = 20</code> · <code>T2 = y.right (NULL)</code>',
              cap: '1) 10 eklendi. 20\'nin sağ çocuğu <strong>T2 (NULL)</strong> duruyor. Alttan yukarı kontrol: <strong>BF(10) = 0 ✓</strong>'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 46, cls: '', bf: '', vtag: 'z' },
                { id: '20', x: 200, y: 112, cls: 'success', bf: 'BF = +1 ✓', vtag: 'y', vside: 'left' },
                { id: '10', x: 125, y: 178, cls: 'success', bf: '0 ✓', by: 34 },
                { id: 'T2', x: 265, y: 178, cls: '', bf: '', vtag: 'T2' }
              ],
              edges: [['30', '20'], ['20', '10'], ['20', 'T2', 'dashed']],
              vars: '<code>h(10)=1</code>, <code>h(T2)=0</code> → <code>BF(20) = 1 - 0 = +1</code>',
              cap: '2) Yukarı çık → 20\'ye bak: sol h=1, sağ T2(NULL) h=0 → <strong>BF(20) = +1</strong> (Sorun yok ✓).'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 46, cls: 'danger', bf: 'KIRILMA! BF = +2', vtag: 'z' },
                { id: '20', x: 200, y: 112, cls: 'warn', bf: '+1', vtag: 'y', vside: 'left' },
                { id: '10', x: 125, y: 178, cls: '', bf: '0', by: 34 },
                { id: 'T2', x: 265, y: 178, cls: 'warn', bf: 'kenara al', vtag: 'T2' }
              ],
              edges: [['30', '20', 'danger'], ['20', '10', 'danger'], ['20', 'T2', 'dashed']],
              overlay: '<text x="225" y="75" fill="var(--danger)" font-size="11" font-weight="700">L</text><text x="150" y="141" fill="var(--danger)" font-size="11" font-weight="700">L</text>',
              vars: '<code>y = z.left (20)</code> · <code>T2 = y.right (NULL)</code> kenara alındı',
              cap: '3) <strong>BF(30) = +2</strong>! Yön <strong>L → L (LL)</strong>. <code>y=20</code> seçilir, <code>T2=y.right (NULL)</code> kenara alınır.'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 46, cls: 'danger', bf: 'Sağa in', vtag: 'z' },
                { id: '20', x: 200, y: 112, cls: 'primary', bf: 'Köke çık', vtag: 'y', vside: 'left' },
                { id: '10', x: 125, y: 178, cls: '', bf: '', by: 34 },
                { id: 'T2', x: 265, y: 178, cls: 'primary', bf: '30.sola taşın!', vtag: 'T2' }
              ],
              edges: [['30', '20', 'active'], ['20', '10'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 215 56 Q 268 20 315 80" fill="none"/><polygon points="319,86 308,80 317,73" fill="var(--primary)"/>',
              vars: '<code>y.right = z</code> (20→30) · <code>z.left = T2</code> (30.sol ← NULL)',
              cap: '4) <strong>RightRotate(30):</strong> 20 köke çıkar, 30 onun sağına iner; <strong>T2 (NULL)</strong> 30\'un soluna taşınır!'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 52, cls: 'success', bf: 'Yeni Kök · 0 ✓', vtag: 'y' },
                { id: '10', x: 135, y: 136, cls: 'success', bf: '0 ✓', by: 34 },
                { id: '30', x: 325, y: 136, cls: 'success', bf: '0 ✓', vtag: 'z' },
                { id: 'T2', x: 268, y: 206, cls: 'success', bf: 'z.left oldu!', vtag: 'T2', vside: 'left' }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active'], ['30', 'T2', 'dashed']],
              vars: '<code>return y (20)</code> · <code>z.left = T2 (NULL)</code> · tüm <code>BF = 0</code> ✓',
              cap: '5) Tamamlandı! <strong>T2 (NULL)</strong> artık 30\'un sol çocuğu oldu (T2 dolu bir alt ağaç olsaydı da birebir buraya otururdu) ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 4. AVL RR (Track Up → Detect RR → LeftRotate + T2 NULL move) ---------------- */
      case 'avl-rr': {
        const apply = createTreeCanvas([
          { id: '10', label: '10', x: 185, y: 46 },
          { id: '20', label: '20', x: 260, y: 112 },
          { id: '30', label: '30', x: 335, y: 178 },
          { id: 'T2', label: 'T2(NULL)', x: 195, y: 178, shape: 'null' }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '10', x: 185, y: 46, cls: '', bf: '', vtag: 'z', vside: 'left' },
                { id: '20', x: 260, y: 112, cls: 'success', bf: 'BF = −1 ✓', vtag: 'y' },
                { id: '30', x: 335, y: 178, cls: 'success', bf: 'Yeni · 0 ✓', by: 34 },
                { id: 'T2', x: 195, y: 178, cls: '', bf: '', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '20'], ['20', '30'], ['20', 'T2', 'dashed']],
              vars: '<code>z = 10</code> · <code>y = 20</code> · <code>T2 = y.left (NULL)</code>',
              cap: '1) 30 eklendi. 20\'nin solunda <strong>T2 (NULL)</strong> var. Yukarı kontrol: <strong>BF(30)=0 ✓</strong>, <strong>BF(20)=−1 ✓</strong>.'
            },
            {
              nodes: [
                { id: '10', x: 185, y: 46, cls: 'danger', bf: 'KIRILMA! BF = −2', vtag: 'z', vside: 'left' },
                { id: '20', x: 260, y: 112, cls: 'warn', bf: '−1', vtag: 'y' },
                { id: '30', x: 335, y: 178, cls: '', bf: '0', by: 34 },
                { id: 'T2', x: 195, y: 178, cls: 'warn', bf: 'kenara al', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '20', 'danger'], ['20', '30', 'danger'], ['20', 'T2', 'dashed']],
              overlay: '<text x="235" y="75" fill="var(--danger)" font-size="11" font-weight="700">R</text><text x="310" y="141" fill="var(--danger)" font-size="11" font-weight="700">R</text>',
              vars: '<code>y = z.right (20)</code> · <code>T2 = y.left (NULL)</code> kenara alındı',
              cap: '2) <strong>BF(10) = −2</strong>! Yön <strong>R → R (RR)</strong>. <code>y=20</code> seçilir, <code>T2=y.left (NULL)</code> kenara alınır.'
            },
            {
              nodes: [
                { id: '10', x: 185, y: 46, cls: 'danger', bf: 'Sola in', vtag: 'z', vside: 'left' },
                { id: '20', x: 260, y: 112, cls: 'primary', bf: 'Köke çık', vtag: 'y' },
                { id: '30', x: 335, y: 178, cls: '', bf: '', by: 34 },
                { id: 'T2', x: 195, y: 178, cls: 'primary', bf: '10.sağa taşın!', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '20', 'active'], ['20', '30'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 245 56 Q 192 20 145 80" fill="none"/><polygon points="141,86 152,80 143,73" fill="var(--primary)"/>',
              vars: '<code>y.left = z</code> (20→10) · <code>z.right = T2</code> (10.sağ ← NULL)',
              cap: '3) <strong>LeftRotate(10):</strong> 20 köke çıkar, 10 sola iner; <strong>T2 (NULL)</strong> ise 10\'un sağına taşınır!'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 52, cls: 'success', bf: 'Yeni Kök · 0 ✓', vtag: 'y' },
                { id: '10', x: 135, y: 136, cls: 'success', bf: '0 ✓', vtag: 'z', vside: 'left' },
                { id: '30', x: 325, y: 136, cls: 'success', bf: '0 ✓', by: 34 },
                { id: 'T2', x: 192, y: 206, cls: 'success', bf: 'z.right oldu!', vtag: 'T2' }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active'], ['10', 'T2', 'dashed']],
              vars: '<code>return y (20)</code> · <code>z.right = T2 (NULL)</code> · tüm <code>BF = 0</code> ✓',
              cap: '4) Tamamlandı! <strong>T2 (NULL)</strong> 10\'un sağ çocuğu oldu, ağaç tam dengeli ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 5. AVL LR (2-Step Rotate + T2 NULL move) ---------------- */
      case 'avl-lr': {
        const apply = createTreeCanvas([
          { id: '30', label: '30', x: 275, y: 42 },
          { id: '10', label: '10', x: 165, y: 108 },
          { id: '20', label: '20', x: 240, y: 172 },
          { id: 'T2', label: 'T2(NULL)', x: 318, y: 214, shape: 'null' }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '30', x: 275, y: 42, cls: '', bf: '', vtag: 'z' },
                { id: '10', x: 165, y: 108, cls: 'success', bf: 'BF = −1 ✓', vtag: 'z.L', vside: 'left' },
                { id: '20', x: 240, y: 172, cls: 'success', bf: 'Yeni · 0 ✓', by: -26 },
                { id: 'T2', x: 318, y: 214, cls: '', bf: '', vtag: 'T2' }
              ],
              edges: [['30', '10'], ['10', '20'], ['20', 'T2', 'dashed']],
              vars: '<code>z = 30</code> · <code>z.left = 10</code> · <code>20.right = T2(NULL)</code>',
              cap: '1) 20 eklendi. 20\'nin sağında <strong>T2 (NULL)</strong> var. Yukarı kontrol: <strong>BF(20)=0 ✓</strong>, <strong>BF(10)=−1 ✓</strong>.'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 42, cls: 'danger', bf: 'KIRILMA! BF = +2', vtag: 'z' },
                { id: '10', x: 165, y: 108, cls: 'warn', bf: 'BF = −1 (ters!)', vtag: 'z.L', vside: 'left' },
                { id: '20', x: 240, y: 172, cls: 'primary', bf: '0', by: -26 },
                { id: 'T2', x: 318, y: 214, cls: '', bf: '', vtag: 'T2' }
              ],
              edges: [['30', '10', 'danger'], ['10', '20', 'danger'], ['20', 'T2', 'dashed']],
              overlay: '<text x="200" y="70" fill="var(--danger)" font-size="11" font-weight="700">L</text><text x="218" y="136" fill="var(--danger)" font-size="11" font-weight="700">R</text>',
              vars: '<code>BF(z) = +2</code> ve <code>BF(z.left) = -1 &lt; 0</code> → <strong>LR Zikzak!</strong>',
              cap: '2) 30\'da <strong>BF = +2</strong> kırıldı! Yön <strong>L → R (LR Zikzak)</strong> — önce alttaki (10, 20) ikilisini düzleştir!'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 42, cls: '', bf: 'Bekle', vtag: 'z' },
                { id: '10', x: 165, y: 108, cls: 'warn', bf: 'Sola in', vtag: 'z.L', vside: 'left' },
                { id: '20', x: 240, y: 172, cls: 'primary', bf: 'Yukarı çık', by: -26, vtag: 'y' },
                { id: 'T2', x: 318, y: 214, cls: '', bf: '', vtag: 'T2' }
              ],
              edges: [['30', '10'], ['10', '20', 'active'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 235 144 Q 190 104 146 152" fill="none"/><polygon points="142,157 153,152 145,145" fill="var(--primary)"/>',
              vars: '1. Hamle: <code>z.left = LeftRotate(10)</code> (20 yukarı, 10 sola)',
              cap: '3) <strong>1. Hamle: LeftRotate(10)</strong> — Sadece alttaki (10, 20) ikilisini sola çeviriyoruz.'
            },
            {
              nodes: [
                { id: '30', x: 275, y: 44, cls: 'danger', bf: 'Artık düz LL!', vtag: 'z' },
                { id: '20', x: 200, y: 112, cls: 'primary', bf: 'BF = +1', vtag: 'y', vside: 'left' },
                { id: '10', x: 125, y: 178, cls: '', bf: '0', by: 34 },
                { id: 'T2', x: 265, y: 178, cls: 'primary', bf: '30.sola gidecek', vtag: 'T2' }
              ],
              edges: [['30', '20', 'active'], ['20', '10', 'active'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 215 56 Q 268 20 315 80" fill="none"/><polygon points="319,86 308,80 317,73" fill="var(--primary)"/>',
              vars: '2. Hamle: <code>RightRotate(30)</code> · <code>y=20</code>, <code>T2=y.right(NULL)</code>',
              cap: '4) Düz <strong>LL</strong> oldu! Şimdi <strong>2. Hamle: RightRotate(30)</strong> → 20 köke çıkar, <strong>T2 (NULL)</strong> 30\'un soluna taşınır!'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 52, cls: 'success', bf: 'Yeni Kök · 0 ✓', vtag: 'y' },
                { id: '10', x: 135, y: 136, cls: 'success', bf: '0 ✓', by: 34 },
                { id: '30', x: 325, y: 136, cls: 'success', bf: '0 ✓', vtag: 'z' },
                { id: 'T2', x: 268, y: 206, cls: 'success', bf: 'z.left oldu!', vtag: 'T2', vside: 'left' }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active'], ['30', 'T2', 'dashed']],
              vars: '<code>return 20</code> · <code>30.left = T2(NULL)</code> · tüm <code>BF = 0</code> ✓',
              cap: '5) Tamamlandı! <strong>LeftRotate(10) + RightRotate(30)</strong> → 20 kökte, T2(NULL) 30.sola oturdu ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 5b. AVL RL (2-Step Rotate + T2 NULL move) ---------------- */
      case 'avl-rl': {
        const apply = createTreeCanvas([
          { id: '10', label: '10', x: 185, y: 42 },
          { id: '30', label: '30', x: 295, y: 108 },
          { id: '20', label: '20', x: 220, y: 172 },
          { id: 'T2', label: 'T2(NULL)', x: 142, y: 214, shape: 'null' }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '10', x: 185, y: 42, cls: '', bf: '', vtag: 'z', vside: 'left' },
                { id: '30', x: 295, y: 108, cls: 'success', bf: 'BF = +1 ✓', vtag: 'z.R' },
                { id: '20', x: 220, y: 172, cls: 'success', bf: 'Yeni · 0 ✓', by: -26 },
                { id: 'T2', x: 142, y: 214, cls: '', bf: '', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '30'], ['30', '20'], ['20', 'T2', 'dashed']],
              vars: '<code>z = 10</code> · <code>z.right = 30</code> · <code>20.left = T2(NULL)</code>',
              cap: '1) 20 eklendi. 20\'nin solunda <strong>T2 (NULL)</strong> var. Yukarı kontrol: <strong>BF(20)=0 ✓</strong>, <strong>BF(30)=+1 ✓</strong>.'
            },
            {
              nodes: [
                { id: '10', x: 185, y: 42, cls: 'danger', bf: 'KIRILMA! BF = −2', vtag: 'z', vside: 'left' },
                { id: '30', x: 295, y: 108, cls: 'warn', bf: 'BF = +1 (ters!)', vtag: 'z.R' },
                { id: '20', x: 220, y: 172, cls: 'primary', bf: '0', by: -26 },
                { id: 'T2', x: 142, y: 214, cls: '', bf: '', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '30', 'danger'], ['30', '20', 'danger'], ['20', 'T2', 'dashed']],
              overlay: '<text x="255" y="70" fill="var(--danger)" font-size="11" font-weight="700">R</text><text x="236" y="136" fill="var(--danger)" font-size="11" font-weight="700">L</text>',
              vars: '<code>BF(z) = -2</code> ve <code>BF(z.right) = +1 &gt; 0</code> → <strong>RL Zikzak!</strong>',
              cap: '2) 10\'da <strong>BF = −2</strong> kırıldı! Yön <strong>R → L (RL Zikzak)</strong> — önce alttaki (30, 20) ikilisini düzleştir!'
            },
            {
              nodes: [
                { id: '10', x: 185, y: 42, cls: '', bf: 'Bekle', vtag: 'z', vside: 'left' },
                { id: '30', x: 295, y: 108, cls: 'warn', bf: 'Sağa in', vtag: 'z.R' },
                { id: '20', x: 220, y: 172, cls: 'primary', bf: 'Yukarı çık', by: -26, vtag: 'y', vside: 'left' },
                { id: 'T2', x: 142, y: 214, cls: '', bf: '', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '30'], ['30', '20', 'active'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 225 144 Q 270 104 314 152" fill="none"/><polygon points="318,157 307,152 315,145" fill="var(--primary)"/>',
              vars: '1. Hamle: <code>z.right = RightRotate(30)</code> (20 yukarı, 30 sağa)',
              cap: '3) <strong>1. Hamle: RightRotate(30)</strong> — Sadece alttaki (30, 20) ikilisini sağa çeviriyoruz.'
            },
            {
              nodes: [
                { id: '10', x: 185, y: 44, cls: 'danger', bf: 'Artık düz RR!', vtag: 'z', vside: 'left' },
                { id: '20', x: 260, y: 112, cls: 'primary', bf: 'BF = −1', vtag: 'y' },
                { id: '30', x: 335, y: 178, cls: '', bf: '0', by: 34 },
                { id: 'T2', x: 195, y: 178, cls: 'primary', bf: '10.sağa gidecek', vtag: 'T2', vside: 'left' }
              ],
              edges: [['10', '20', 'active'], ['20', '30', 'active'], ['20', 'T2', 'dashed']],
              overlay: '<path class="sv-rot-arc" d="M 245 56 Q 192 20 145 80" fill="none"/><polygon points="141,86 152,80 143,73" fill="var(--primary)"/>',
              vars: '2. Hamle: <code>LeftRotate(10)</code> · <code>y=20</code>, <code>T2=y.left(NULL)</code>',
              cap: '4) Düz <strong>RR</strong> oldu! Şimdi <strong>2. Hamle: LeftRotate(10)</strong> → 20 köke çıkar, <strong>T2 (NULL)</strong> 10\'un sağına taşınır!'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 52, cls: 'success', bf: 'Yeni Kök · 0 ✓', vtag: 'y' },
                { id: '10', x: 135, y: 136, cls: 'success', bf: '0 ✓', vtag: 'z', vside: 'left' },
                { id: '30', x: 325, y: 136, cls: 'success', bf: '0 ✓', by: 34 },
                { id: 'T2', x: 192, y: 206, cls: 'success', bf: 'z.right oldu!', vtag: 'T2' }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active'], ['10', 'T2', 'dashed']],
              vars: '<code>return 20</code> · <code>10.right = T2(NULL)</code> · tüm <code>BF = 0</code> ✓',
              cap: '5) Tamamlandı! <strong>RightRotate(30) + LeftRotate(10)</strong> → 20 kökte, T2(NULL) 10.sağa oturdu ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 5c. AVL BIG EXAMPLE (100% Valid AVL before insert + mid-tree break + NON-NULL T2=25 move!) ---------------- */
      case 'avl-big': {
        const apply = createTreeCanvas([
          { id: '50', label: '50', x: 325, y: 28 },
          { id: '70', label: '70', x: 405, y: 78 },
          { id: '80', label: '80', x: 432, y: 132 },
          { id: '30', label: '30', x: 225, y: 78 },
          { id: '40', label: '40', x: 295, y: 132 },
          { id: '20', label: '20', x: 140, y: 132 },
          { id: '10', label: '10', x: 82, y: 184 },
          { id: '25', label: '25', x: 192, y: 184 },
          { id: '5', label: '5', x: 44, y: 230 }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '50', x: 325, y: 28, cls: '', bf: 'Kök (BF=+1)' },
                { id: '70', x: 405, y: 78, cls: '', bf: '' },
                { id: '80', x: 432, y: 132, cls: '', bf: '' },
                { id: '30', x: 225, y: 78, cls: '', bf: 'BF=+1' },
                { id: '40', x: 295, y: 132, cls: '', bf: '' },
                { id: '20', x: 140, y: 132, cls: '', bf: 'BF=0' },
                { id: '10', x: 82, y: 184, cls: '', bf: '' },
                { id: '25', x: 192, y: 184, cls: 'warn', bf: 'Dolu T2', by: 28, vtag: 'T2' },
                { id: '5', x: 44, y: 230, cls: 'primary', bf: 'Yeni!', by: -23 }
              ],
              edges: [['50', '30'], ['50', '70'], ['70', '80'], ['30', '20'], ['30', '40'], ['20', '10'], ['20', '25', 'active'], ['10', '5', 'active']],
              vars: 'Dengeli 4 katlı ağaca <code>5</code> eklendi · <code>25</code> = 20\'nin dolu sağ çocuğu (<strong>T2</strong>)',
              cap: '1) Başlangıçta tam dengeli olan ağaca <strong>5</strong> eklendi. Dikkat: 20\'nin sağında bu kez NULL değil, dolu <strong>25 (T2)</strong> var!'
            },
            {
              nodes: [
                { id: '50', x: 325, y: 28, cls: '', bf: 'Dokunma!' },
                { id: '70', x: 405, y: 78, cls: '', bf: '' },
                { id: '80', x: 432, y: 132, cls: '', bf: '' },
                { id: '30', x: 225, y: 78, cls: 'danger', bf: 'İLK KIRILMA (+2)', vtag: 'z' },
                { id: '40', x: 295, y: 132, cls: '', bf: 'h=1', by: 28 },
                { id: '20', x: 140, y: 132, cls: 'success', bf: 'BF=+1 ✓', vtag: 'y', vside: 'left' },
                { id: '10', x: 82, y: 184, cls: 'success', bf: '+1 ✓', by: -24 },
                { id: '25', x: 192, y: 184, cls: 'warn', bf: 'T2', by: 28, vtag: 'T2' },
                { id: '5', x: 44, y: 230, cls: 'success', bf: '0 ✓', by: -23 }
              ],
              edges: [['50', '30'], ['50', '70'], ['70', '80'], ['30', '20', 'danger'], ['30', '40'], ['20', '10', 'danger'], ['20', '25', 'active'], ['10', '5']],
              vars: '<code>BF(5)=0 ✓</code> → <code>BF(10)=+1 ✓</code> → <code>BF(20)=2-1=+1 ✓</code> → <code>BF(30)=3-1=+2 ✕</code> (LL!)',
              cap: '2) Yukarı çık: 5(0 ✓) → 10(+1 ✓) → 20(+1 ✓) → <strong>30\'da BF = 3−1 = +2 ✕</strong>! Kök 50\'ye değil, <strong>ilk bozulan 30\'a</strong> RightRotate(30) yapacağız.'
            },
            {
              nodes: [
                { id: '50', x: 330, y: 28, cls: 'success', bf: '50.left=20 · +1 ✓' },
                { id: '70', x: 405, y: 78, cls: 'success', bf: '' },
                { id: '80', x: 432, y: 132, cls: 'success', bf: '' },
                { id: '20', x: 205, y: 84, cls: 'success', bf: 'BF = 0 ✓', vtag: 'y', vside: 'left' },
                { id: '10', x: 115, y: 146, cls: 'success', bf: '+1 ✓', by: -24 },
                { id: '5', x: 65, y: 210, cls: 'success', bf: '0 ✓', by: 28 },
                { id: '30', x: 290, y: 146, cls: 'success', bf: 'BF = 0 ✓', vtag: 'z' },
                { id: '25', x: 242, y: 210, cls: 'primary', bf: '30.left oldu!', by: 28, vtag: 'T2', vside: 'left' },
                { id: '40', x: 342, y: 210, cls: 'success', bf: '0 ✓', by: 28 }
              ],
              edges: [['50', '20', 'active'], ['50', '70'], ['70', '80'], ['20', '10', 'active'], ['10', '5'], ['20', '30', 'active'], ['30', '25', 'active'], ['30', '40']],
              vars: '<code>50.left=20</code> · <code>20.right=30</code> · <code>30.left=25 (T2)</code> · Inorder: 5,10,20,25,30,40,50,70,80 ✓',
              cap: '3) <strong>RightRotate(30)</strong> bitti! Dolu <strong>25 (T2)</strong> 20\'nin sağından 30\'un soluna taşındı, kök 50 otomatik dengede kaldı ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 8a. RED-BLACK FROM SCRATCH (20 → 10 → 30 → 5 + Recolor!) ---------------- */
      case 'rb-build': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 460 225" role="img">
            <line id="rbe1" x1="230" y1="46" x2="145" y2="114" class="sv-edge"/>
            <line id="rbe2" x1="230" y1="46" x2="315" y2="114" class="sv-edge"/>
            <line id="rbe3" x1="145" y1="114" x2="90" y2="182" class="sv-edge"/>

            <g id="rbg20" transform="translate(230,46)">
              <circle id="rbc20" r="20" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">20</text>
              <text id="rbl20" y="-26" text-anchor="middle" class="sv-callout"></text>
            </g>
            <g id="rbg10" transform="translate(145,114)">
              <circle id="rbc10" r="20" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">10</text>
              <text id="rbl10" x="-64" y="4" text-anchor="middle" class="sv-callout"></text>
            </g>
            <g id="rbg30" transform="translate(315,114)">
              <circle id="rbc30" r="20" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">30</text>
              <text id="rbl30" x="64" y="4" text-anchor="middle" class="sv-callout"></text>
            </g>
            <g id="rbg5" transform="translate(90,182)">
              <circle id="rbc5" r="19" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/>
              <text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">5</text>
              <text id="rbl5" y="32" text-anchor="middle" class="sv-callout"></text>
            </g>
          </svg>
          <div class="sv-struct-bar" id="rbBuildBar"></div>
        `;
        const BLACK = { fill: '#1e293b', stroke: '#94a3b8' };
        const RED = { fill: '#dc2626', stroke: '#fca5a5' };
        setupSim(
          [
            {
              show: ['20'], edges: [], c: { 20: BLACK }, lbl: { 20: 'İlk düğüm → Kök = SİYAH' },
              bar: 'Adım 1: 20 eklendi (Kök daima Siyah olur)',
              vars: '<code>x = 20 (root)</code> → <code>x.color = SİYAH</code>',
              cap: '1) Boş ağaca <strong>20</strong> ekledik. İlk düğüm (kök) her zaman <strong>Siyah</strong> boyanır.'
            },
            {
              show: ['20', '10'], edges: ['rbe1'], c: { 20: BLACK, 10: RED }, lbl: { 20: 'Baba = Siyah', 10: 'Yeni → KIRMIZI ✓' },
              bar: 'Adım 2: 10 Kırmızı doğdu → Babası (20) Siyah → Sorun yok ✓',
              vars: '<code>x = 10</code> → <code>KIRMIZI</code> · <code>parent(20) == SİYAH</code> → bitti ✓',
              cap: '2) <strong>10</strong> ekledik: Her yeni düğüm <strong>Kırmızı</strong> doğar (Siyah sayısını bozmamak için!). Babası 20 Siyah → <strong>Sorun yok ✓</strong>'
            },
            {
              show: ['20', '10', '30'], edges: ['rbe1', 'rbe2'], c: { 20: BLACK, 10: RED, 30: RED }, lbl: { 20: 'Siyah', 10: 'Kırmızı', 30: 'Yeni → KIRMIZI ✓' },
              bar: 'Adım 3: 30 Kırmızı doğdu → Babası (20) Siyah → Sorun yok ✓',
              vars: '<code>x = 30</code> → <code>KIRMIZI</code> · <code>parent(20) == SİYAH</code> → bitti ✓',
              cap: '3) <strong>30</strong> ekledik: Yine <strong>Kırmızı</strong> doğdu. Babası 20 Siyah olduğu için hiç kural bozulmadı ✓'
            },
            {
              show: ['20', '10', '30', '5'], edges: ['rbe1', 'rbe2', 'rbe3'], badEdge: 'rbe3',
              c: { 20: BLACK, 10: RED, 30: RED, 5: RED }, lbl: { 20: 'Dede', 10: 'Baba (Kırmızı!)', 30: 'Amca (Kırmızı!)', 5: 'Yeni (Kırmızı!) ✕' },
              bar: 'HATA ✕: 5 (Kırmızı) + Babası 10 (Kırmızı) üst üste geldi! Amcaya (30) bak!',
              vars: '<code>x=5 (K)</code> + <code>baba=10 (K)</code> → ÇAKIŞMA! <code>amca=30 (KIRMIZI)</code>',
              cap: '4) <strong>5</strong> ekledik (Kırmızı doğdu). AMA babası <strong>10 da Kırmızı!</strong> İki Kırmızı üst üste yasak → hemen <strong>Amcaya (30)</strong> baktık: Amca Kırmızı!'
            },
            {
              show: ['20', '10', '30', '5'], edges: ['rbe1', 'rbe2', 'rbe3'],
              c: { 20: BLACK, 10: BLACK, 30: BLACK, 5: RED }, lbl: { 20: 'Dede (Kök → Siyah)', 10: 'SİYAH oldu ✓', 30: 'SİYAH oldu ✓', 5: 'Kırmızı ✓' },
              bar: 'DÜZELDİ ✓: Amca Kırmızı olduğu için ROTASYON YOK — sadece Baba + Amca Siyah boyandı!',
              vars: '<code>baba(10)=SİYAH</code> · <code>amca(30)=SİYAH</code> · <code>root(20)=SİYAH</code> ✓',
              cap: '5) <strong>Çözüm (Recolor):</strong> Baba (10) ve Amca (30) <strong>Siyah</strong> yapıldı, kök (20) Siyah kaldı. <strong>Tek bir rotasyon bile yapmadan düzeldi ✓</strong>'
            }
          ],
          (s) => {
            ['20', '10', '30', '5'].forEach((id) => {
              const g = stage.querySelector('#rbg' + id);
              g.style.opacity = s.show.includes(id) ? '1' : '0';
              const col = s.c[id];
              if (col) {
                const ci = stage.querySelector('#rbc' + id);
                ci.setAttribute('fill', col.fill);
                ci.setAttribute('stroke', col.stroke);
              }
              stage.querySelector('#rbl' + id).textContent = s.lbl[id] || '';
            });
            ['rbe1', 'rbe2', 'rbe3'].forEach((e) => {
              const el = stage.querySelector('#' + e);
              el.style.opacity = s.edges.includes(e) ? '1' : '0';
              el.setAttribute('class', e === s.badEdge ? 'sv-edge danger' : 'sv-edge');
            });
            stage.querySelector('#rbBuildBar').textContent = s.bar;
          }
        );
        break;
      }

      /* ---------------- 8b. RED-BLACK ROTATE + RECOLOR (When Uncle is NIL/Black) ---------------- */
      case 'rb-rotate': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 460 225" role="img">
            <g class="sv-edges"></g>
            <g class="sv-overlay"></g>
            <g class="sv-nodes">
              <g id="rrg30" class="sv-node" style="transform:translate(270px,46px)"><circle id="rrc30" r="20" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">30</text><text id="rrl30" y="-26" text-anchor="middle" class="sv-callout"></text></g>
              <g id="rrg20" class="sv-node" style="transform:translate(190px,112px)"><circle id="rrc20" r="20" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">20</text><text id="rrl20" x="-58" y="4" text-anchor="middle" class="sv-callout"></text></g>
              <g id="rrg10" class="sv-node" style="transform:translate(115px,178px)"><circle id="rrc10" r="20" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">10</text><text id="rrl10" y="32" text-anchor="middle" class="sv-callout"></text></g>
              <g id="rrgNil" class="sv-node" style="transform:translate(345px,112px)"><rect x="-26" y="-12" width="52" height="24" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-dasharray="3 3"/><text y="4" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="700">NIL (S)</text><text id="rrlNil" y="27" text-anchor="middle" class="sv-callout"></text></g>
            </g>
          </svg>
        `;
        const gEdges = stage.querySelector('.sv-edges');
        const gOver = stage.querySelector('.sv-overlay');
        const BLACK = { fill: '#1e293b', stroke: '#94a3b8' };
        const RED = { fill: '#dc2626', stroke: '#fca5a5' };
        setupSim(
          [
            {
              pos: { 30: [270, 46], 20: [190, 112], 10: [115, 178], Nil: [345, 112] },
              col: { 30: BLACK, 20: RED, 10: RED }, showNil: true,
              edges: [[270, 46, 190, 112, ''], [190, 112, 115, 178, 'danger'], [270, 46, 345, 112, 'dashed']],
              lbl: { 30: 'Dede (Siyah)', 20: 'Baba (K!)', 10: 'Yeni (K!) ✕', Nil: 'Amca = SİYAH (NIL)' },
              overlay: '',
              cap: '1) <strong>10</strong> Kırmızı doğdu → Babası <strong>20</strong> de Kırmızı (HATA ✕)! Amcaya (30\'un sağı) baktık: boş yani <strong>NIL (Siyah)</strong>.'
            },
            {
              pos: { 30: [270, 46], 20: [190, 112], 10: [115, 178], Nil: [345, 112] },
              col: { 30: BLACK, 20: RED, 10: RED }, showNil: true,
              edges: [[270, 46, 190, 112, 'active'], [190, 112, 115, 178, 'active'], [270, 46, 345, 112, 'dashed']],
              lbl: { 30: 'RightRotate(30)', 20: 'Tepeye çık', 10: '', Nil: '' },
              overlay: '<path class="sv-rot-arc" d="M 205 56 Q 260 18 308 78" fill="none"/><polygon points="312,84 301,78 310,71" fill="var(--primary)"/>',
              cap: '2) Amca Siyah/NIL olduğu için <strong>sadece boyama yetmez</strong> → AVL\'deki gibi <strong>RightRotate(30)</strong> yapacağız!'
            },
            {
              pos: { 20: [230, 56], 10: [140, 152], 30: [320, 152], Nil: [380, 205] },
              col: { 20: RED, 10: RED, 30: BLACK }, showNil: false,
              edges: [[230, 56, 140, 152, 'active'], [230, 56, 320, 152, 'active']],
              lbl: { 20: 'Şimdi boya → SİYAH!', 10: 'Kırmızı', 30: 'Şimdi boya → KIRMIZI!' },
              overlay: '',
              cap: '3) Döndükten sonra 20 tepeye çıktı, 30 sağa indi. Şimdi son hamle: <strong>Yeni tepe Siyah, iki çocuğu Kırmızı</strong>!'
            },
            {
              pos: { 20: [230, 56], 10: [140, 152], 30: [320, 152], Nil: [380, 205] },
              col: { 20: BLACK, 10: RED, 30: RED }, showNil: false,
              edges: [[230, 56, 140, 152, 'success'], [230, 56, 320, 152, 'success']],
              lbl: { 20: 'Siyah ✓', 10: 'Kırmızı ✓', 30: 'Kırmızı ✓' },
              overlay: '',
              cap: '4) Tamam! Art arda 2 Kırmızı yok, her yolda 1 Siyah (20) var → <strong>Tertemiz dengeli Red-Black ✓</strong>'
            }
          ],
          (s) => {
            ['30', '20', '10', 'Nil'].forEach((k) => {
              const g = stage.querySelector('#rrg' + k);
              const [x, y] = s.pos[k];
              g.style.transform = `translate(${x}px, ${y}px)`;
              if (k === 'Nil') g.style.opacity = s.showNil ? '1' : '0';
              if (s.col[k]) {
                const ci = stage.querySelector('#rrc' + k);
                ci.setAttribute('fill', s.col[k].fill);
                ci.setAttribute('stroke', s.col[k].stroke);
              }
              stage.querySelector('#rrl' + k).textContent = s.lbl[k] || '';
            });
            gEdges.innerHTML = s.edges
              .map(([x1, y1, x2, y2, cls]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="sv-edge ${cls}"/>`)
              .join('');
            gOver.innerHTML = s.overlay || '';
          }
        );
        break;
      }

      /* ---------------- 8c. RED-BLACK PATH COMPARISON (Why Long=4 & Short=2 Both Have 2 Blacks!) ---------------- */
      case 'rb-paths': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 460 250" role="img">
            <line id="rbb-1" x1="250" y1="32" x2="150" y2="86" class="sv-edge"/>
            <line id="rbb-2" x1="250" y1="32" x2="350" y2="86" class="sv-edge"/>
            <line id="rbb-3" x1="150" y1="86" x2="90" y2="142" class="sv-edge"/>
            <line id="rbb-4" x1="150" y1="86" x2="210" y2="142" class="sv-edge"/>
            <line id="rbb-5" x1="90" y1="142" x2="52" y2="198" class="sv-edge"/>
            <line id="rbb-6" x1="90" y1="142" x2="128" y2="198" class="sv-edge dashed"/>
            <line id="rbb-7" x1="350" y1="86" x2="305" y2="142" class="sv-edge dashed"/>
            <line id="rbb-8" x1="350" y1="86" x2="395" y2="142" class="sv-edge"/>

            <g transform="translate(250,32)"><circle id="rbn40" r="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">40</text><text id="rbl40" y="-23" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(150,86)"><circle id="rbn20" r="18" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">20</text><text id="rbl20" x="-52" y="4" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(350,86)"><circle id="rbn60" r="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">60</text><text id="rbl60" x="58" y="4" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(90,142)"><circle id="rbn10" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">10</text><text id="rbl10" x="-46" y="4" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(210,142)"><circle id="rbn30" r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">30</text><text id="rbl30" y="30" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(52,198)"><circle id="rbn5" r="16" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">5</text><text id="rbl5" y="29" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(128,198)"><rect x="-15" y="-10" width="30" height="20" rx="4" fill="#1e293b"/><text y="3.5" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700">NIL</text></g>
            <g transform="translate(305,142)"><rect id="rbNil60" x="-16" y="-10" width="32" height="20" rx="4" fill="#1e293b" stroke="#94a3b8"/><text y="3.5" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700">NIL</text><text id="rblNil60" y="26" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(395,142)"><circle id="rbn70" r="16" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">70</text><text id="rbl70" y="29" text-anchor="middle" class="sv-callout"></text></g>
          </svg>
          <div class="sv-struct-bar" id="rbbBar"></div>
        `;
        setupSim(
          [
            {
              hi: ['#rbn40', '#rbn5', '#rbn60'], edges: ['#rbb-1', '#rbb-3', '#rbb-5', '#rbb-2', '#rbb-7'], eCls: 'active',
              lbl: { 5: 'Derinlik = 4', Nil60: 'Derinlik = 2' },
              bar: 'Soru: Sol yol 4 düğüm uzun, Sağ yol 2 düğüm kısa! Bu ağaç dengeli mi?',
              cap: '1) Kıyaslama <strong>derinliğe göre DEĞİL</strong>: Sol yol 4 düğüm, sağ yol 2 düğüm! Biz <strong>kökten en alttaki HER NIL çıkışına</strong> giden yollardaki <strong>Siyah sayısını</strong> kıyaslıyoruz.'
            },
            {
              hi: ['#rbn40', '#rbn20', '#rbn10', '#rbn5'], edges: ['#rbb-1', '#rbb-3', '#rbb-5'], eCls: 'success',
              lbl: { 40: '+1 (S)', 20: '+0 (K)', 10: '+1 (S)', 5: '+0 (K)' },
              bar: 'En Uzun Yol (4 düğüm): 40(+1) → 20(+0) → 10(+1) → 5(+0) = 2 SİYAH ✓',
              cap: '2) <strong>En Uzun Sol Yolu</strong> saydık: Kırmızılar (+0) sayılmaz → <strong>1 + 0 + 1 + 0 = 2 Siyah</strong>!'
            },
            {
              hi: ['#rbn40', '#rbn60'], edges: ['#rbb-2', '#rbb-7'], eCls: 'success',
              lbl: { 40: '+1 (S)', 60: '+1 (S, üst üste serbest!)', Nil60: 'Boş uç = NIL' },
              bar: 'En Kısa Yol (2 düğüm): 40(+1) → 60(+1) → NIL = 2 SİYAH ✓',
              cap: '3) <strong>En Kısa Sağ Yolu</strong> saydık: 40(S) → 60(S) → boş sol uç (NIL). İki Siyah üst üste serbest! Toplam = <strong>2 Siyah</strong>!'
            },
            {
              hi: ['#rbn40', '#rbn20', '#rbn10', '#rbn5', '#rbn60'], edges: ['#rbb-1', '#rbb-3', '#rbb-5', '#rbb-2', '#rbb-7'], eCls: 'success',
              lbl: { 40: '2 = 2 ✓', 5: 'Max 4 düğüm', Nil60: 'Min 2 düğüm' },
              bar: 'SIRRI BU: 2 Siyahlı yola en fazla 2 Kırmızı sığar ⇒ En uzun (4) ≤ 2 × En kısa (2) ✓',
              cap: '4) <strong>İşte bütün mantık:</strong> İki Kırmızı yan yana gelemediği için 2 Siyahlı bir yol en fazla 4 düğüm uzayabilir → <strong>en uzun yol en kısanın asla 2 katını geçmez ✓</strong>'
            }
          ],
          (s) => {
            ['#rbn40', '#rbn20', '#rbn60', '#rbn10', '#rbn30', '#rbn5', '#rbn70'].forEach((id) => {
              const el = stage.querySelector(id);
              const on = s.hi.includes(id);
              const isRed = ['#rbn20', '#rbn5', '#rbn70'].includes(id);
              el.setAttribute('stroke-width', on ? '4' : '2');
              el.setAttribute('stroke', on ? '#f59e0b' : (isRed ? '#fca5a5' : '#94a3b8'));
            });
            ['#rbb-1', '#rbb-2', '#rbb-3', '#rbb-4', '#rbb-5', '#rbb-6', '#rbb-7', '#rbb-8'].forEach((id) => {
              const base = ['#rbb-6', '#rbb-7'].includes(id) ? 'sv-edge dashed' : 'sv-edge';
              stage.querySelector(id).setAttribute('class', s.edges.includes(id) ? `sv-edge ${s.eCls}` : base);
            });
            ['40', '20', '60', '10', '30', '5', '70', 'Nil60'].forEach((k) => {
              const el = stage.querySelector('#rbl' + k);
              if (el) el.textContent = s.lbl[k] || '';
            });
            stage.querySelector('#rbbBar').textContent = s.bar;
          }
        );
        break;
      }

      /* ---------------- 21b. DIJKSTRA BIG EXAMPLE (6 Nodes, Double Relaxation of E!) ---------------- */
      case 'dijkstra-big': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 460 210" role="img">
            <line id="db-ab" x1="55" y1="105" x2="155" y2="42" class="sv-edge"/><text x="95" y="62" class="sv-w">2</text>
            <line id="db-ac" x1="55" y1="105" x2="155" y2="168" class="sv-edge"/><text x="95" y="152" class="sv-w">4</text>
            <line id="db-bc" x1="155" y1="42" x2="155" y2="168" class="sv-edge"/><text x="166" y="108" class="sv-w">1</text>
            <line id="db-bd" x1="155" y1="42" x2="290" y2="42" class="sv-edge"/><text x="222" y="34" class="sv-w">5</text>
            <line id="db-be" x1="155" y1="42" x2="290" y2="168" class="sv-edge"/><text x="234" y="96" class="sv-w">8</text>
            <line id="db-ce" x1="155" y1="168" x2="290" y2="168" class="sv-edge"/><text x="222" y="184" class="sv-w">4</text>
            <line id="db-de" x1="290" y1="42" x2="290" y2="168" class="sv-edge"/><text x="302" y="108" class="sv-w">1</text>
            <line id="db-cd" x1="155" y1="168" x2="290" y2="42" class="sv-edge"/><text x="208" y="114" class="sv-w">2</text>
            <line id="db-ef" x1="290" y1="168" x2="405" y2="105" class="sv-edge"/><text x="358" y="152" class="sv-w">2</text>

            <g transform="translate(55,105)"><circle id="dbn-A" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text><text id="dbl-A" y="-23" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(155,42)"><circle id="dbn-B" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="dbl-B" y="-23" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(155,168)"><circle id="dbn-C" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text><text id="dbl-C" y="32" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(290,42)"><circle id="dbn-D" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text><text id="dbl-D" y="-23" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(290,168)"><circle id="dbn-E" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">E</text><text id="dbl-E" y="32" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(405,105)"><circle id="dbn-F" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">F</text><text id="dbl-F" y="-23" text-anchor="middle" class="sv-badge"></text></g>
          </svg>
        `;
        setupSim(
          [
            { n: { A: 'success', B: 'warn', C: 'warn' }, d: { A: '0 ✓', B: '2(A)', C: '4(A)', D: '∞', E: '∞', F: '∞' }, e: ['db-ab', 'db-ac'], cap: '1) A(0) kesinleşti → B=2, C=4. Şimdi en küçük B(2) seçilir.' },
            { n: { A: 'success', B: 'success', C: 'primary', D: 'warn', E: 'warn' }, d: { A: '0 ✓', B: '2 ✓', C: '4→3(B)', D: '7(B)', E: '10(B)', F: '∞' }, e: ['db-ab', 'db-bc', 'db-bd', 'db-be'], cap: '2) B(2) kesinleşti → C=3, D=7, <strong>E ilk kez 10(B)</strong> oldu!' },
            { n: { A: 'success', B: 'success', C: 'success', D: 'primary', E: 'primary' }, d: { A: '0 ✓', B: '2 ✓', C: '3 ✓', D: '7→5(C)', E: '10→7(C)', F: '∞' }, e: ['db-ab', 'db-bc', 'db-cd', 'db-ce'], cap: '3) C(3) kesinleşti → D=5(C), <strong>E ikinci kez gevşetildi: 10 → 7(C)!</strong>' },
            { n: { A: 'success', B: 'success', C: 'success', D: 'success', E: 'primary', F: '' }, d: { A: '0 ✓', B: '2 ✓', C: '3 ✓', D: '5 ✓', E: '7→6(D)!', F: '∞' }, e: ['db-ab', 'db-bc', 'db-cd', 'db-de'], cap: '4) D(5) kesinleşti → 5+1=6 &lt; 7! <strong>E üçüncü kez güncellendi: 7 → 6(D)!</strong>' },
            { n: { A: 'success', B: 'success', C: 'success', D: 'success', E: 'success', F: 'success' }, d: { A: '0 ✓', B: '2 ✓', C: '3 ✓', D: '5 ✓', E: '6 ✓', F: '8(E) ✓' }, e: ['db-ab', 'db-bc', 'db-cd', 'db-de', 'db-ef'], cap: '5) E(6) kesinleşti → F = 6+2 = <strong>8</strong>! En kısa yol: <strong>A → B → C → D → E → F (8)</strong> ✓' }
          ],
          (s) => {
            ['A', 'B', 'C', 'D', 'E', 'F'].forEach((k) => {
              stage.querySelector('#dbn-' + k).setAttribute('class', `sv-circle ${s.n[k] || ''}`);
              stage.querySelector('#dbl-' + k).textContent = s.d[k] || '';
            });
            ['db-ab', 'db-ac', 'db-bc', 'db-bd', 'db-be', 'db-ce', 'db-de', 'db-cd', 'db-ef'].forEach((id) => {
              stage.querySelector('#' + id).setAttribute('class', `sv-edge ${s.e.includes(id) ? 'active' : ''}`);
            });
          }
        );
        break;
      }

      /* ---------------- 6. AVL INORDER ---------------- */
      case 'avl-inorder': {
        const apply = createTreeCanvas([
          { id: '20', label: '20', x: 230, y: 58 },
          { id: '10', label: '10', x: 140, y: 158 },
          { id: '30', label: '30', x: 320, y: 158 }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '20', x: 230, y: 58, cls: '', bf: 'Kök (2.)' },
                { id: '10', x: 140, y: 158, cls: 'primary', bf: 'Sol (1.)', by: 34, vtag: 'u', vside: 'left' },
                { id: '30', x: 320, y: 158, cls: '', bf: 'Sağ (3.)', by: 34 }
              ],
              edges: [['20', '10'], ['20', '30']],
              vars: '<code>Inorder(20.left)</code> → <code>print(10)</code>',
              cap: '1) Inorder daima en soldan başlar → <strong>10</strong>'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 58, cls: 'primary', bf: 'Kök (2.)', vtag: 'u' },
                { id: '10', x: 140, y: 158, cls: 'success', bf: '✓ 10', by: 34 },
                { id: '30', x: 320, y: 158, cls: '', bf: 'Sağ (3.)', by: 34 }
              ],
              edges: [['20', '10', 'active'], ['20', '30']],
              vars: '<code>print(20)</code> → çıktı: <code>10, 20</code>',
              cap: '2) Kökü oku → <strong>10 → 20</strong>'
            },
            {
              nodes: [
                { id: '20', x: 230, y: 58, cls: 'success', bf: '✓ 20' },
                { id: '10', x: 140, y: 158, cls: 'success', bf: '✓ 10', by: 34 },
                { id: '30', x: 320, y: 158, cls: 'success', bf: '✓ 30', by: 34, vtag: 'u' }
              ],
              edges: [['20', '10', 'active'], ['20', '30', 'active']],
              vars: '<code>Inorder(20.right)</code> → <code>print(30)</code> → <code>[10, 20, 30]</code> ✓',
              cap: '3) Sağı oku → <strong>10 → 20 → 30</strong> (Küçükten büyüğe sıralı ✓ Rotasyon kesinlikle doğru!)'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 9. AVL vs RB COMPARE ---------------- */
      case 'rb-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title">AVL Ağacı</div>
              <div class="sv-bar-row"><span>Arama Hızı</span><div class="sv-bar"><div class="sv-bar-fill primary" id="bAvl1" style="width:0%"></div></div></div>
              <div class="sv-bar-row"><span>Az Rotasyon (Ekle/Sil)</span><div class="sv-bar"><div class="sv-bar-fill warn" id="bAvl2" style="width:0%"></div></div></div>
              <div class="sv-mini-foot">Arama yoğun</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title">Red-Black</div>
              <div class="sv-bar-row"><span>Arama Hızı</span><div class="sv-bar"><div class="sv-bar-fill primary" id="bRb1" style="width:0%"></div></div></div>
              <div class="sv-bar-row"><span>Az Rotasyon (Ekle/Sil)</span><div class="sv-bar"><div class="sv-bar-fill success" id="bRb2" style="width:0%"></div></div></div>
              <div class="sv-mini-foot">Ekleme/silme yoğun</div>
            </div>
          </div>
        `;
        setupSim(
          [
            { a1: '95%', a2: '0%', r1: '82%', r2: '0%', cap: '1) Arama/okuma hızında <strong>AVL</strong> daha katı dengeli olduğu için biraz daha sığ ve hızlıdır.' },
            { a1: '95%', a2: '55%', r1: '82%', r2: '94%', cap: '2) Sık ekleme/silmede <strong>Red-Black</strong> daha az rotasyon yaptığı için açık ara avantajlıdır.' }
          ],
          (s) => {
            stage.querySelector('#bAvl1').style.width = s.a1;
            stage.querySelector('#bAvl2').style.width = s.a2;
            stage.querySelector('#bRb1').style.width = s.r1;
            stage.querySelector('#bRb2').style.width = s.r2;
          }
        );
        break;
      }

      /* ---------------- 9b. 2-3 TREE SPLIT SIMULATION ---------------- */
      case 'tree-23': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 440 195" role="img">
            <g id="t23-s1">
              <rect x="170" y="72" width="100" height="36" rx="8" class="sv-null-rect" style="stroke-dasharray:none;stroke:var(--primary);fill:var(--primary-soft)"/>
              <text x="220" y="95" text-anchor="middle" class="sv-label">10  |  20</text>
              <text x="220" y="58" text-anchor="middle" class="sv-callout">3-Düğüm (2 anahtar)</text>
            </g>
            <g id="t23-s2" style="opacity:0">
              <rect x="145" y="72" width="150" height="36" rx="8" class="sv-null-rect" style="stroke-dasharray:none;stroke:var(--danger);fill:var(--danger-soft)"/>
              <text x="220" y="95" text-anchor="middle" class="sv-label">10  |  20  |  30</text>
              <text x="220" y="58" text-anchor="middle" class="sv-callout" style="fill:var(--danger)">TAŞTI! Ortanca 20 yukarı çıkar ↑</text>
            </g>
            <g id="t23-s3" style="opacity:0">
              <line x1="220" y1="68" x2="145" y2="142" class="sv-edge success"/>
              <line x1="220" y1="68" x2="295" y2="142" class="sv-edge success"/>
              <rect x="190" y="36" width="60" height="34" rx="8" class="sv-null-rect" style="stroke-dasharray:none;stroke:var(--success);fill:var(--success-soft)"/>
              <text x="220" y="58" text-anchor="middle" class="sv-label">20</text>
              <rect x="115" y="136" width="60" height="34" rx="8" class="sv-null-rect" style="stroke-dasharray:none;stroke:var(--primary);fill:var(--bg-page)"/>
              <text x="145" y="158" text-anchor="middle" class="sv-label">10</text>
              <rect x="265" y="136" width="60" height="34" rx="8" class="sv-null-rect" style="stroke-dasharray:none;stroke:var(--primary);fill:var(--bg-page)"/>
              <text x="295" y="158" text-anchor="middle" class="sv-label">30</text>
              <text x="220" y="24" text-anchor="middle" class="sv-callout" style="fill:var(--success)">Tüm yapraklar aynı seviyede ✓</text>
            </g>
          </svg>
        `;
        setupSim(
          [
            { a: 1, b: 0, c: 0, cap: '1) Bir düğüm en fazla 2 anahtar (10 | 20) tutabilir — buna <strong>3-Düğüm</strong> denir.' },
            { a: 0, b: 1, c: 0, cap: '2) <strong>30</strong> eklenince düğüm 3 anahtara ulaşıp <strong>taşar (10 | 20 | 30)</strong>!' },
            { a: 0, b: 0, c: 1, cap: '3) <strong>Bölünme (Split):</strong> Ortanca <strong>20 yukarı</strong> yeni kök olur; 10 ve 30 eşit derinlikte iki yaprak olur ✓' }
          ],
          (s) => {
            stage.querySelector('#t23-s1').style.opacity = s.a;
            stage.querySelector('#t23-s2').style.opacity = s.b;
            stage.querySelector('#t23-s3').style.opacity = s.c;
          }
        );
        break;
      }

      /* ---------------- 10. TRIE BUILD (Word-by-Word Interactive + Live Status Bar) ---------------- */
      case 'trie-build': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 205" role="img">
            <line id="te-a" x1="210" y1="30" x2="140" y2="78" class="sv-edge sv-draw-edge"/>
            <line id="te-e" x1="210" y1="30" x2="295" y2="78" class="sv-edge sv-draw-edge"/>
            <line id="te-l" x1="140" y1="78" x2="100" y2="128" class="sv-edge sv-draw-edge"/>
            <line id="te-t" x1="140" y1="78" x2="180" y2="128" class="sv-edge sv-draw-edge"/>
            <line id="te-i" x1="100" y1="128" x2="100" y2="176" class="sv-edge sv-draw-edge"/>
            <line id="te-v" x1="295" y1="78" x2="295" y2="128" class="sv-edge sv-draw-edge"/>

            <g transform="translate(210,30)"><circle r="16" class="sv-circle primary"/><text y="4" text-anchor="middle" class="sv-label" style="font-size:10px">Kök</text></g>
            <g id="tn-a" class="sv-pop" transform="translate(140,78)"><circle r="15" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">a</text></g>
            <g id="tn-l" class="sv-pop" transform="translate(100,128)"><circle r="15" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">l*</text></g>
            <g id="tn-i" class="sv-pop" transform="translate(100,176)"><circle r="15" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">i*</text></g>
            <g id="tn-t" class="sv-pop" transform="translate(180,128)"><circle r="15" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">t*</text></g>
            <g id="tn-e" class="sv-pop" transform="translate(295,78)"><circle r="15" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">e</text></g>
            <g id="tn-v" class="sv-pop" transform="translate(295,128)"><circle r="15" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">v*</text></g>
          </svg>
          <div class="sv-struct-bar" id="trieBar"></div>
        `;
        const allIds = ['te-a', 'tn-a', 'te-l', 'tn-l', 'te-i', 'tn-i', 'te-t', 'tn-t', 'te-e', 'tn-e', 'te-v', 'tn-v'];
        setupSim(
          [
            { show: [], bar: 'Eklenen kelimeler: [ ] (Sadece boş kök var)', vars: '<code>curr = root</code>', cap: '1) Başlangıç: Yalnızca boş <strong>Kök</strong> düğümü var.' },
            { show: ['te-a', 'tn-a', 'te-l', 'tn-l'], bar: 'Eklendi: "al" (2 adım) · Sözlük: [al]', vars: '<code>word="al"</code> → <code>curr=l</code> · <code>isEndOfWord=true</code>', cap: '2) <strong>"al"</strong> eklendi → Kök → a → <strong>l*</strong> (kelime sonu işaretlendi).' },
            { show: ['te-a', 'tn-a', 'te-l', 'tn-l', 'te-i', 'tn-i'], bar: 'Eklendi: "ali" ("al" dalını paylaştı!) · Sözlük: [al, ali]', vars: '<code>word="ali"</code> → <code>curr=i</code> · <code>isEndOfWord=true</code>', cap: '3) <strong>"ali"</strong> eklendi → mevcut <strong>a → l</strong> dalı paylaşıldı, altına <strong>i*</strong> eklendi!' },
            { show: ['te-a', 'tn-a', 'te-l', 'tn-l', 'te-i', 'tn-i', 'te-t', 'tn-t'], bar: 'Eklendi: "at" ("a" ortak, sağa ayrıldı) · Sözlük: [al, ali, at]', vars: '<code>word="at"</code> → <code>curr=t</code> · <code>isEndOfWord=true</code>', cap: '4) <strong>"at"</strong> eklendi → <strong>a</strong> düğümünden sağa yeni dal açıldı: <strong>t*</strong>.' },
            { show: allIds, bar: 'Eklendi: "ev" · Toplam 4 kelime, her arama daima O(L) ✓', vars: '<code>word="ev"</code> → <code>curr=v</code> · <code>isEndOfWord=true</code>', cap: '5) <strong>"ev"</strong> eklendi → Kökten yeni <strong>e → v*</strong> dalı. Her arama yalnızca <strong>O(L)</strong>!' }
          ],
          (s) => {
            allIds.forEach((id) => {
              stage.querySelector('#' + id)?.classList.toggle('shown', s.show.includes(id));
            });
            stage.querySelector('#trieBar').textContent = s.bar;
          }
        );
        break;
      }

      /* ---------------- 11. GRAPH PREREQ (Count Edges, Degree, Cycle) ---------------- */
      case 'graph-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 190" role="img">
            <line id="gp1" x1="115" y1="60" x2="235" y2="60" class="sv-edge"/>
            <line id="gp2" x1="115" y1="60" x2="175" y2="150" class="sv-edge"/>
            <line id="gp3" x1="235" y1="60" x2="175" y2="150" class="sv-edge"/>
            <line id="gp4" x1="235" y1="60" x2="335" y2="115" class="sv-edge"/>
            <g transform="translate(115,60)"><circle id="gpnA" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text><text id="gpbA" y="-23" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(235,60)"><circle id="gpnB" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="gpbB" y="-23" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(175,150)"><circle id="gpnC" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text><text id="gpbC" y="32" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(335,115)"><circle id="gpnD" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text><text id="gpbD" y="32" text-anchor="middle" class="sv-badge"></text></g>
          </svg>
        `;
        setupSim(
          [
            { b: '', edges: [], eCls: '', lbls: ['', '', '', ''], cap: '1) Bu grafta <strong>|V| = 4</strong> düğüm (A,B,C,D) ve <strong>|E| = 4</strong> kenar var.' },
            { b: 'primary', edges: ['#gp1', '#gp3', '#gp4'], eCls: 'active', lbls: ['deg=2', 'deg(B)=3', 'deg=2', 'deg=1'], cap: '2) Derece sayımı: B\'ye 3 kenar dokunuyor → <strong>deg(B) = 3</strong>. Toplam = 2+3+2+1 = <strong>8 = 2|E|</strong>!' },
            { b: '', edges: ['#gp1', '#gp2', '#gp3'], eCls: 'danger', lbls: ['2', '3', '2', '1'], cap: '3) <strong>A–B–C–A</strong> kapalı üçgeni 3 kenarlıdır → buna <strong>tek uzunluklu çevrim (odd cycle)</strong> denir!' }
          ],
          (s) => {
            stage.querySelector('#gpnB').setAttribute('class', `sv-circle ${s.b}`);
            ['#gp1', '#gp2', '#gp3', '#gp4'].forEach((id) => stage.querySelector(id).setAttribute('class', 'sv-edge'));
            s.edges.forEach((id) => stage.querySelector(id).setAttribute('class', `sv-edge ${s.eCls}`));
            ['#gpbA', '#gpbB', '#gpbC', '#gpbD'].forEach((id, i) => (stage.querySelector(id).textContent = s.lbls[i]));
          }
        );
        break;
      }

      /* ---------------- 12. GRAPH MATRIX vs LIST ---------------- */
      case 'graph-rep': {
        stage.innerHTML = `
          <div class="sv-rep-grid">
            <div class="sv-rep-box">
              <div class="sv-mini-title">Komşuluk Matrisi O(V²)</div>
              <table class="sv-mini-table">
                <tr><th></th><th>A</th><th>B</th><th>C</th></tr>
                <tr><th>A</th><td>0</td><td id="mc-ab">1</td><td id="mc-ac">1</td></tr>
                <tr><th>B</th><td id="mc-ba">1</td><td>0</td><td id="mc-bc">1</td></tr>
                <tr><th>C</th><td id="mc-ca">1</td><td id="mc-cb">1</td><td>0</td></tr>
              </table>
            </div>
            <div class="sv-rep-box">
              <div class="sv-mini-title">Komşuluk Listesi O(V+E)</div>
              <div class="sv-adj-list">
                <div class="sv-adj-row" id="al-a"><strong>A</strong> → B → C</div>
                <div class="sv-adj-row" id="al-b"><strong>B</strong> → A → C</div>
                <div class="sv-adj-row" id="al-c"><strong>C</strong> → A → B</div>
              </div>
            </div>
          </div>
        `;
        setupSim(
          [
            { hi: [], cap: '1) Aynı üçgen grafın iki temsili: Matris tüm çiftleri (V²) tutar, Liste yalnızca var olan komşuları tutar.' },
            { hi: ['#mc-ab', '#mc-ba', '#al-a'], cap: '2) "A ile B bağlı mı?" → Matriste <strong>M[A][B] = 1</strong> doğrudan <strong>O(1)</strong>; Listede A satırı taranır.' },
            { hi: ['#mc-bc', '#mc-cb', '#al-b'], cap: '3) Yönsüz grafta Matris köşegene göre <strong>simetriktir</strong>: M[B][C] = M[C][B] = 1.' }
          ],
          (s) => {
            stage.querySelectorAll('.hi').forEach((el) => el.classList.remove('hi'));
            s.hi.forEach((sel) => stage.querySelector(sel)?.classList.add('hi'));
          }
        );
        break;
      }

      /* ---------------- 13. BIPARTITE (Active Color Labels + Conflict Callout) ---------------- */
      case 'bipartite': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 440 205" role="img">
            <text x="110" y="22" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">✓ Bipartite (4-Çevrim)</text>
            <line x1="65" y1="64" x2="155" y2="64" class="sv-edge"/>
            <line x1="155" y1="64" x2="155" y2="150" class="sv-edge"/>
            <line x1="155" y1="150" x2="65" y2="150" class="sv-edge"/>
            <line x1="65" y1="150" x2="65" y2="64" class="sv-edge"/>
            <g transform="translate(65,64)"><circle id="bp1" r="18" class="sv-circle"/><text id="bpt1" y="5" text-anchor="middle" class="sv-label">1</text></g>
            <g transform="translate(155,64)"><circle id="bp2" r="18" class="sv-circle"/><text id="bpt2" y="5" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(155,150)"><circle id="bp3" r="18" class="sv-circle"/><text id="bpt3" y="5" text-anchor="middle" class="sv-label">3</text></g>
            <g transform="translate(65,150)"><circle id="bp4" r="18" class="sv-circle"/><text id="bpt4" y="5" text-anchor="middle" class="sv-label">4</text></g>

            <line x1="220" y1="20" x2="220" y2="185" stroke="var(--border)" stroke-dasharray="4 4"/>

            <text x="330" y="22" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="700">✕ Değil (3-Çevrim)</text>
            <line x1="330" y1="58" x2="275" y2="150" class="sv-edge"/>
            <line x1="330" y1="58" x2="385" y2="150" class="sv-edge"/>
            <line id="bpConflict" x1="275" y1="150" x2="385" y2="150" class="sv-edge"/>
            <text id="bpConfLbl" x="330" y="176" text-anchor="middle" class="sv-callout"></text>
            <g transform="translate(330,58)"><circle id="bp5" r="18" class="sv-circle"/><text id="bpt5" y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(275,150)"><circle id="bp6" r="18" class="sv-circle"/><text id="bpt6" y="5" text-anchor="middle" class="sv-label">B</text></g>
            <g transform="translate(385,150)"><circle id="bp7" r="18" class="sv-circle"/><text id="bpt7" y="5" text-anchor="middle" class="sv-label">C</text></g>
          </svg>
        `;
        setupSim(
          [
            { c: ['', '', '', '', '', '', ''], t: ['1', '2', '3', '4', 'A', 'B', 'C'], conf: '', clbl: '', vars: '<code>color = [0, 0, ...]</code> (tümü boyasız)', cap: '1) Kural: Komşu iki düğüm <strong>aynı renk olamaz</strong>. İki grafı da sadece 2 renkle (R1 / R2) boyayalım!' },
            { c: ['primary', '', 'primary', '', 'primary', '', ''], t: ['R1', '2', 'R1', '4', 'R1', 'B', 'C'], conf: '', clbl: '', vars: '<code>color[start] = R1 (Mavi)</code>', cap: '2) Başlangıç düğümlerine <strong>R1 (Mavi)</strong> verdik.' },
            { c: ['primary', 'warn', 'primary', 'warn', 'primary', 'warn', 'warn'], t: ['R1', 'R2', 'R1', 'R2', 'R1', 'R2', 'R2'], conf: '', clbl: '', vars: '<code>color[komşu] = R2 (Turuncu)</code>', cap: '3) R1\'in komşularına zıt renk <strong>R2 (Turuncu)</strong> verdik — şimdi kenarları kontrol edelim!' },
            { c: ['primary', 'warn', 'primary', 'warn', 'primary', 'danger', 'danger'], t: ['R1', 'R2', 'R1', 'R2', 'R1', 'R2!', 'R2!'], conf: 'danger', clbl: 'R2 — R2 ÇAKIŞMA ✕', vars: 'Sol: <code>return true ✓</code> | Sağ: <code>color[B]==color[C] → false ✕</code>', cap: '4) Sol: Her kenar R1–R2 bağlı → <strong>Bipartite ✓</strong> | Sağ: B ve C ikisi de R2 ve komşu → <strong>ÇAKIŞMA ✕</strong>' }
          ],
          (s) => {
            for (let i = 1; i <= 7; i++) {
              stage.querySelector('#bp' + i)?.setAttribute('class', `sv-circle ${s.c[i - 1]}`);
              stage.querySelector('#bpt' + i).textContent = s.t[i - 1];
            }
            stage.querySelector('#bpConflict')?.setAttribute('class', `sv-edge ${s.conf}`);
            stage.querySelector('#bpConfLbl').textContent = s.clbl;
          }
        );
        break;
      }

      /* ---------------- 13b. EULER vs HAMILTON ---------------- */
      case 'euler-hamilton': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 440 195" role="img">
            <text x="110" y="22" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">Euler (Her KENAR 1 kez)</text>
            <line id="eh-e1" x1="65" y1="62" x2="155" y2="62" class="sv-edge"/>
            <line id="eh-e2" x1="155" y1="62" x2="155" y2="148" class="sv-edge"/>
            <line id="eh-e3" x1="155" y1="148" x2="65" y2="148" class="sv-edge"/>
            <line id="eh-e4" x1="65" y1="148" x2="65" y2="62" class="sv-edge"/>
            <g transform="translate(65,62)"><circle r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(155,62)"><circle r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(155,148)"><circle r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(65,148)"><circle r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">2</text></g>
            <text x="110" y="180" text-anchor="middle" class="sv-badge">Tüm dereceler çift (2) → Euler Devresi ✓</text>

            <line x1="220" y1="18" x2="220" y2="182" stroke="var(--border)" stroke-dasharray="4 4"/>

            <text x="330" y="22" text-anchor="middle" fill="var(--success)" font-size="11.5" font-weight="700">Hamilton (Her DÜĞÜM 1 kez)</text>
            <line id="eh-h1" x1="280" y1="62" x2="380" y2="62" class="sv-edge"/>
            <line id="eh-h2" x1="380" y1="62" x2="380" y2="148" class="sv-edge"/>
            <line id="eh-h3" x1="380" y1="148" x2="280" y2="148" class="sv-edge"/>
            <line id="eh-h4" x1="280" y1="148" x2="280" y2="62" class="sv-edge"/>
            <line x1="280" y1="62" x2="380" y2="148" class="sv-edge dashed"/>
            <g transform="translate(280,62)"><circle id="ehn1" r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(380,62)"><circle id="ehn2" r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">B</text></g>
            <g transform="translate(380,148)"><circle id="ehn3" r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">C</text></g>
            <g transform="translate(280,148)"><circle id="ehn4" r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">D</text></g>
            <text x="330" y="180" text-anchor="middle" class="sv-badge">A→B→C→D→A (ortadaki kenar şart değil!)</text>
          </svg>
        `;
        setupSim(
          [
            { e: ['eh-e1', 'eh-e2', 'eh-e3', 'eh-e4'], h: [], hn: [], cap: '1) <strong>Euler:</strong> Tüm <strong>kenarlardan</strong> tam 1 kez geç! Tüm dereceler çift (2) olduğu için başladığın yere dönersin (Euler Devresi ✓).' },
            { e: [], h: ['eh-h1', 'eh-h2', 'eh-h3', 'eh-h4'], hn: ['ehn1', 'ehn2', 'ehn3', 'ehn4'], cap: '2) <strong>Hamilton:</strong> Tüm <strong>düğümlerden</strong> (A, B, C, D) tam 1 kez geç! Ortadaki köşegen kenarı kullanmak zorunda değilsin ✓' }
          ],
          (s) => {
            ['eh-e1', 'eh-e2', 'eh-e3', 'eh-e4'].forEach((id) => stage.querySelector('#' + id).setAttribute('class', `sv-edge ${s.e.includes(id) ? 'active' : ''}`));
            ['eh-h1', 'eh-h2', 'eh-h3', 'eh-h4'].forEach((id) => stage.querySelector('#' + id).setAttribute('class', `sv-edge ${s.h.includes(id) ? 'success' : ''}`));
            ['ehn1', 'ehn2', 'ehn3', 'ehn4'].forEach((id) => stage.querySelector('#' + id).setAttribute('class', `sv-circle ${s.hn.includes(id) ? 'success' : ''}`));
          }
        );
        break;
      }

      /* ---------------- 14. WELCH-POWELL (Active R1/R2 Badges on Nodes) ---------------- */
      case 'welch-powell': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 440 205" role="img">
            <line x1="125" y1="60" x2="235" y2="60" class="sv-edge"/>
            <line x1="125" y1="60" x2="125" y2="152" class="sv-edge"/>
            <line x1="125" y1="60" x2="235" y2="152" class="sv-edge"/>
            <line x1="235" y1="60" x2="340" y2="106" class="sv-edge"/>
            <line x1="235" y1="152" x2="340" y2="106" class="sv-edge"/>
            <g transform="translate(125,60)"><circle id="wpA" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A(3)</text><text id="wptA" y="-25" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(235,60)"><circle id="wpB" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B(2)</text><text id="wptB" y="-25" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(235,152)"><circle id="wpC" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C(2)</text><text id="wptC" y="33" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(340,106)"><circle id="wpD" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D(2)</text><text id="wptD" y="-25" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(125,152)"><circle id="wpE" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">E(1)</text><text id="wptE" y="33" text-anchor="middle" class="sv-callout"></text></g>
          </svg>
        `;
        setupSim(
          [
            { m: {}, t: {}, vars: '<code>V_sorted = [A(3), B(2), C(2), D(2), E(1)]</code> · <code>c = 0</code>', cap: '1) Önce dereceleri sayıp büyükten küçüğe sırala: <strong>A(3), B(2), C(2), D(2), E(1)</strong>.' },
            { m: { A: 'primary' }, t: { A: 'Renk 1 ✓' }, vars: '<code>c = 1</code> · <code>color[A] = 1</code>', cap: '2) En yüksek dereceli <strong>A</strong>\'ya <strong>Renk 1 (Mavi)</strong> verdik.' },
            { m: { A: 'primary', D: 'primary' }, t: { A: 'R1', B: 'A\'ya komşu ✕', C: 'A\'ya komşu ✕', E: 'A\'ya komşu ✕', D: 'Komşu değil → R1 ✓' }, vars: '<code>c = 1</code> · <code>D</code>, A\'ya komşu değil → <code>color[D] = 1</code>', cap: '3) Sırayla baktık: B, C, E hep A\'ya komşu (veremeyiz). <strong>D komşu değil → D de Renk 1 ✓</strong>' },
            { m: { A: 'primary', D: 'primary', B: 'success', C: 'success', E: 'success' }, t: { A: 'R1', D: 'R1', B: 'R2 ✓', C: 'R2 ✓', E: 'R2 ✓' }, vars: '<code>c = 2</code> · <code>color[B]=color[C]=color[E]=2</code> → <code>return 2</code>', cap: '4) Kalan B, C, E kendi aralarında hiç komşu değil → hepsi <strong>Renk 2 (Yeşil)</strong>. Toplam <strong>2 renk ✓</strong>' }
          ],
          (s) => {
            ['A', 'B', 'C', 'D', 'E'].forEach((k) => {
              stage.querySelector('#wp' + k)?.setAttribute('class', `sv-circle ${s.m[k] || ''}`);
              stage.querySelector('#wpt' + k).textContent = s.t[k] || '';
            });
          }
        );
        break;
      }

      /* ---------------- 15. BFS/DFS PREREQ ---------------- */
      case 'bfs-dfs-prereq': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">Kuyruk (Queue · FIFO)</div>
              <div class="sv-struct-bar" id="pqBox">[ ]</div>
              <div class="sv-mini-body">İlk giren ilk çıkar (market sırası)</div>
              <div class="sv-mini-foot">BFS kullanır</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">Yığın (Stack · LIFO)</div>
              <div class="sv-struct-bar" id="psBox">[ ]</div>
              <div class="sv-mini-body">Son giren ilk çıkar (üst üste tabak)</div>
              <div class="sv-mini-foot">DFS kullanır</div>
            </div>
          </div>
        `;
        setupSim(
          [
            { q: '[ A ]', st: '[ A ]', cap: '1) İkisine de ilk <strong>A</strong> eklendi.' },
            { q: '[ A, B, C ]', st: '[ A, B, C ]', cap: '2) Sırayla <strong>B</strong> ve <strong>C</strong> eklendi.' },
            { q: 'Çıkan: A → Kalan: [ B, C ]', st: 'Çıkan: C → Kalan: [ A, B ]', cap: '3) Eleman çekince: Kuyruktan <strong>ilk giren A</strong> çıkar (FIFO), Yığından <strong>son giren C</strong> çıkar (LIFO)!' }
          ],
          (s) => {
            stage.querySelector('#pqBox').textContent = s.q;
            stage.querySelector('#psBox').textContent = s.st;
          }
        );
        break;
      }

      /* ---------------- 16 & 17. BFS & DFS STEP-BY-STEP ---------------- */
      case 'bfs-anim':
      case 'dfs-anim': {
        const isBfs = key === 'bfs-anim';
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 175" role="img">
            <line id="ge-ab" x1="210" y1="30" x2="125" y2="85" class="sv-edge"/>
            <line id="ge-ac" x1="210" y1="30" x2="295" y2="85" class="sv-edge"/>
            <line id="ge-bd" x1="125" y1="85" x2="78" y2="145" class="sv-edge"/>
            <line id="ge-be" x1="125" y1="85" x2="172" y2="145" class="sv-edge"/>
            <line id="ge-cf" x1="295" y1="85" x2="295" y2="145" class="sv-edge"/>
            <g transform="translate(210,30)"><circle id="gn-A" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(125,85)"><circle id="gn-B" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text></g>
            <g transform="translate(295,85)"><circle id="gn-C" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text></g>
            <g transform="translate(78,145)"><circle id="gn-D" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text></g>
            <g transform="translate(172,145)"><circle id="gn-E" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">E</text></g>
            <g transform="translate(295,145)"><circle id="gn-F" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">F</text></g>
          </svg>
          <div class="sv-struct-bar" id="svStructBar"></div>
        `;
        const steps = isBfs
          ? [
              { vis: ['A'], cur: 'A', edges: [], bar: 'Kuyruk: [B, C] · Çıktı: A', vars: '<code>u=A</code> · <code>Q=[B,C]</code> · <code>visited={A,B,C}</code>', cap: '1) <strong>A</strong> kuyruktan çıktı → komşuları <strong>B, C</strong> kuyruğa eklendi.' },
              { vis: ['A', 'B'], cur: 'B', edges: ['ge-ab'], bar: 'Kuyruk: [C, D, E] · Çıktı: A → B', vars: '<code>u=B</code> · <code>Q=[C,D,E]</code> · <code>visited={A,B,C,D,E}</code>', cap: '2) Öndeki <strong>B</strong> çıktı → komşuları <strong>D, E</strong> kuyruğun arkasına eklendi.' },
              { vis: ['A', 'B', 'C'], cur: 'C', edges: ['ge-ab', 'ge-ac'], bar: 'Kuyruk: [D, E, F] · Çıktı: A → B → C', vars: '<code>u=C</code> · <code>Q=[D,E,F]</code> · <code>visited={A..F}</code>', cap: '3) Öndeki <strong>C</strong> çıktı (2. katman bitti!) → komşusu <strong>F</strong> kuyruğa eklendi.' },
              { vis: ['A', 'B', 'C', 'D'], cur: 'D', edges: ['ge-ab', 'ge-ac', 'ge-bd'], bar: 'Kuyruk: [E, F] · Çıktı: A → B → C → D', vars: '<code>u=D</code> · <code>Q=[E,F]</code> · komşu yok', cap: '4) <strong>D</strong> çıktı (yeni komşu yok).' },
              { vis: ['A', 'B', 'C', 'D', 'E'], cur: 'E', edges: ['ge-ab', 'ge-ac', 'ge-bd', 'ge-be'], bar: 'Kuyruk: [F] · Çıktı: A → B → C → D → E', vars: '<code>u=E</code> · <code>Q=[F]</code> · komşu yok', cap: '5) <strong>E</strong> çıktı (yeni komşu yok).' },
              { vis: ['A', 'B', 'C', 'D', 'E', 'F'], cur: 'F', edges: ['ge-ab', 'ge-ac', 'ge-bd', 'ge-be', 'ge-cf'], bar: 'Kuyruk: [] · Sonuç: A → B → C → D → E → F ✓', vars: '<code>u=F</code> · <code>Q=[]</code> → döngü biter', cap: '6) <strong>F</strong> çıktı, kuyruk boşaldı → BFS tamamlandı ✓' }
            ]
          : [
              { vis: ['A'], cur: 'A', edges: [], bar: 'Yığın: [A] · Çıktı: A', vars: '<code>DFS(G, A)</code> · <code>visited={A}</code>', cap: '1) <strong>A</strong>\'dan başla; alfabetik ilk komşu <strong>B</strong>\'ye dal.' },
              { vis: ['A', 'B'], cur: 'B', edges: ['ge-ab'], bar: 'Yığın: [A, B] · Çıktı: A → B', vars: '<code>DFS(G, B)</code> · <code>visited={A,B}</code>', cap: '2) <strong>B</strong>\'ye geldik; durmadan daha derine, ilk komşu <strong>D</strong>\'ye in!' },
              { vis: ['A', 'B', 'D'], cur: 'D', edges: ['ge-ab', 'ge-bd'], bar: 'Yığın: [A, B, D] · Çıkmaz → B\'ye geri dön!', vars: '<code>DFS(G, D)</code> · gidilmemiş komşu yok → <code>return</code>', cap: '3) <strong>D</strong> dal sonu! Geri dön (backtrack) → B\'nin diğer komşusu <strong>E</strong>\'ye git.' },
              { vis: ['A', 'B', 'D', 'E'], cur: 'E', edges: ['ge-ab', 'ge-bd', 'ge-be'], bar: 'Yığın: [A, B, E] · B bitti → A\'ya geri dön!', vars: '<code>DFS(G, E)</code> → <code>return</code> (B biter → A\'ya dön)', cap: '4) <strong>E</strong> dal sonu! B\'de komşu kalmadı → <strong>A</strong>\'ya geri dönüp <strong>C</strong>\'ye geç.' },
              { vis: ['A', 'B', 'D', 'E', 'C'], cur: 'C', edges: ['ge-ab', 'ge-bd', 'ge-be', 'ge-ac'], bar: 'Yığın: [A, C] · Çıktı: A → B → D → E → C', vars: '<code>DFS(G, C)</code> · <code>visited={A,B,D,E,C}</code>', cap: '5) <strong>C</strong>\'ye geldik; tek komşusu <strong>F</strong>\'ye in.' },
              { vis: ['A', 'B', 'D', 'E', 'C', 'F'], cur: 'F', edges: ['ge-ab', 'ge-bd', 'ge-be', 'ge-ac', 'ge-cf'], bar: 'Yığın: [] · Sonuç: A → B → D → E → C → F ✓', vars: '<code>DFS(G, F)</code> → tüm çağrılar biter', cap: '6) <strong>F</strong> gezildi, tüm düğümler bitti → DFS tamamlandı ✓' }
            ];
        const clsDone = isBfs ? 'primary' : 'success';
        setupSim(steps, (s) => {
          ['A', 'B', 'C', 'D', 'E', 'F'].forEach((n) => {
            const c = n === s.cur ? 'warn' : s.vis.includes(n) ? clsDone : '';
            stage.querySelector('#gn-' + n)?.setAttribute('class', `sv-circle ${c}`);
          });
          ['ge-ab', 'ge-ac', 'ge-bd', 'ge-be', 'ge-cf'].forEach((e) => {
            stage.querySelector('#' + e)?.setAttribute('class', `sv-edge ${s.edges.includes(e) ? 'active' : ''}`);
          });
          stage.querySelector('#svStructBar').textContent = s.bar;
        });
        break;
      }

      /* ---------------- 18. BFS vs DFS COMPARE ---------------- */
      case 'bfs-dfs-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card" id="bdc1">
              <div class="sv-mini-title" style="color:var(--primary)">BFS (Kuyruk · FIFO)</div>
              <div class="sv-mini-body">• Katman katman yayılır<br>• Ağırlıksız en kısa yol<br>• Bipartite 2-renk testi</div>
              <div class="sv-mini-foot">Liste: O(V+E) · Matris: O(V²)</div>
            </div>
            <div class="sv-mini-card" id="bdc2">
              <div class="sv-mini-title" style="color:var(--success)">DFS (Yığın / Özyineleme · LIFO)</div>
              <div class="sv-mini-body">• Dal sonuna kadar iner<br>• Çevrim (cycle) tespiti<br>• Topolojik sıralama</div>
              <div class="sv-mini-foot">Liste: O(V+E) · Matris: O(V²)</div>
            </div>
          </div>
        `;
        setupSim(
          [
            { a: 1, b: 0.35, cap: '1) <strong>BFS (Kuyruk):</strong> En az adımlı (ağırlıksız) yol veya 2-renk testi sorulunca seç.' },
            { a: 0.35, b: 1, cap: '2) <strong>DFS (Yığın):</strong> Çevrim tespiti, labirent veya topolojik sıralama sorulunca seç. İkisi de <strong>O(V+E)</strong>!' }
          ],
          (s) => {
            stage.querySelector('#bdc1').style.opacity = s.a;
            stage.querySelector('#bdc2').style.opacity = s.b;
          }
        );
        break;
      }

      /* ---------------- 19. DIJKSTRA PREREQ ---------------- */
      case 'dijkstra-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 175" role="img">
            <line x1="105" y1="90" x2="315" y2="90" class="sv-edge active"/>
            <text x="210" y="76" text-anchor="middle" class="sv-w" style="fill:var(--primary);font-size:13px">w(A, B) = 4</text>
            <g transform="translate(105,90)"><circle r="21" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">A</text><text y="-27" text-anchor="middle" class="sv-badge">d[A] = 0</text></g>
            <g transform="translate(315,90)"><circle id="dpB" r="21" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="dpBl" y="-27" text-anchor="middle" class="sv-badge"></text><text id="dpBp" y="37" text-anchor="middle" class="sv-badge"></text></g>
          </svg>
        `;
        setupSim(
          [
            { cls: '', bl: 'd[B] = ∞', bp: 'prev[B] = —', cap: '1) Başlangıç: A\'ya uzaklık 0, diğer her düğüm <strong>∞</strong> (henüz yol yok).' },
            { cls: 'primary', bl: 'd[B] = 0 + 4 = 4', bp: 'prev[B] = A', cap: '2) Gevşetme testi: <strong>0 + 4 < ∞</strong> doğru! Mesafeyi <strong>4</strong> yap ve <strong>prev[B] = A</strong> yaz.' }
          ],
          (s) => {
            stage.querySelector('#dpB').setAttribute('class', `sv-circle ${s.cls}`);
            stage.querySelector('#dpBl').textContent = s.bl;
            stage.querySelector('#dpBp').textContent = s.bp;
          }
        );
        break;
      }

      /* ---------------- 20. DIJKSTRA STEP-BY-STEP ---------------- */
      case 'dijkstra-anim': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 195" role="img">
            <line id="de-ab" x1="70" y1="100" x2="180" y2="42" class="sv-edge"/><text x="115" y="60" class="sv-w">2</text>
            <line id="de-ac" x1="70" y1="100" x2="180" y2="158" class="sv-edge"/><text x="115" y="146" class="sv-w">5</text>
            <line id="de-bc" x1="180" y1="42" x2="180" y2="158" class="sv-edge"/><text x="192" y="104" class="sv-w">1</text>
            <line id="de-bd" x1="180" y1="42" x2="340" y2="100" class="sv-edge"/><text x="268" y="58" class="sv-w">6</text>
            <line id="de-cd" x1="180" y1="158" x2="340" y2="100" class="sv-edge"/><text x="268" y="146" class="sv-w">2</text>
            <g transform="translate(70,100)"><circle id="dn-A" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text><text id="dl-A" y="-24" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(180,42)"><circle id="dn-B" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="dl-B" y="-24" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(180,158)"><circle id="dn-C" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text><text id="dl-C" y="34" text-anchor="middle" class="sv-badge"></text></g>
            <g transform="translate(340,100)"><circle id="dn-D" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text><text id="dl-D" y="-24" text-anchor="middle" class="sv-badge"></text></g>
          </svg>
        `;
        setupSim(
          [
            { n: { A: 'primary', B: '', C: '', D: '' }, d: { A: 'd=0', B: 'd=∞', C: 'd=∞', D: 'd=∞' }, e: [], vars: '<code>dist=[0,∞,∞,∞]</code> · <code>visited={}</code>', cap: '1) Başlangıç: <strong>d[A] = 0</strong>, diğerleri ∞. En küçük olan A seçilir.' },
            { n: { A: 'success', B: 'warn', C: 'warn', D: '' }, d: { A: '0 ✓', B: '2', C: '5', D: '∞' }, e: ['de-ab', 'de-ac'], vars: '<code>u=A</code> · <code>dist[B]=2, prev[B]=A</code> · <code>dist[C]=5, prev[C]=A</code>', cap: '2) A kesinleşti ✓ Komşuları güncellendi: <strong>B = 2</strong>, <strong>C = 5</strong>. Sırada en küçük B(2)!' },
            { n: { A: 'success', B: 'success', C: 'primary', D: 'warn' }, d: { A: '0 ✓', B: '2 ✓', C: '5 → 3!', D: '8' }, e: ['de-ab', 'de-bc', 'de-bd'], vars: '<code>u=B</code> · <code>2+1 &lt; 5 → dist[C]=3, prev[C]=B</code> · <code>dist[D]=8</code>', cap: '3) B(2) kesinleşti ✓ <strong>2 + 1 = 3 &lt; 5</strong> olduğu için C gevşetildi (<strong>3</strong>)! D = 2+6 = 8.' },
            { n: { A: 'success', B: 'success', C: 'success', D: 'success' }, d: { A: '0 ✓', B: '2 ✓', C: '3 ✓', D: '8 → 5 ✓' }, e: ['de-ab', 'de-bc', 'de-cd'], vars: '<code>u=C</code> · <code>3+2 &lt; 8 → dist[D]=5, prev[D]=C</code>', cap: '4) C(3) kesinleşti ✓ <strong>3 + 2 = 5 &lt; 8</strong> → D = 5! En kısa yol: <strong>A → B → C → D (5)</strong> ✓' }
          ],
          (s) => {
            ['A', 'B', 'C', 'D'].forEach((k) => {
              stage.querySelector('#dn-' + k).setAttribute('class', `sv-circle ${s.n[k]}`);
              stage.querySelector('#dl-' + k).textContent = s.d[k];
            });
            ['de-ab', 'de-ac', 'de-bc', 'de-bd', 'de-cd'].forEach((id) => {
              stage.querySelector('#' + id).setAttribute('class', `sv-edge ${s.e.includes(id) ? 'active' : ''}`);
            });
          }
        );
        break;
      }

      /* ---------------- 21. DIJKSTRA TABLE ---------------- */
      case 'dijkstra-table': {
        stage.innerHTML = `
          <table class="sv-mini-table wide">
            <tr><th>Adım</th><th>Seçilen u</th><th>d[A]</th><th>d[B]</th><th>d[C]</th><th>d[D]</th></tr>
            <tr id="dt1"><td>0</td><td>Başlangıç</td><td><strong>0</strong></td><td>∞</td><td>∞</td><td>∞</td></tr>
            <tr id="dt2"><td>1</td><td><strong>A</strong></td><td>0 ✓</td><td>2 (A)</td><td>5 (A)</td><td>∞</td></tr>
            <tr id="dt3"><td>2</td><td><strong>B</strong></td><td>0 ✓</td><td>2 ✓</td><td><strong>3 (B)</strong></td><td>8 (B)</td></tr>
            <tr id="dt4"><td>3</td><td><strong>C</strong></td><td>0 ✓</td><td>2 ✓</td><td>3 ✓</td><td><strong>5 (C)</strong></td></tr>
          </table>
        `;
        setupSim(
          [
            { r: 1, vars: '<code>dist=[0, ∞, ∞, ∞]</code>', cap: '1) 0. Satır: Başlangıç düğümü A=0, diğerleri ∞ yazılır.' },
            { r: 2, vars: '<code>u=A</code> → <code>prev[B]=A, prev[C]=A</code>', cap: '2) A seçilir → B: 2(A), C: 5(A). Parantez içi <strong>prev[]</strong> değeridir!' },
            { r: 3, vars: '<code>u=B</code> → <code>prev[C]=B, prev[D]=B</code>', cap: '3) En küçük B seçilir → C, <strong>3(B)</strong> olarak güncellenir, D: 8(B).' },
            { r: 4, vars: '<code>path: D → prev[D]=C → prev[C]=B → prev[B]=A</code>', cap: '4) C seçilir → D: <strong>5(C)</strong>. Tersten oku: D ← C ← B ← A ⇒ <strong>A→B→C→D</strong> ✓' }
          ],
          (s) => {
            for (let i = 1; i <= 4; i++) {
              stage.querySelector('#dt' + i).style.opacity = i <= s.r ? '1' : '0.16';
            }
          }
        );
        break;
      }

      /* ---------------- 22. DIJKSTRA NEGATIVE EDGE (Directed Arrowheads!) ---------------- */
      case 'dijkstra-neg': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 430 185" role="img">
            <defs>
              <marker id="arrGray" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--border-strong)"/></marker>
              <marker id="arrRed" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto"><polygon points="0 0, 8 3.5, 0 7" fill="var(--danger)"/></marker>
            </defs>
            <line id="ne-ab" x1="104" y1="88" x2="306" y2="54" class="sv-edge" marker-end="url(#arrGray)"/><text x="202" y="56" class="sv-w">+2</text>
            <line id="ne-ac" x1="102" y1="98" x2="195" y2="140" class="sv-edge" marker-end="url(#arrGray)"/><text x="132" y="136" class="sv-w">+5</text>
            <line id="ne-cb" x1="226" y1="136" x2="310" y2="66" class="sv-edge" marker-end="url(#arrRed)"/><text x="290" y="116" class="sv-w" style="fill:var(--danger);font-size:12.5px">−10</text>
            <g transform="translate(85,90)"><circle r="19" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(325,50)"><circle id="nn-B" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="nl-B" y="-24" text-anchor="middle" class="sv-callout"></text></g>
            <g transform="translate(212,148)"><circle r="19" class="sv-circle warn"/><text y="5" text-anchor="middle" class="sv-label">C</text><text y="33" text-anchor="middle" class="sv-badge">d = 5</text></g>
          </svg>
        `;
        setupSim(
          [
            { b: '', lb: 'd = 2', ab: '', bad: '', cap: '1) Yönlü grafta A→B (+2), A→C (+5) ve C→B (<strong>−10</strong>) var.' },
            { b: 'primary', lb: 'd = 2 (KİLİTLENDİ!)', ab: 'active', bad: '', cap: '2) Dijkstra açgözlüdür: en küçük B(2)\'yi seçer ve <strong>kesinleştirip kilitler</strong> (bir daha dönmez!).' },
            { b: 'danger', lb: 'Gerçek: 5 − 10 = −5!', ab: 'active', bad: 'danger', cap: '3) Sonradan A → C → B yolu <strong>−5</strong> verse bile B kilitli olduğu için Dijkstra YANLIŞ bulur → <strong>Bellman-Ford</strong> gerekir!' }
          ],
          (s) => {
            stage.querySelector('#nn-B').setAttribute('class', `sv-circle ${s.b}`);
            stage.querySelector('#nl-B').textContent = s.lb;
            stage.querySelector('#ne-ab').setAttribute('class', `sv-edge ${s.ab}`);
            stage.querySelector('#ne-ac').setAttribute('class', `sv-edge ${s.bad}`);
            stage.querySelector('#ne-cb').setAttribute('class', `sv-edge ${s.bad}`);
          }
        );
        break;
      }

      /* ---------------- 23. MST PREREQ ---------------- */
      case 'mst-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 180" role="img">
            <line x1="90" y1="90" x2="180" y2="45" class="sv-edge success"/>
            <line x1="180" y1="45" x2="290" y2="45" class="sv-edge success"/>
            <line x1="290" y1="45" x2="340" y2="125" class="sv-edge success"/>
            <line id="mpCycle" x1="90" y1="90" x2="290" y2="45" class="sv-edge"/>
            <g transform="translate(90,90)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">1</text></g>
            <g transform="translate(180,45)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(290,45)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">3</text></g>
            <g transform="translate(340,125)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">4</text></g>
          </svg>
        `;
        setupSim(
          [
            { cyc: false, cap: '1) 4 düğüm (V=4) tam <strong>V − 1 = 3</strong> kenarla çevrimsiz bağlandı → buna <strong>Kapsayan Ağaç</strong> denir ✓' },
            { cyc: true, cap: '2) Bir kenar daha eklersen (1–3) anında <strong>ÇEVRİM</strong> oluşur! Union-Find bunu yakalayıp reddeder.' }
          ],
          (s) => {
            const c = stage.querySelector('#mpCycle');
            c.style.opacity = s.cyc ? '1' : '0.12';
            c.setAttribute('class', `sv-edge ${s.cyc ? 'danger' : ''}`);
          }
        );
        break;
      }

      /* ---------------- 24 & 25. PRIM & KRUSKAL STEP-BY-STEP (With Live Total Cost Bar!) ---------------- */
      case 'mst-prim':
      case 'mst-kruskal': {
        const isPrim = key === 'mst-prim';
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 430 195" role="img">
            <line id="me-ab" x1="85" y1="55" x2="215" y2="40" class="sv-edge"/><text x="150" y="34" class="sv-w">1</text>
            <line id="me-ac" x1="85" y1="55" x2="105" y2="155" class="sv-edge"/><text x="68" y="110" class="sv-w">4</text>
            <line id="me-bc" x1="215" y1="40" x2="105" y2="155" class="sv-edge"/><text x="148" y="106" class="sv-w">3</text>
            <line id="me-bd" x1="215" y1="40" x2="345" y2="85" class="sv-edge"/><text x="285" y="50" class="sv-w">2</text>
            <line id="me-cd" x1="105" y1="155" x2="345" y2="85" class="sv-edge"/><text x="235" y="140" class="sv-w">5</text>
            <g transform="translate(85,55)"><circle id="mn-A" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(215,40)"><circle id="mn-B" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text></g>
            <g transform="translate(105,155)"><circle id="mn-C" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text></g>
            <g transform="translate(345,85)"><circle id="mn-D" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text></g>
          </svg>
          <div class="sv-struct-bar" id="mstBar"></div>
        `;
        const steps = isPrim
          ? [
              { n: ['A'], e: [], bad: [], bar: 'Seçilen Kenar: 0 / 3 · Toplam Maliyet = 0 · Ağaç = {A}', vars: '<code>inMST = {A}</code> · <code>MST_edges = {}</code>', cap: '1) Prim <strong>A</strong> düğümünden başlar. A\'dan dışarı çıkan kenarlar: 1 (B) ve 4 (C).' },
              { n: ['A', 'B'], e: ['me-ab'], bad: [], bar: 'Seçilen Kenar: 1 / 3 (A–B: 1) · Toplam Maliyet = 1', vars: '<code>min=(A,B,1)</code> → <code>inMST = {A, B}</code>', cap: '2) En ucuz dış kenar <strong>A–B (1)</strong> seçildi. Artık {A, B} kümesinden dışarı bakıyoruz.' },
              { n: ['A', 'B', 'D'], e: ['me-ab', 'me-bd'], bad: [], bar: 'Seçilen Kenar: 2 / 3 (+ B–D: 2) · Toplam Maliyet = 3', vars: '<code>min=(B,D,2)</code> → <code>inMST = {A, B, D}</code>', cap: '3) Dışarı gidenler {2, 3, 4} → en ucuz <strong>B–D (2)</strong> eklendi.' },
              { n: ['A', 'B', 'D', 'C'], e: ['me-ab', 'me-bd', 'me-bc'], bad: [], bar: 'TAMAM ✓: 3 / 3 Kenar (V − 1) · Toplam Maliyet = 1 + 2 + 3 = 6', vars: '<code>min=(B,C,3)</code> → <code>|inMST|==|V|</code> · toplam = 6', cap: '4) En ucuz <strong>B–C (3)</strong> eklendi → V−1 = 3 kenar tamam! Toplam Maliyet = <strong>6</strong> ✓' }
            ]
          : [
              { n: [], e: [], bad: [], bar: 'Sıralı Kenarlar: [AB:1, BD:2, BC:3, AC:4, CD:5] · Seçilen: 0 / 3', vars: '<code>MST={}</code> · <code>sorted=[AB:1, BD:2, BC:3, AC:4, CD:5]</code>', cap: '1) Kruskal tüm kenarları küçükten büyüğe sıralar: <strong>1(AB), 2(BD), 3(BC), 4(AC), 5(CD)</strong>.' },
              { n: ['A', 'B'], e: ['me-ab'], bad: [], bar: 'AB(1): Çevrim yok → AL ✓ · Seçilen: 1 / 3 · Maliyet = 1', vars: '<code>findSet(A)!=findSet(B)</code> → <code>union(A,B)</code> · <code>|MST|=1</code>', cap: '2) En küçük <strong>w=1 (A–B)</strong>: çevrim yok → AL ✓' },
              { n: ['A', 'B', 'D'], e: ['me-ab', 'me-bd'], bad: [], bar: 'BD(2): Çevrim yok → AL ✓ · Seçilen: 2 / 3 · Maliyet = 3', vars: '<code>findSet(B)!=findSet(D)</code> → <code>union(B,D)</code> · <code>|MST|=2</code>', cap: '3) Sıradaki <strong>w=2 (B–D)</strong>: çevrim yok → AL ✓' },
              { n: ['A', 'B', 'D', 'C'], e: ['me-ab', 'me-bd', 'me-bc'], bad: [], bar: 'BC(3): Çevrim yok → AL ✓ · Seçilen: 3 / 3 (V − 1 TAMAM!) · Maliyet = 6', vars: '<code>findSet(B)!=findSet(C)</code> → <code>|MST|=3 == |V|-1</code> → <code>break</code>', cap: '4) Sıradaki <strong>w=3 (B–C)</strong>: çevrim yok → AL ✓ (V−1 = 3 kenar tamam!)' },
              { n: ['A', 'B', 'D', 'C'], e: ['me-ab', 'me-bd', 'me-bc'], bad: ['me-ac'], bar: 'AC(4): A–B–C–A ÇEVRİMİ ✕ ATLA! · Final MST Maliyeti = 6 ✓', vars: '<code>edge=(A,C,4)</code> · <code>findSet(A)==findSet(C)</code> → ÇEVRİM (atla!)', cap: '5) <strong>w=4 (A–C)</strong> denenseydi A–B–C–A <strong>çevrimi</strong> oluşurdu → ATLA! Toplam = <strong>6</strong> ✓' }
            ];
        setupSim(steps, (s) => {
          ['A', 'B', 'C', 'D'].forEach((k) => {
            stage.querySelector('#mn-' + k).setAttribute('class', `sv-circle ${s.n.includes(k) ? 'success' : ''}`);
          });
          ['me-ab', 'me-ac', 'me-bc', 'me-bd', 'me-cd'].forEach((id) => {
            const cls = s.bad.includes(id) ? 'danger' : s.e.includes(id) ? 'success' : '';
            stage.querySelector('#' + id).setAttribute('class', `sv-edge ${cls}`);
          });
          stage.querySelector('#mstBar').textContent = s.bar;
        });
        break;
      }

      /* ---------------- 26. MST COMPARE ---------------- */
      case 'mst-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card" id="mc1">
              <div class="sv-mini-title" style="color:var(--primary)">Prim</div>
              <div class="sv-mini-body">• Tek düğümden büyür<br>• Bağlı ağaç olarak genişler<br>• Yoğun graflarda ideal</div>
              <div class="sv-mini-foot">O(V²) / O(E log V)</div>
            </div>
            <div class="sv-mini-card" id="mc2">
              <div class="sv-mini-title" style="color:var(--success)">Kruskal</div>
              <div class="sv-mini-body">• Kenarları küçükten sıralar<br>• Union-Find ile çevrim eler<br>• Seyrek graflarda ideal</div>
              <div class="sv-mini-foot">O(E log E)</div>
            </div>
          </div>
        `;
        setupSim(
          [
            { a: 1, b: 0.35, cap: '1) <strong>Prim:</strong> Çok kenarlı (yoğun) graflarda tek düğümden büyümek çok hızlıdır.' },
            { a: 0.35, b: 1, cap: '2) <strong>Kruskal:</strong> Az kenarlı (seyrek) graflarda kenarları sıralamak çok hızlıdır. İkisi de <strong>aynı toplam maliyeti</strong> bulur!' }
          ],
          (s) => {
            stage.querySelector('#mc1').style.opacity = s.a;
            stage.querySelector('#mc2').style.opacity = s.b;
          }
        );
        break;
      }

      /* ---------------- 27a. HASH INTRO (k mod m Direct Indexing) ---------------- */
      case 'hash-intro': {
        stage.innerHTML = `
          <div class="sv-hash-wrap">
            <div class="sv-hash-formula" id="hiFormula">h(k) = k mod 7</div>
            <div class="sv-hash-slots">
              <div class="sv-slot" id="hiW0"><span>0</span><div id="hi0">—</div></div>
              <div class="sv-slot" id="hiW1"><span>1</span><div id="hi1">—</div></div>
              <div class="sv-slot" id="hiW2"><span>2</span><div id="hi2">—</div></div>
              <div class="sv-slot" id="hiW3"><span>3</span><div id="hi3">—</div></div>
            </div>
          </div>
        `;
        setupSim(
          [
            { f: 'h(14) = 14 mod 7 = 0', s: { 0: '14', 1: '—', 2: '—', 3: '—' }, hi: 'hiW0', cap: '1) <strong>14</strong> geldi: 14 ÷ 7 kalan <strong>0</strong> → doğrudan 0. hücreye konur (O(1))!' },
            { f: 'h(15) = 15 mod 7 = 1', s: { 0: '14', 1: '15', 2: '—', 3: '—' }, hi: 'hiW1', cap: '2) <strong>15</strong> geldi: 15 ÷ 7 kalan <strong>1</strong> → doğrudan 1. hücreye konur!' },
            { f: 'Arama: h(15) = 1 → table[1] = 15 ✓', s: { 0: '14', 1: '15 ✓', 2: '—', 3: '—' }, hi: 'hiW1', cap: '3) 15\'i ararken tek tek gezmiyoruz: <code>15 mod 7 = 1</code> deyip <strong>tek adımda</strong> buluyoruz!' }
          ],
          (st) => {
            stage.querySelector('#hiFormula').textContent = st.f;
            ['0', '1', '2', '3'].forEach((k) => {
              stage.querySelector('#hi' + k).textContent = st.s[k];
              stage.querySelector('#hiW' + k).className = `sv-slot ${st.hi === 'hiW' + k ? 'hi' : ''}`;
            });
          }
        );
        break;
      }

      /* ---------------- 27b. HEAP INTRO (Complete Binary Tree → Array Mapping) ---------------- */
      case 'heap-intro': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 155" role="img">
            <line x1="210" y1="36" x2="135" y2="96" class="sv-edge"/>
            <line x1="210" y1="36" x2="285" y2="96" class="sv-edge"/>
            <line x1="135" y1="96" x2="92" y2="140" class="sv-edge"/>
            <g transform="translate(210,36)"><circle id="hpi0" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">5</text><text y="-22" text-anchor="middle" class="sv-badge">i = 0</text></g>
            <g transform="translate(135,96)"><circle id="hpi1" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">10</text><text x="-34" y="4" text-anchor="middle" class="sv-badge">i = 1</text></g>
            <g transform="translate(285,96)"><circle id="hpi2" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">14</text><text x="34" y="4" text-anchor="middle" class="sv-badge">i = 2</text></g>
            <g transform="translate(92,140)"><circle id="hpi3" r="15" class="sv-circle"/><text y="4" text-anchor="middle" class="sv-label">20</text><text x="-32" y="4" text-anchor="middle" class="sv-badge">i = 3</text></g>
          </svg>
          <div class="sv-struct-bar" id="hpiBar">Dizi H = [ 5 (0), 10 (1), 14 (2), 20 (3) ]</div>
        `;
        setupSim(
          [
            { hi: ['hpi0'], bar: 'H[0] = 5 (En küçük eleman her zaman kökte — O(1) okuma!)', cap: '1) Min-Heap\'te her ebeveyn çocuklarından küçüktür; en küçük eleman daima <strong>H[0]</strong>\'dadır.' },
            { hi: ['hpi0', 'hpi1', 'hpi2'], bar: 'i=0 → Sol çocuk 2(0)+1 = 1 (10) · Sağ çocuk 2(0)+2 = 2 (14)', cap: '2) Boşluksuz dolduğu için ağaç <strong>tek bir dizide</strong> saklanır: <code>2i+1</code> sol, <code>2i+2</code> sağ çocuktur!' },
            { hi: ['hpi1', 'hpi3'], bar: 'i=3 (20) → Ebeveyn ⌊(3−1)/2⌋ = 1 (10) ✓', cap: '3) Herhangi bir çocuğun ebeveyni <code>⌊(i−1)/2⌋</code> formülüyle anında bulunur ✓' }
          ],
          (s) => {
            ['hpi0', 'hpi1', 'hpi2', 'hpi3'].forEach((id) => {
              stage.querySelector('#' + id).setAttribute('class', `sv-circle ${s.hi.includes(id) ? 'primary' : ''}`);
            });
            stage.querySelector('#hpiBar').textContent = s.bar;
          }
        );
        break;
      }

      /* ---------------- 28. HASH COLLISION STEP-BY-STEP ---------------- */
      case 'hash-anim': {
        stage.innerHTML = `
          <div class="sv-hash-wrap">
            <div class="sv-hash-formula">h(k) = k mod 7</div>
            <div class="sv-hash-slots">
              <div class="sv-slot"><span>0</span><div id="hs0">—</div></div>
              <div class="sv-slot" id="hsWrap1"><span>1</span><div id="hs1">—</div></div>
              <div class="sv-slot" id="hsWrap2"><span>2</span><div id="hs2">—</div></div>
              <div class="sv-slot"><span>3</span><div id="hs3">—</div></div>
            </div>
          </div>
        `;
        setupSim(
          [
            { s1: '—', s2: '—', c1: '', c2: '', vars: '<code>m = 7</code> · tablo boş', cap: '1) Boş Hash tablosu (m = 7). Şimdi 15 ve 22 ekleyeceğiz.' },
            { s1: '15', s2: '—', c1: 'hi', c2: '', vars: '<code>key=15</code> → <code>idx = 15 mod 7 = 1</code> → <code>table[1] = 15</code>', cap: '2) <strong>15 mod 7 = 1</strong> → 15 doğrudan indeks 1\'e yerleşti (O(1)).' },
            { s1: '15 ⚡ 22', s2: '—', c1: 'collision', c2: '', vars: '<code>key=22</code> → <code>idx = 22 mod 7 = 1</code> → DOLU (Çakışma!)', cap: '3) <strong>22 mod 7 = 1</strong> → İndeks 1 dolu! <strong>ÇAKIŞMA (Collision)</strong> oluştu.' },
            { s1: '15 → 22 (Chain)', s2: 'veya 22 (Probe)', c1: 'hi', c2: 'hi', vars: 'Chain: <code>table[1].append(22)</code> | Probe: <code>i=1 → table[2]=22</code>', cap: '4) Çözüm: <strong>Chaining</strong> aynı hücrede bağlı listeye ekler · <strong>Linear Probing</strong> sonraki boş hücreye (2) koyar!' }
          ],
          (s) => {
            stage.querySelector('#hs1').textContent = s.s1;
            stage.querySelector('#hs2').textContent = s.s2;
            stage.querySelector('#hsWrap1').className = `sv-slot ${s.c1}`;
            stage.querySelector('#hsWrap2').className = `sv-slot ${s.c2}`;
          }
        );
        break;
      }

      /* ---------------- 29. HEAP BUBBLE-UP STEP-BY-STEP ---------------- */
      case 'heap-anim': {
        const apply = createTreeCanvas([
          { id: '5', label: '5', x: 230, y: 48 },
          { id: '10', label: '10', x: 145, y: 120 },
          { id: '14', label: '14', x: 315, y: 120 },
          { id: '3', label: '3', x: 95, y: 192 }
        ]);
        setupSim(
          [
            {
              nodes: [
                { id: '5', x: 230, y: 48, cls: 'primary', bf: 'Min (Kök)' },
                { id: '10', x: 145, y: 120, cls: '', bf: '', vtag: 'p=1', vside: 'left' },
                { id: '14', x: 315, y: 120, cls: '', bf: '' },
                { id: '3', x: 95, y: 192, cls: 'warn', bf: 'Yeni eklendi!', by: 34, vtag: 'i=3' }
              ],
              edges: [['5', '10'], ['5', '14'], ['10', '3', 'danger']],
              vars: '<code>i=3 (val=3)</code>, <code>p=1 (val=10)</code> → <code>3 &lt; 10</code> → <code>swap(H[3], H[1])</code>',
              cap: '1) Min-Heap\'e <strong>3</strong> en son boş yaprağa eklendi. Ebeveyni 10 ile karşılaştır: <strong>3 &lt; 10</strong>!'
            },
            {
              nodes: [
                { id: '5', x: 230, y: 48, cls: 'primary', bf: '5', vtag: 'p=0' },
                { id: '3', x: 145, y: 120, cls: 'warn', bf: '3 < 5!', vtag: 'i=1', vside: 'left' },
                { id: '14', x: 315, y: 120, cls: '', bf: '' },
                { id: '10', x: 95, y: 192, cls: '', bf: '', by: 34 }
              ],
              edges: [['5', '3', 'danger'], ['5', '14'], ['3', '10']],
              vars: '<code>i=1 (val=3)</code>, <code>p=0 (val=5)</code> → <code>3 &lt; 5</code> → <code>swap(H[1], H[0])</code>',
              cap: '2) <strong>1. Takas:</strong> 3 ile 10 yer değiştirdi. Yeni ebeveyn 5 ile karşılaştır: hâlâ <strong>3 &lt; 5</strong>!'
            },
            {
              nodes: [
                { id: '3', x: 230, y: 48, cls: 'success', bf: 'Yeni Min Kök ✓', vtag: 'i=0' },
                { id: '5', x: 145, y: 120, cls: '', bf: '' },
                { id: '14', x: 315, y: 120, cls: '', bf: '' },
                { id: '10', x: 95, y: 192, cls: '', bf: '', by: 34 }
              ],
              edges: [['3', '5', 'active'], ['3', '14'], ['5', '10']],
              vars: '<code>i == 0</code> → döngü biter · <code>H = [3, 5, 14, 10]</code> ✓',
              cap: '3) <strong>2. Takas:</strong> 3 köke oturdu! Yukarı süzme (bubble-up) yalnızca ağaç yüksekliği kadar: <strong>O(log n)</strong> ✓'
            }
          ],
          apply
        );
        break;
      }

      /* ---------------- 30. DATA STRUCTURE SELECTION ---------------- */
      case 'ds-select': {
        stage.innerHTML = `
          <div class="sv-select-list">
            <div class="sv-sel-row" id="ds1"><span>Anlık ID / Anahtar Arama</span><strong>Hash Table · O(1)</strong></div>
            <div class="sv-sel-row" id="ds2"><span>Sıralı + Dengeli Arama / Güncelleme</span><strong>AVL / Red-Black · O(log n)</strong></div>
            <div class="sv-sel-row" id="ds3"><span>Sözlük / Autocomplete / Önek</span><strong>Trie · O(L)</strong></div>
            <div class="sv-sel-row" id="ds4"><span>Acil Servis / Öncelik Kuyruğu</span><strong>Min / Max Heap · O(log n)</strong></div>
            <div class="sv-sel-row" id="ds5"><span>Harita / En Kısa Yol / Ağ Maliyeti</span><strong>BFS / Dijkstra / Prim–Kruskal</strong></div>
          </div>
        `;
        setupSim(
          [
            { n: 1, cap: '1) Sıralama gerekmeden anlık arama → <strong>Hash Table O(1)</strong>.' },
            { n: 2, cap: '2) Sıralı aralık + dengeli performans → <strong>AVL / Red-Black O(log n)</strong>.' },
            { n: 3, cap: '3) Kelime tamamlama / önek arama → <strong>Trie O(L)</strong>.' },
            { n: 4, cap: '4) En öncelikliyi hızlı çekme → <strong>Min/Max Heap O(log n)</strong>.' },
            { n: 5, cap: '5) Rota ve ağ bağlantıları → <strong>BFS / Dijkstra / Prim–Kruskal</strong> ✓' }
          ],
          (s) => {
            for (let i = 1; i <= 5; i++) {
              stage.querySelector('#ds' + i)?.classList.toggle('shown', i <= s.n);
            }
          }
        );
        break;
      }

      /* ---------------- 31. MAT105 MINIMALIST MATCHING / TRUE-FALSE ---------------- */
      case 'mat-match': {
        const mq = (scene && scene.matchQuiz) || { mode: 'match', options: [], items: [] };
        const items = mq.items || [];
        const options = mq.options || [];
        const picked = {};
        const revealed = {};

        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const renderMatchStep = (item, idx) => {
          const userPick = picked[idx];
          const isRev = Boolean(revealed[idx]);
          const isAnswered = userPick !== undefined || isRev;
          const isCorrect = userPick === item.answer;

          const optsHtml = options
            .map((opt) => {
              let cls = 'ms-choice-btn';
              if (isAnswered) {
                if (opt === item.answer) cls += ' is-correct';
                else if (opt === userPick) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
            })
            .join('');

          const promptImgHtml = item.promptImg
            ? `<div class="ms-prompt-img"><img src="${esc(item.promptImg)}" alt="Görsel" /></div>`
            : '';
          const diagramSvgHtml = item.diagramSvg
            ? `<div class="ms-svg-diagram">${item.diagramSvg}</div>`
            : '';

          let fbHtml = '';
          if (isAnswered) {
            const fbCls = userPick === undefined ? 'is-info' : (isCorrect ? 'is-ok' : 'is-err');
            const fbHead = userPick === undefined
              ? `Doğru cevap: ${esc(item.answer)}.`
              : (isCorrect ? `Doğru — ${esc(item.answer)}.` : `Doğrusu ${esc(item.answer)}.`);
            const sheetSrc = (item.sheetBox && item.sheetBox.sheetImg) || 'assets/mat105/sheet.png';
            const sheetReveal = (item.sheetBox && item.zoomImg)
              ? `
                <div class="ms-sheet-pair ms-sheet-inline">
                  <div class="ms-sheet-col">
                    <div class="ms-zoom-frame"><img src="${esc(item.zoomImg)}" alt="Formül" /></div>
                  </div>
                  <div class="ms-sheet-col ms-sheet-mini">
                    <div class="ms-locator-frame">
                      <img src="${esc(sheetSrc)}" alt="Formül Kağıdı" />
                      <div class="fvp-highlight" style="left:${item.sheetBox.left}; top:${item.sheetBox.top}; width:${item.sheetBox.width}; height:${item.sheetBox.height};"></div>
                    </div>
                  </div>
                </div>
              `
              : '';
            fbHtml = `
              <div class="ms-feedback ${fbCls}">
                <div class="ms-fb-body">
                  <div class="ms-fb-head">${fbHead}</div>
                  <div class="ms-fb-hint">${item.hint || ''}</div>
                </div>
              </div>
              ${sheetReveal}
            `;
          }

          const impTag = item.important ? '<span class="ms-imp-tag">★ Önemli</span> ' : '';
          stage.innerHTML = `
            <div class="ms-flow">
              <div class="ms-question">${impTag}${item.prompt}</div>
              ${promptImgHtml}
              ${diagramSvgHtml}
              <div class="ms-choices ${mq.mode === 'tf' ? 'is-tf' : ''}">${optsHtml}</div>
              ${!isAnswered ? '<div class="ms-quiet-row"><button type="button" class="ms-link-btn ms-reveal-btn">Cevabı göster</button></div>' : ''}
              ${fbHtml}
            </div>
          `;

          stage.querySelectorAll('.ms-choice-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              if (picked[idx] !== undefined) return;
              picked[idx] = btn.getAttribute('data-opt');
              renderMatchStep(item, idx);
              renderMath(stage);
            });
          });
          stage.querySelector('.ms-reveal-btn')?.addEventListener('click', () => {
            revealed[idx] = true;
            renderMatchStep(item, idx);
            renderMath(stage);
          });
        };

        setupSim(items.map((it) => ({ ...it, cap: '' })), renderMatchStep);
        break;
      }

      /* ---------------- 31b. MAT105 CALM SHEET TOUR (ONE FORMULA AT A TIME) ---------------- */
      case 'mat-sheet-tour': {
        const tour = (scene && scene.tour) || { sheetImg: 'assets/mat105/sheet_midterm.png', items: [] };
        const items = tour.items || [];
        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const renderTourStep = (it) => {
          const titleEl = $('storySceneTitle');
          if (titleEl) {
            titleEl.innerHTML = it.important
              ? `${esc(it.name || scene.title)} <span class="ms-imp-tag">★ Önemli</span>`
              : esc(it.name || scene.title);
          }

          const sb = it.sheetBox || {};
          const sheetSrc = sb.sheetImg || tour.sheetImg || 'assets/mat105/sheet_midterm.png';
          const exList = Array.isArray(it.examples) && it.examples.length
            ? it.examples
            : (it.example ? [it.example] : []);
          const exHtml = exList.length
            ? `
              <div class="ms-examples">
                <div class="ms-examples-title">Örnek soru kalıpları</div>
                <ul>${exList.map((e) => `<li>${e}</li>`).join('')}</ul>
              </div>
            `
            : '';

          if (it.zoomImg && it.sheetBox) {
            stage.innerHTML = `
              <div class="ms-flow">
                <div class="ms-sheet-pair">
                  <div class="ms-sheet-col">
                    <div class="ms-zoom-frame"><img src="${esc(it.zoomImg)}" alt="${esc(it.name)}" /></div>
                    <p class="ms-prose">${it.body || `${it.spot || ''} ${it.when || ''}`}</p>
                    ${exHtml}
                  </div>
                  <div class="ms-sheet-col ms-sheet-mini">
                    <div class="ms-locator-frame">
                      <img src="${esc(sheetSrc)}" alt="Formül Kâğıdı" />
                      <div class="fvp-highlight" style="left:${sb.left}; top:${sb.top}; width:${sb.width}; height:${sb.height};"></div>
                    </div>
                  </div>
                </div>
              </div>
            `;
          } else {
            const svgHtml = it.diagramSvg ? `<div class="ms-svg-diagram">${it.diagramSvg}</div>` : '';
            const imgHtml = it.promptImg ? `<div class="ms-prompt-img"><img src="${esc(it.promptImg)}" alt="${esc(it.name || 'Görsel')}" /></div>` : '';
            stage.innerHTML = `
              <div class="ms-flow">
                ${svgHtml}
                ${imgHtml}
                <p class="ms-prose">${it.body || ''}</p>
                ${exHtml}
              </div>
            `;
          }
        };

        setupSim(items.map((x) => ({ ...x, cap: '' })), renderTourStep);
        break;
      }

      /* ---------------- 32. MAT105 CALM FORMULA / SECTION INTRO ---------------- */
      case 'mat-intro': {
        const intro = (scene && scene.intro) || {};
        const sb = intro.sheetBox;
        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const sheetSrc = (sb && sb.sheetImg) || 'assets/mat105/sheet.png';

        let visualHtml = '';
        if (sb && intro.zoomImg) {
          visualHtml = `
            <div class="ms-sheet-pair">
              <div class="ms-sheet-col">
                <div class="ms-zoom-frame"><img src="${esc(intro.zoomImg)}" alt="${esc(intro.name || 'Formül')}" /></div>
                <p class="ms-prose">${intro.lead || ''}</p>
                ${(intro.points || []).length ? `<div class="ms-examples">${intro.pointsTitle === '' ? '' : `<div class="ms-examples-title">${esc(intro.pointsTitle || 'Örnek soru kalıpları')}</div>`}<ul>${intro.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>` : ''}
              </div>
              <div class="ms-sheet-col ms-sheet-mini">
                <div class="ms-locator-frame">
                  <img src="${esc(sheetSrc)}" alt="Formül Kâğıdı" />
                  <div class="fvp-highlight" style="left:${sb.left}; top:${sb.top}; width:${sb.width}; height:${sb.height};"></div>
                </div>
              </div>
            </div>
          `;
        } else if (intro.fullSheet) {
          visualHtml = `
            <div class="ms-sheet-pair">
              <div class="ms-sheet-col">
                <p class="ms-prose">${intro.lead || ''}</p>
                ${(intro.points || []).length ? `<div class="ms-examples"><ul>${intro.points.map((p) => `<li>${p}</li>`).join('')}</ul></div>` : ''}
              </div>
              <div class="ms-sheet-col ms-sheet-mini">
                <div class="ms-locator-frame">
                  <img src="assets/mat105/sheet.png" alt="Formül Kâğıdı" />
                </div>
              </div>
            </div>
          `;
        } else {
          const listItems = (intro.roadmap || []).concat(intro.points || []);
          const svgHtml = intro.diagramSvg ? `<div class="ms-svg-diagram">${intro.diagramSvg}</div>` : '';
          visualHtml = `
            ${svgHtml}
            <p class="ms-prose">${intro.lead || ''}</p>
            ${listItems.length ? `<div class="ms-examples"><ul>${listItems.map((p) => `<li>${p}</li>`).join('')}</ul></div>` : ''}
          `;
        }

        stage.innerHTML = `<div class="ms-flow">${visualHtml}</div>`;
        setupSim([{ cap: '' }], () => {});
        break;
      }

      /* ---------------- 33. MAT105 GUIDED HIGHLIGHT DEMO (SORU 1) ---------------- */
      case 'mat-demo': {
        const demo = (scene && scene.demo) || { question: '', steps: [] };
        const steps = demo.steps || [];
        const sb = demo.sheetBox;
        const sheetSrc = (sb && sb.sheetImg) || 'assets/mat105/sheet.png';
        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const renderDemoStep = (_step, idx) => {
          const activeHls = new Set((steps[idx] && steps[idx].highlights) || []);
          const seenHls = new Set();
          for (let i = 0; i < idx; i++) {
            ((steps[i] && steps[i].highlights) || []).forEach((h) => seenHls.add(h));
          }

          let streamHtml = '';
          for (let i = 0; i <= idx; i++) {
            const st = steps[i];
            const isCur = i === idx;
            const sheetBlock = (st.showSheet && sb && demo.zoomImg)
              ? `
                <div class="ms-sheet-pair ms-sheet-inline">
                  <div class="ms-sheet-col">
                    <div class="ms-zoom-frame"><img src="${esc(demo.zoomImg)}" alt="Formül" /></div>
                  </div>
                  <div class="ms-sheet-col ms-sheet-mini">
                    <div class="ms-locator-frame">
                      <img src="${esc(sheetSrc)}" alt="Formül Kağıdı" />
                      <div class="fvp-highlight" style="left:${sb.left}; top:${sb.top}; width:${sb.width}; height:${sb.height};"></div>
                    </div>
                  </div>
                </div>
              `
              : '';

            const calcLine = st.calc ? `<pre class="ms-calc">${esc(st.calc)}</pre>` : '';
            const tableLine = st.table ? `<div class="ms-table-line">${st.table}</div>` : '';
            const verdictLine = st.verdict ? `<div class="ms-verdict-line">${st.verdict}</div>` : '';

            streamHtml += `
              <div class="ms-step-row ${isCur ? 'is-current' : 'is-past'}">
                <div class="ms-step-num">${i + 1}</div>
                <div class="ms-step-content">
                  <div class="ms-step-text">${st.text || ''}</div>
                  ${sheetBlock}
                  ${calcLine}
                  ${tableLine}
                  ${verdictLine}
                </div>
              </div>
            `;
          }

          const demoSvgHtml = demo.diagramSvg ? `<div class="ms-svg-diagram">${demo.diagramSvg}</div>` : '';
          const demoImgHtml = demo.promptImg ? `<div class="ms-prompt-img"><img src="${esc(demo.promptImg)}" alt="Soru Görseli" /></div>` : '';

          stage.innerHTML = `
            <div class="ms-flow">
              <div class="ms-question" id="msDemoQ">${demo.question || ''}</div>
              ${demoSvgHtml}
              ${demoImgHtml}
              <div class="ms-stream">${streamHtml}</div>
            </div>
          `;

          stage.querySelectorAll('#msDemoQ mark[data-hl]').forEach((m) => {
            const id = m.getAttribute('data-hl');
            if (activeHls.has(id)) m.classList.add('hl-active');
            else if (seenHls.has(id)) m.classList.add('hl-seen');
          });
        };

        setupSim(steps.map((s) => ({ ...s, cap: '' })), renderDemoStep);
        break;
      }

      /* ---------------- 34. MAT105 INTERACTIVE FILL-IN + ASSIST (SORU 2-5) ---------------- */
      case 'mat-practice': {
        const pr = (scene && scene.practice) || { question: '', tasks: [] };
        const tasks = pr.tasks || [];
        const sb = pr.sheetBox;
        const hasSheet = Boolean(sb && pr.zoomImg);
        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const stateP = {
          unlocked: 0, // highest unlocked task index
          solved: {},  // taskIdx -> true
          values: {},  // `${taskIdx}-${fieldIdx}` -> raw string
          choicePicked: {}, // taskIdx -> chosen string
          assist: {},  // taskIdx -> { kind: 'err'|'ok', msg: string }
          badFields: {}, // `${taskIdx}-${fieldIdx}` -> true
          showSheet: false,
          hintHls: new Set(),
          showAllHints: false,
          guideOpen: {},
          parseRevealed: false,
          parseBlockOk: false,
          parseWrong: null,
          parseVals: {},
          parseBad: {}
        };

        const stripFinalAnswer = (raw) => {
          let s = String(raw || '').trim();
          s = s.replace(/\s*\([^)]*=[^)]*\)\.?$/, '').replace(/\s*\(%[\d.,]+\)\.?$/, '');
          s = s.replace(/\s*[=≈]\s*[+−\-~]?\d[\d.,]*\s*\.?$/, '');
          return s.replace(/\.$/, '').trim();
        };

        const buildTaskGuide = (t) => {
          if (t.guide) return t.guide;
          const lines = [];
          if (Array.isArray(t.fields) && t.fields.length) {
            t.fields.forEach((f) => {
              if (f.wrongHint) {
                const method = stripFinalAnswer(f.wrongHint);
                lines.push(`<li><strong>${f.label}:</strong> ${method}</li>`);
              } else {
                lines.push(`<li><strong>${f.label}:</strong> Sağdaki formül kâğıdından ilgili formülü açıp sorudaki verileri yerine koyarak hesapla.</li>`);
              }
            });
          }
          if (t.choice && Array.isArray(t.choice.options)) {
            const joined = t.choice.options.join(' ');
            if (/kuyruk/i.test(joined)) {
              lines.push('<li><strong>Kuyruk yönü:</strong> Sorunun son cümlesine bak — "fazla / büyük / artmış" → sağ kuyruk, "az / küçük / düşmüş" → sol kuyruk, "farklı / değişmiş" → çift kuyruk.</li>');
            } else if (/0 dışarıda/i.test(joined)) {
              lines.push('<li><strong>Karar kuralı:</strong> Alt ve üst sınır aynı işaretliyse (ikisi de + veya ikisi de −) 0 dışarıdadır (Anlamlı / RED); biri eksi biri artıysa 0 içeridedir (Anlamsız).</li>');
            } else if (/Model 1/i.test(joined)) {
              lines.push('<li><strong>Model seçimi:</strong> Birden fazla model kıyaslanırken en yüksek belirlilik katsayısına (R²) sahip model seçilir.</li>');
            } else {
              lines.push('<li><strong>Karar kuralı:</strong> Hesapladığın test değerini sorudaki tablo sınırıyla kıyasla — sınırı aşıyorsa <strong>H₀ RED</strong>, sınırın içinde kalıyorsa <strong>H₀ REDDEDİLEMEZ</strong>.</li>');
            }
          }
          if (!lines.length) {
            return 'Sağdaki formül kâğıdından ilgili bloğu açıp sorudaki verileri yerine koyarak adım adım hesapla.';
          }
          return `<div class="ms-guide-title">Nasıl yapılır? (Şimdi hesap makinenle kendin çıkar)</div><ul class="ms-guide-list">${lines.join('')}</ul>`;
        };

        const parseNum = (raw) => {
          if (raw === undefined || raw === null) return NaN;
          const cleaned = String(raw).trim().replace(/,/g, '.').replace(/%/g, '').replace(/\s+/g, '');
          if (!cleaned) return NaN;
          // Support simple fractions like 1/2
          if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(cleaned)) {
            const [a, b] = cleaned.split('/').map(Number);
            return b !== 0 ? a / b : NaN;
          }
          return Number(cleaned);
        };

        const renderPractice = (focusSelector = null) => {
          const sheetBlock = (hasSheet && stateP.showSheet)
            ? `
              <div class="ms-sheet-pair ms-sheet-inline">
                <div class="ms-sheet-col">
                  <div class="ms-sub-lbl">Formül</div>
                  <div class="ms-zoom-frame"><img src="${esc(pr.zoomImg)}" alt="Formül" /></div>
                </div>
                <div class="ms-sheet-col ms-sheet-mini">
                  <div class="ms-sub-lbl">Kağıttaki yeri · ${esc(sb.label || '')}</div>
                  <div class="ms-locator-frame">
                    <img src="assets/mat105/sheet.png" alt="Formül Kağıdı" />
                    <div class="fvp-highlight" style="left:${sb.left}; top:${sb.top}; width:${sb.width}; height:${sb.height};"></div>
                  </div>
                </div>
              </div>
            `
            : '';

          let tasksHtml = '';
          for (let ti = 0; ti <= Math.min(stateP.unlocked, tasks.length - 1); ti++) {
            const t = tasks[ti];
            const isSolved = Boolean(stateP.solved[ti]);
            const a = stateP.assist[ti];

            const formulaHtml = t.formula ? `<div class="ms-inline-formula">${t.formula}</div>` : '';

            let inputsHtml = '';
            if (Array.isArray(t.fields) && t.fields.length) {
              const fieldsRow = t.fields.map((f, fi) => {
                const key = `${ti}-${fi}`;
                const val = stateP.values[key] ?? '';
                const cls = `ms-num-input${stateP.badFields[key] ? ' is-bad' : ''}${isSolved ? ' is-good' : ''}`;
                return `
                  <label class="ms-field">
                    <span class="ms-field-lbl">${f.label} =</span>
                    <input type="text" inputmode="decimal" class="${cls}" data-ti="${ti}" data-fi="${fi}" value="${esc(val)}" placeholder="${esc(f.placeholder || '?')}" ${isSolved ? 'disabled' : ''} />
                  </label>
                `;
              }).join('');
              inputsHtml += `<div class="ms-fields-row">${fieldsRow}</div>`;
            }

            if (t.choice && Array.isArray(t.choice.options)) {
              const chosen = stateP.choicePicked[ti];
              const btns = t.choice.options.map((opt) => {
                let cls = 'ms-choice-btn ms-choice-sm';
                if (isSolved && opt === t.choice.answer) cls += ' is-correct';
                else if (chosen === opt && opt !== t.choice.answer) cls += ' is-wrong';
                else if (chosen === opt) cls += ' is-selected';
                return `<button type="button" class="${cls}" data-ti="${ti}" data-opt="${esc(opt)}" ${isSolved ? 'disabled' : ''}>${esc(opt)}</button>`;
              }).join('');
              inputsHtml += `<div class="ms-choices ms-choices-inline">${btns}</div>`;
            }

            const guideBtnLabel = stateP.guideOpen[ti] ? 'Yol göstericiyi gizle' : 'Bulamadım (Nasıl yapılır?)';
            const actionsHtml = (!isSolved && Array.isArray(t.fields) && t.fields.length)
              ? `
                <div class="ms-task-actions">
                  <button type="button" class="btn btn-primary btn-sm ms-check-btn" data-ti="${ti}">Kontrol Et</button>
                  <button type="button" class="ms-link-btn ms-guide-btn" data-ti="${ti}">${guideBtnLabel}</button>
                  <button type="button" class="ms-link-btn ms-fill-btn" data-ti="${ti}">Doğrusunu doldur</button>
                </div>
              `
              : (!isSolved && t.choice ? `
                <div class="ms-task-actions">
                  <button type="button" class="ms-link-btn ms-guide-btn" data-ti="${ti}">${guideBtnLabel}</button>
                  <button type="button" class="ms-link-btn ms-fill-btn" data-ti="${ti}">Cevabı göster</button>
                </div>
              ` : '');

            const guideHtml = (!isSolved && stateP.guideOpen[ti])
              ? `<div class="ms-guide-box">${buildTaskGuide(t)}</div>`
              : '';

            const assistHtml = a
              ? `<div class="ms-assist ${a.kind === 'ok' ? 'is-ok' : 'is-err'}">${a.msg}</div>`
              : '';

            const workHtml = (isSolved && t.work)
              ? `<pre class="ms-calc">${esc(t.work)}</pre>`
              : '';

            tasksHtml += `
              <div class="ms-step-row ${isSolved ? 'is-past' : 'is-current'}">
                <div class="ms-step-num">${isSolved ? '✓' : (ti + 1)}</div>
                <div class="ms-step-content">
                  <div class="ms-step-text">${t.prompt || ''}</div>
                  ${formulaHtml}
                  ${inputsHtml}
                  ${actionsHtml}
                  ${guideHtml}
                  ${assistHtml}
                  ${workHtml}
                </div>
              </div>
            `;
          }

          const allDone = tasks.length > 0 && Boolean(stateP.solved[tasks.length - 1]);
          const doneHtml = (allDone && pr.verdict)
            ? `<div class="ms-verdict-line">${pr.verdict}</div>`
            : '';

          const pracSvgHtml = pr.diagramSvg ? `<div class="ms-svg-diagram">${pr.diagramSvg}</div>` : '';
          const pracImgHtml = pr.promptImg ? `<div class="ms-prompt-img"><img src="${esc(pr.promptImg)}" alt="Soru Görseli" /></div>` : '';

          const parseToggleHtml = `<button type="button" class="ms-parse-toggle${parseMode ? ' is-on' : ''}">${parseMode ? '⚡ Hızlı Parse: AÇIK (Çözüm moduna dön)' : '⚡ Sadece Parse Et (Hızlı Geç)'}</button>`;

          let bodyStreamHtml = `<div class="ms-stream">${tasksHtml}</div>${doneHtml}`;
          if (parseMode) {
            const mBlk = sb && sb.label ? String(sb.label).match(/Formül\s+(\d\/8)/) : null;
            const expectedBlk = mBlk ? mBlk[1] : null;
            const pFields = Array.isArray(pr.parseFields) ? pr.parseFields : [];
            const blockChips = [
              { id: '1/8', txt: '1/8 · SE / Sp²' },
              { id: '2/8', txt: '2/8 · Tek Örn.' },
              { id: '3/8', txt: '3/8 · İki Örn.' },
              { id: '4/8', txt: '4/8 · İki Oran' },
              { id: '5/8', txt: '5/8 · Korelasyon' },
              { id: '6/8', txt: '6/8 · Regresyon' },
              { id: '7/8', txt: '7/8 · ANOVA' },
              { id: '8/8', txt: '8/8 · Katsayı & GA' }
            ];
            if (!stateP.parseRevealed) {
              const needBlock = Boolean(expectedBlk) && !stateP.parseBlockOk;
              if (needBlock) {
                bodyStreamHtml = `
                  <div class="ms-parse-card">
                    <div class="ms-parse-q">1. Adım — Kâğıtta hangi formül bloğunu açarsın?</div>
                    <div class="ms-parse-chips">
                      ${blockChips.map((b) => `<button type="button" class="ms-choice-btn ms-choice-sm ms-parse-chip${stateP.parseWrong === b.id ? ' is-wrong' : ''}" data-blk="${b.id}">${b.txt}</button>`).join('')}
                    </div>
                    ${stateP.parseWrong ? `<div class="ms-assist is-err">Bu blok değil — sorudaki verilere ve istenene tekrar bak.</div>` : ''}
                    <div class="ms-task-actions" style="margin-top:10px;">
                      <button type="button" class="ms-link-btn ms-parse-reveal-btn">Direkt parse'ı aç</button>
                    </div>
                  </div>
                `;
              } else if (pFields.length > 0) {
                const pfHtml = pFields.map((pf, pi) => {
                  const v = stateP.parseVals[pi] ?? '';
                  const cls = `ms-num-input${stateP.parseBad[pi] ? ' is-bad' : ''}`;
                  return `
                    <label class="ms-field">
                      <span class="ms-field-lbl">${pf.label} =</span>
                      <input type="text" inputmode="decimal" class="${cls} ms-parse-inp" data-pi="${pi}" value="${esc(v)}" placeholder="?" />
                    </label>
                  `;
                }).join('');
                const badCount = Object.keys(stateP.parseBad).length;
                bodyStreamHtml = `
                  <div class="ms-parse-card">
                    <div class="ms-parse-q">${expectedBlk ? `✓ ${esc(sb.label)} · ` : ''}2. Adım — İşlem yapmadan sorudaki verileri yerine yaz:</div>
                    <div class="ms-fields-row">${pfHtml}</div>
                    ${badCount ? `<div class="ms-assist is-err">Kırmızı kutuları sorudaki sayılarla tekrar eşleştir (işlem yapma, soruda duranı yaz).</div>` : ''}
                    <div class="ms-task-actions" style="margin-top:10px;">
                      <button type="button" class="btn btn-primary btn-sm ms-parse-check-btn">Kontrol Et</button>
                      <button type="button" class="ms-link-btn ms-parse-reveal-btn">Direkt parse'ı aç</button>
                    </div>
                  </div>
                `;
              } else {
                bodyStreamHtml = `
                  <div class="ms-parse-card">
                    <div class="ms-parse-q">Sorudaki verileri kafanda eşleştirip tek tıkla kontrol et:</div>
                    <div class="ms-task-actions" style="margin-top:10px;">
                      <button type="button" class="btn btn-primary btn-sm ms-parse-reveal-btn">⚡ Parse'ı Aç</button>
                    </div>
                  </div>
                `;
              }
            } else {
              const parsedStepsHtml = tasks.map((t, ti) => {
                const guideStr = buildTaskGuide(t);
                const workStr = t.work ? `<pre class="ms-calc">${esc(t.work)}</pre>` : '';
                return `
                  <div class="ms-step-row is-past">
                    <div class="ms-step-num">${ti + 1}</div>
                    <div class="ms-step-content">
                      <div class="ms-step-text">${t.prompt || ''}</div>
                      <div class="ms-guide-box">${guideStr}</div>
                      ${workStr}
                    </div>
                  </div>
                `;
              }).join('');
              bodyStreamHtml = `
                <div class="ms-parse-done-head">
                  <span>✓ Parse Doğru!${sb && sb.label ? ` · ${esc(sb.label)}` : ''}</span>
                  <button type="button" class="btn btn-primary btn-sm ms-next-scene">Sonraki Soru →</button>
                </div>
                <div class="ms-stream">${parsedStepsHtml}</div>
                ${pr.verdict ? `<div class="ms-verdict-line">${pr.verdict}</div>` : ''}
              `;
            }
          }

          stage.innerHTML = `
            <div class="ms-flow">
              <div class="ms-question" id="msPracQ">${pr.question || ''}</div>
              ${pracSvgHtml}
              ${pracImgHtml}
              <div class="ms-quiet-row">
                ${parseToggleHtml}
                ${hasSheet ? `<button type="button" class="ms-link-btn ms-toggle-sheet">${stateP.showSheet ? 'Kâğıdı gizle' : 'Kâğıtta yerini gör'}</button>` : ''}
                ${!parseMode ? `<button type="button" class="ms-link-btn ms-toggle-hint">${stateP.showAllHints ? 'İpucunu gizle' : 'Verileri işaretle'}</button>` : ''}
              </div>
              ${sheetBlock}
              ${bodyStreamHtml}
            </div>
          `;

          // Apply highlights on demand, on mistake, or when Fast Parse is revealed
          stage.querySelectorAll('#msPracQ mark[data-hl]').forEach((m) => {
            const id = m.getAttribute('data-hl');
            if ((parseMode && stateP.parseRevealed) || stateP.showAllHints || stateP.hintHls.has(id)) {
              m.classList.add('hl-active');
            }
          });

          // Bind listeners
          stage.querySelector('.ms-parse-toggle')?.addEventListener('click', () => {
            setParseMode(!parseMode);
            stateP.parseRevealed = false;
            stateP.parseBlockOk = false;
            stateP.parseWrong = null;
            stateP.parseVals = {};
            stateP.parseBad = {};
            renderPractice();
          });
          stage.querySelectorAll('.ms-parse-chip').forEach((btn) => {
            btn.addEventListener('click', () => {
              const picked = btn.dataset.blk;
              const mBlk = sb && sb.label ? String(sb.label).match(/Formül\s+(\d\/8)/) : null;
              const expectedBlk = mBlk ? mBlk[1] : null;
              const pFields = Array.isArray(pr.parseFields) ? pr.parseFields : [];
              if (!expectedBlk || picked === expectedBlk) {
                stateP.parseBlockOk = true;
                stateP.parseWrong = null;
                if (!pFields.length) stateP.parseRevealed = true;
                renderPractice(pFields.length ? '.ms-parse-inp[data-pi="0"]' : null);
              } else {
                stateP.parseWrong = picked;
                renderPractice();
              }
            });
          });
          const checkParseFields = () => {
            const pFields = Array.isArray(pr.parseFields) ? pr.parseFields : [];
            let allOk = true;
            stateP.parseBad = {};
            pFields.forEach((pf, pi) => {
              const num = parseNum(stateP.parseVals[pi] ?? '');
              const tol = pf.tol !== undefined ? pf.tol : Math.max(0.01, Math.abs(pf.answer) * 0.005);
              if (Number.isNaN(num) || Math.abs(num - pf.answer) > tol) {
                allOk = false;
                stateP.parseBad[pi] = true;
              }
            });
            if (allOk) {
              stateP.parseRevealed = true;
              renderPractice();
            } else {
              renderPractice('.ms-parse-inp.is-bad');
            }
          };
          stage.querySelectorAll('.ms-parse-inp').forEach((inp) => {
            inp.addEventListener('input', () => {
              stateP.parseVals[Number(inp.dataset.pi)] = inp.value;
            });
            inp.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                checkParseFields();
              }
            });
          });
          stage.querySelector('.ms-parse-check-btn')?.addEventListener('click', checkParseFields);
          stage.querySelector('.ms-parse-reveal-btn')?.addEventListener('click', () => {
            stateP.parseBlockOk = true;
            stateP.parseRevealed = true;
            stateP.parseWrong = null;
            renderPractice();
          });
          stage.querySelector('.ms-toggle-sheet')?.addEventListener('click', () => {
            stateP.showSheet = !stateP.showSheet;
            renderPractice();
          });
          stage.querySelector('.ms-toggle-hint')?.addEventListener('click', () => {
            stateP.showAllHints = !stateP.showAllHints;
            renderPractice();
          });

          const checkTask = (ti) => {
            const t = tasks[ti];
            if (!t || stateP.solved[ti]) return;
            let allOk = true;
            const errMsgs = [];

            if (Array.isArray(t.fields)) {
              t.fields.forEach((f, fi) => {
                const key = `${ti}-${fi}`;
                const raw = stateP.values[key] ?? '';
                if (f.textAnswer !== undefined) {
                  const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
                  const accepted = Array.isArray(f.textAnswer) ? f.textAnswer.map(norm) : [norm(f.textAnswer)];
                  if (accepted.includes(norm(raw))) {
                    delete stateP.badFields[key];
                  } else {
                    allOk = false;
                    stateP.badFields[key] = true;
                    if (f.hl) stateP.hintHls.add(f.hl);
                    errMsgs.push(f.wrongHint || `<strong>${f.label}</strong> alanını tekrar kontrol et.`);
                  }
                  return;
                }
                const num = parseNum(raw);
                const tol = f.tol !== undefined ? f.tol : Math.max(0.03, Math.abs(f.answer) * 0.015);
                if (!Number.isNaN(num) && Math.abs(num - f.answer) <= tol) {
                  delete stateP.badFields[key];
                } else {
                  allOk = false;
                  stateP.badFields[key] = true;
                  if (f.hl) stateP.hintHls.add(f.hl);

                  // Check explicit exam-trap hints first
                  let matchedTrap = null;
                  if (!Number.isNaN(num) && Array.isArray(f.traps)) {
                    matchedTrap = f.traps.find((tr) => Math.abs(num - tr.val) <= (tr.tol ?? 0.03));
                  }
                  if (matchedTrap) {
                    errMsgs.push(matchedTrap.msg);
                  } else if (Number.isNaN(num)) {
                    errMsgs.push(`<strong>${f.label}</strong> alanını sayı olarak doldur.`);
                  } else {
                    errMsgs.push(f.wrongHint || `<strong>${f.label}</strong> değeri uyuşmadı — sorudaki işaretli yere tekrar bak.`);
                  }
                }
              });
            }

            if (t.choice && !t.fields) {
              const ch = stateP.choicePicked[ti];
              if (ch !== t.choice.answer) {
                allOk = false;
                errMsgs.push(t.choice.wrongHint || `Tekrar düşün — doğru seçenek bu değil.`);
              }
            } else if (t.choice && t.fields) {
              const ch = stateP.choicePicked[ti];
              if (ch !== t.choice.answer) {
                allOk = false;
                errMsgs.push(t.choice.wrongHint || `Seçimini de işaretle / kontrol et.`);
              }
            }

            if (allOk) {
              stateP.solved[ti] = true;
              stateP.assist[ti] = { kind: 'ok', msg: t.okMsg || 'Doğru!' };
              if (ti + 1 < tasks.length && stateP.unlocked < ti + 1) {
                stateP.unlocked = ti + 1;
              }
              const nextFocus = (ti + 1 < tasks.length) ? `input[data-ti="${ti + 1}"][data-fi="0"]` : null;
              renderPractice(nextFocus);
            } else {
              stateP.assist[ti] = { kind: 'err', msg: errMsgs.join(' ') };
              renderPractice(`input[data-ti="${ti}"].is-bad`);
            }
          };

          stage.querySelectorAll('.ms-num-input').forEach((inp) => {
            inp.addEventListener('input', () => {
              const key = `${inp.dataset.ti}-${inp.dataset.fi}`;
              stateP.values[key] = inp.value;
            });
            inp.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                checkTask(Number(inp.dataset.ti));
              }
            });
          });

          stage.querySelectorAll('.ms-choice-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const ti = Number(btn.dataset.ti);
              const opt = btn.dataset.opt;
              const t = tasks[ti];
              stateP.choicePicked[ti] = opt;
              if (!t.fields || !t.fields.length) {
                checkTask(ti);
              } else {
                renderPractice();
              }
            });
          });

          stage.querySelectorAll('.ms-check-btn').forEach((btn) => {
            btn.addEventListener('click', () => checkTask(Number(btn.dataset.ti)));
          });

          stage.querySelectorAll('.ms-guide-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const ti = Number(btn.dataset.ti);
              stateP.guideOpen[ti] = !stateP.guideOpen[ti];
              const t = tasks[ti];
              if (stateP.guideOpen[ti] && t && Array.isArray(t.fields)) {
                t.fields.forEach((f) => {
                  if (f.hl) stateP.hintHls.add(f.hl);
                });
              }
              renderPractice(stateP.guideOpen[ti] ? `input[data-ti="${ti}"][data-fi="0"]` : null);
            });
          });

          stage.querySelectorAll('.ms-fill-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const ti = Number(btn.dataset.ti);
              const t = tasks[ti];
              if (!t) return;
              if (Array.isArray(t.fields)) {
                t.fields.forEach((f, fi) => {
                  const key = `${ti}-${fi}`;
                  const fillVal = f.textAnswer !== undefined
                    ? (Array.isArray(f.textAnswer) ? f.textAnswer[0] : f.textAnswer)
                    : f.answer;
                  stateP.values[key] = String(fillVal);
                  delete stateP.badFields[key];
                });
              }
              if (t.choice) {
                stateP.choicePicked[ti] = t.choice.answer;
              }
              stateP.solved[ti] = true;
              stateP.assist[ti] = { kind: 'ok', msg: t.okMsg || 'Doğru değerler dolduruldu — mantığını inceleyip devam et.' };
              if (ti + 1 < tasks.length && stateP.unlocked < ti + 1) {
                stateP.unlocked = ti + 1;
              }
              renderPractice();
            });
          });

          stage.querySelector('.ms-next-scene')?.addEventListener('click', () => nextStep());
          renderMath(stage);

          if (focusSelector) {
            const el = stage.querySelector(focusSelector);
            if (el) el.focus();
          }
        };

        setupSim([{ cap: '' }], () => {});
        renderPractice();
        break;
      }

      /* ---------------- 35. MAT105 INTERACTIVE GRAPH DRAWING GUIDE ---------------- */
      case 'mat-graph': {
        const g = (scene && scene.graph) || { kind: 'histogram', steps: [] };
        const steps = g.steps || [];

        const drawGraphSvg = (kind, stepIdx) => {
          if (kind === 'histogram') {
            const bars = [
              { x: 70, w: 64, h: 48, lbl: '0-10', mid: 102, f: 4 },
              { x: 134, w: 64, h: 96, lbl: '10-20', mid: 166, f: 8 },
              { x: 198, w: 64, h: 144, lbl: '20-30', mid: 230, f: 12 },
              { x: 262, w: 64, h: 72, lbl: '30-40', mid: 294, f: 6 },
              { x: 326, w: 64, h: 24, lbl: '40-50', mid: 358, f: 2 }
            ];
            const base = 192;
            const showBars = stepIdx >= 1;
            const showPoly = stepIdx >= 2;
            const barsSvg = showBars
              ? bars.map((b) => `
                  <rect x="${b.x}" y="${base - b.h}" width="${b.w}" height="${b.h}" fill="rgba(0,86,210,0.16)" stroke="#0056d2" stroke-width="1.8" />
                  <text x="${b.mid}" y="${base + 16}" text-anchor="middle" font-size="11" fill="currentColor">${b.lbl}</text>
                  <text x="${b.mid}" y="${base - b.h - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0056d2">${b.f}</text>
                `).join('')
              : '';
            const polyPts = `38,${base} ` + bars.map((b) => `${b.mid},${base - b.h}`).join(' ') + ` 422,${base}`;
            const polySvg = showPoly
              ? `
                <polyline points="${polyPts}" fill="none" stroke="#ef4444" stroke-width="2.4" />
                ${bars.map((b) => `<circle cx="${b.mid}" cy="${base - b.h}" r="4" fill="#ef4444" />`).join('')}
              `
              : '';
            return `
              <svg class="ms-graph-svg" viewBox="0 0 460 228" role="img">
                <line x1="52" y1="22" x2="52" y2="${base}" stroke="currentColor" stroke-width="1.6" />
                <line x1="52" y1="${base}" x2="432" y2="${base}" stroke="currentColor" stroke-width="1.6" />
                <text x="16" y="34" font-size="11" font-weight="700" fill="currentColor">f</text>
                <text x="415" y="${base + 18}" font-size="11" font-weight="700" fill="currentColor">Sınıf</text>
                ${barsSvg}
                ${polySvg}
              </svg>
            `;
          }

          if (kind === 'boxplot') {
            // Scale: 0 -> x=50, 45 -> x=425  (scale = 375/45 = 8.333 px per unit)
            const sx = (v) => (50 + (v / 45) * 375).toFixed(1);
            const ticks = [0, 10, 13, 18, 23, 30, 38, 42];
            const showBox = stepIdx >= 1;
            const showWhiskers = stepIdx >= 2;
            const showOutlier = stepIdx >= 3;
            return `
              <svg class="ms-graph-svg" viewBox="0 0 460 190" role="img">
                <line x1="45" y1="145" x2="435" y2="145" stroke="currentColor" stroke-width="1.5" />
                ${ticks.map((t) => `
                  <line x1="${sx(t)}" y1="140" x2="${sx(t)}" y2="150" stroke="currentColor" stroke-width="1.2" />
                  <text x="${sx(t)}" y="166" text-anchor="middle" font-size="10.5" fill="currentColor">${t}</text>
                `).join('')}
                ${showBox ? `
                  <rect x="${sx(13)}" y="58" width="${(Number(sx(23)) - Number(sx(13))).toFixed(1)}" height="54" fill="rgba(0,86,210,0.16)" stroke="#0056d2" stroke-width="2" rx="3" />
                  <line x1="${sx(18)}" y1="58" x2="${sx(18)}" y2="112" stroke="#ef4444" stroke-width="2.6" />
                  <text x="${sx(13)}" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0056d2">Q1=13</text>
                  <text x="${sx(18)}" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">Q2=18</text>
                  <text x="${sx(23)}" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0056d2">Q3=23</text>
                ` : ''}
                ${showWhiskers ? `
                  <line x1="${sx(10)}" y1="85" x2="${sx(13)}" y2="85" stroke="currentColor" stroke-width="2" />
                  <line x1="${sx(10)}" y1="70" x2="${sx(10)}" y2="100" stroke="currentColor" stroke-width="2" />
                  <line x1="${sx(23)}" y1="85" x2="${sx(24)}" y2="85" stroke="currentColor" stroke-width="2" />
                  <line x1="${sx(24)}" y1="70" x2="${sx(24)}" y2="100" stroke="currentColor" stroke-width="2" />
                  <line x1="${sx(38)}" y1="42" x2="${sx(38)}" y2="132" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 4" />
                  <text x="${sx(38)}" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">Üst sınır = 38</text>
                ` : ''}
                ${showOutlier ? `
                  <circle cx="${sx(42)}" cy="85" r="5.5" fill="#ef4444" />
                  <text x="${sx(42)}" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">42 (Aykırı!)</text>
                ` : ''}
              </svg>
            `;
          }

          if (kind === 'bell') {
            // 3 tail modes: step 0 = Çift kuyruk, step 1 = Sağ kuyruk, step 2 = Sol kuyruk
            const mode = stepIdx === 0 ? 'two' : (stepIdx === 1 ? 'right' : 'left');
            const leftShade = (mode === 'two' || mode === 'left')
              ? `<path d="M 55 150 C 78 148, 100 135, 118 112 L 118 150 Z" fill="rgba(239,68,68,0.28)" />
                 <line x1="118" y1="108" x2="118" y2="154" stroke="#ef4444" stroke-width="2" />
                 <text x="118" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">${mode === 'two' ? '−1.96' : '−1.645'}</text>
                 <text x="86" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">RED</text>`
              : '';
            const rightShade = (mode === 'two' || mode === 'right')
              ? `<path d="M 342 112 C 360 135, 382 148, 405 150 L 342 150 Z" fill="rgba(239,68,68,0.28)" />
                 <line x1="342" y1="108" x2="342" y2="154" stroke="#ef4444" stroke-width="2" />
                 <text x="342" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">${mode === 'two' ? '+1.96' : '+1.645'}</text>
                 <text x="374" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">RED</text>`
              : '';
            const lbl = mode === 'two' ? 'Çift Kuyruk (H₁: μ ≠ μ₀ · α/2 = 0.025)' : (mode === 'right' ? 'Sağ Kuyruk (H₁: μ > μ₀ · α = 0.05)' : 'Sol Kuyruk (H₁: μ < μ₀ · α = 0.05)');
            return `
              <svg class="ms-graph-svg" viewBox="0 0 460 185" role="img">
                <text x="230" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0056d2">${lbl}</text>
                <line x1="40" y1="150" x2="420" y2="150" stroke="currentColor" stroke-width="1.5" />
                ${leftShade}
                ${rightShade}
                <path d="M 55 150 C 125 148, 175 40, 230 40 C 285 40, 335 148, 405 150" fill="none" stroke="currentColor" stroke-width="2.2" />
                <line x1="230" y1="40" x2="230" y2="150" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.55" />
                <text x="230" y="168" text-anchor="middle" font-size="10.5" fill="currentColor">0</text>
                <text x="230" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" opacity="0.75">H₀ Kabul Bölgesi</text>
              </svg>
            `;
          }

          // scatter plot: real 4-step exam drawing (1,2),(2,3),(3,5),(4,6) + Ŷ = 0.5 + 1.4X + (x̄,ȳ)=(2.5,4)
          // Coordinate mapping: X in [0..4.5] -> px 44..260, Y in [0..7] -> px 192..26
          const pxX = (x) => (44 + (x / 4.5) * 216).toFixed(1);
          const pxY = (y) => (192 - (y / 7) * 166).toFixed(1);
          const dataPts = [[1, 2], [2, 3], [3, 5], [4, 6]];
          const showPts = stepIdx >= 1;
          const showLine = stepIdx >= 2;
          const showDirs = stepIdx >= 3;

          const miniDir = (oy, title, pts, line) => `
            <g transform="translate(296, ${oy})">
              <text x="72" y="10" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">${title}</text>
              <line x1="18" y1="16" x2="18" y2="54" stroke="currentColor" stroke-width="1.1" />
              <line x1="18" y1="54" x2="128" y2="54" stroke="currentColor" stroke-width="1.1" />
              ${line ? `<line x1="${line[0]}" y1="${line[1]}" x2="${line[2]}" y2="${line[3]}" stroke="#0056d2" stroke-width="1.4" stroke-dasharray="3 2" />` : ''}
              ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#0056d2" />`).join('')}
            </g>
          `;

          return `
            <svg class="ms-graph-svg" viewBox="0 0 460 220" role="img">
              <line x1="44" y1="22" x2="44" y2="192" stroke="currentColor" stroke-width="1.6" />
              <line x1="44" y1="192" x2="266" y2="192" stroke="currentColor" stroke-width="1.6" />
              <text x="262" y="208" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">X</text>
              <text x="28" y="28" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor">Y</text>
              ${[1, 2, 3, 4].map((x) => `
                <line x1="${pxX(x)}" y1="188" x2="${pxX(x)}" y2="196" stroke="currentColor" stroke-width="1.2" />
                <text x="${pxX(x)}" y="209" text-anchor="middle" font-size="10" fill="currentColor">${x}</text>
              `).join('')}
              ${[1, 2, 3, 4, 5, 6, 7].map((y) => `
                <line x1="40" y1="${pxY(y)}" x2="48" y2="${pxY(y)}" stroke="currentColor" stroke-width="1.2" />
                <text x="34" y="${(Number(pxY(y)) + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="currentColor">${y}</text>
              `).join('')}
              ${showPts ? dataPts.map(([x, y]) => `
                <circle cx="${pxX(x)}" cy="${pxY(y)}" r="4.5" fill="#0056d2" />
                <text x="${(Number(pxX(x)) - 6).toFixed(1)}" y="${(Number(pxY(y)) - 8).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="600" fill="currentColor">(${x},${y})</text>
              `).join('') : ''}
              ${showLine ? `
                <line x1="${pxX(1)}" y1="${pxY(1.9)}" x2="${pxX(4)}" y2="${pxY(6.1)}" stroke="#ef4444" stroke-width="2.2" />
                <circle cx="${pxX(1)}" cy="${pxY(1.9)}" r="3.2" fill="#ef4444" />
                <circle cx="${pxX(4)}" cy="${pxY(6.1)}" r="3.2" fill="#ef4444" />
                <circle cx="${pxX(2.5)}" cy="${pxY(4)}" r="4.8" fill="#16a34a" stroke="#fff" stroke-width="1.2" />
                <text x="${(Number(pxX(2.5)) + 8).toFixed(1)}" y="${(Number(pxY(4)) + 14).toFixed(1)}" font-size="9.5" font-weight="700" fill="#16a34a">(x̄, ȳ) = (2.5, 4)</text>
                <text x="${pxX(2.4)}" y="34" font-size="10" font-weight="700" fill="#ef4444">Ŷ = 0.5 + 1.4X</text>
              ` : ''}
              ${showDirs ? `
                <line x1="286" y1="16" x2="286" y2="206" stroke="currentColor" stroke-width="1" opacity="0.2" />
                ${miniDir(10, 'Pozitif (r > 0)', [[30,48],[52,40],[74,32],[96,24],[116,18]], [24,50,122,18])}
                ${miniDir(78, 'Negatif (r < 0)', [[30,20],[52,28],[74,34],[96,42],[116,48]], [24,18,122,50])}
                ${miniDir(146, 'İlişki Yok (r ≈ 0)', [[30,28],[48,46],[68,22],[90,48],[112,30]], null)}
              ` : ''}
            </svg>
          `;
        };

        const renderGraphStep = (st, idx) => {
          let streamHtml = '';
          for (let i = 0; i <= idx; i++) {
            streamHtml += `
              <div class="ms-step-row ${i === idx ? 'is-current' : 'is-past'}">
                <div class="ms-step-num">${i + 1}</div>
                <div class="ms-step-content"><div class="ms-step-text">${steps[i].text}</div></div>
              </div>
            `;
          }
          stage.innerHTML = `
            <div class="ms-flow">
              ${g.prompt ? `<div class="ms-question">${g.prompt}</div>` : ''}
              <div class="ms-graph-box">${drawGraphSvg(g.kind, idx)}</div>
              <div class="ms-stream">${streamHtml}</div>
            </div>
          `;
        };

        setupSim(steps.map((s) => ({ ...s, cap: '' })), renderGraphStep);
        break;
      }

      default:
        setupSim([{ cap: '' }], () => {});
    }
  }

  return {
    init,
    hasStory,
    getLaunchLabel,
    getSavedOpenCourseId,
    open,
    close,
    isOpen: () => isOpen
  };
})();
