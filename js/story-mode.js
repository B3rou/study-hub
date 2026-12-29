/**
 * StudyHub Story Mode ("Animasyonlu Anlatım")
 * Sahne sahne akan, ok animasyonlu, daktilo efektli ve canlı SVG görselli konu anlatım motoru.
 * Mevcut doküman görünümünden tamamen ayrıdır; adım tamamlamaları ana ilerlemeyle senkron çalışır.
 */
window.StudyStory = (() => {
  let hooks = null;
  let isOpen = false;
  let activeStory = null;
  let chapterIdx = 0;
  let sceneIdx = 0;
  let typingTimer = null;
  let visualTimers = [];
  let isTyping = false;
  let currentFullLead = '';
  let speedMode = 'normal'; // 'normal' (14ms), 'fast' (5ms), 'instant' (0ms)

  const $ = (id) => document.getElementById(id);

  function clearAllTimers() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    visualTimers.forEach((t) => clearTimeout(t));
    visualTimers = [];
    isTyping = false;
  }

  function addVTimer(fn, ms) {
    const id = setTimeout(fn, ms);
    visualTimers.push(id);
    return id;
  }

  function getStoryForCourse(courseId) {
    const reg = window.STUDYHUB_STORIES || {};
    return reg[courseId] || null;
  }

  function hasStory(courseId) {
    return Boolean(getStoryForCourse(courseId));
  }

  function init(appHooks) {
    hooks = appHooks;
    const overlay = $('storyModeView');
    if (!overlay) return;

    $('storyExitBtn')?.addEventListener('click', close);
    $('storyPrevBtn')?.addEventListener('click', prevStep);
    $('storyNextBtn')?.addEventListener('click', nextStep);
    $('storyReplayVisualBtn')?.addEventListener('click', () => {
      const scene = getCurrentScene();
      if (scene) runVisual(scene.visual);
    });
    $('storySpeedBtn')?.addEventListener('click', cycleSpeed);
    $('storyTextBox')?.addEventListener('click', () => {
      if (isTyping) finishTypingImmediately();
    });

    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (isTyping) finishTypingImmediately();
        else nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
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

    // Pick matching chapter for current lesson, or first incomplete chapter, or 0
    let idx = story.chapters.findIndex((c) => c.lessonId === lessonId);
    if (idx < 0 && hooks) {
      idx = story.chapters.findIndex((c) => !hooks.isLessonCompleted(c.lessonId));
    }
    chapterIdx = idx >= 0 ? idx : 0;
    sceneIdx = 0;

    document.body.classList.add('story-mode-open');
    $('lessonWrap')?.classList.add('hidden');
    $('homeMenuView')?.classList.add('hidden');
    $('storyModeView')?.classList.remove('hidden');

    updateSpeedBtn();
    renderChapterRail();
    showChapterBridge(story.chapters[chapterIdx].moduleLabel, story.chapters[chapterIdx].shortTitle, () => {
      renderScene(true);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function close() {
    if (!isOpen) return;
    clearAllTimers();
    const shelf = $('storyVideoShelf');
    if (shelf) {
      shelf.innerHTML = '';
      shelf.classList.add('hidden');
    }
    isOpen = false;
    document.body.classList.remove('story-mode-open');
    $('storyModeView')?.classList.add('hidden');
    $('lessonWrap')?.classList.remove('hidden');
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
    // Force reflow so SVG stroke-dashoffset animation replays cleanly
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

    renderSceneStepper(animateArrow);

    const card = $('storyStageCard');
    if (card) {
      card.classList.remove('story-enter');
      void card.offsetWidth;
      card.classList.add('story-enter');
    }

    $('storySceneTag').textContent = `${ch.shortTitle} · ${scene.tag}`;
    $('storySceneCounter').textContent = `Sahne ${sceneIdx + 1} / ${ch.scenes.length}`;
    $('storySceneTitle').textContent = scene.title;

    // Prepare bullets (hidden initially, revealed sequentially)
    const bulletsEl = $('storyBullets');
    bulletsEl.innerHTML = (scene.bullets || [])
      .map((b, i) => `<li class="story-bullet-item" data-bidx="${i}">${b}</li>`)
      .join('');

    // Start live SVG visual
    runVisual(scene.visual);

    // Optional short recap videos at the end of each chapter
    renderChapterVideos(ch, sceneIdx === ch.scenes.length - 1);

    // Update buttons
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
      nextBtn.textContent = 'İlerle →';
    }

    // Start typewriter for lead text
    startTypewriter(scene.lead || '');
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
        addVTimer(() => el.classList.add('visible'), idx * 130);
      }
    });
  }

  function prevStep() {
    if (!activeStory) return;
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
      showChapterBridge(fromTitle, ch.shortTitle, () => renderScene(false));
    }
  }

  function nextStep() {
    if (!activeStory) return;
    const ch = getCurrentChapter();
    if (!ch) return;

    if (sceneIdx < ch.scenes.length - 1) {
      sceneIdx += 1;
      renderScene(true);
      return;
    }

    // End of chapter → mark this lesson complete in StudyHub!
    if (hooks && hooks.markLessonCompleted) {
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
      showChapterBridge(prevTitle, nextCh.shortTitle, () => renderScene(true));
    } else {
      // Completed final chapter → return to document view and open Final Exam lesson!
      close();
      if (hooks && hooks.selectLesson) {
        hooks.selectLesson('bil211-6-1');
      }
    }
  }

  /* =========================================================================
   *  LIVE ANIMATED SVG VISUALS FOR EVERY BIL211 SCENE
   * ========================================================================= */
  function runVisual(key) {
    visualTimers.forEach((t) => clearTimeout(t));
    visualTimers = [];

    const stage = $('storyVisualStage');
    const caption = $('storyVisualCaption');
    if (!stage) return;
    stage.innerHTML = '';
    if (caption) caption.textContent = '';

    const setCap = (txt) => {
      if (caption) caption.textContent = txt;
    };

    // Helper: create smooth animated node-edge tree canvas
    function renderMovingTree(nodesStart, edgesStart, captionStart) {
      stage.innerHTML = `
        <svg class="sv-svg" viewBox="0 0 420 210" role="img">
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
      nodesStart.forEach((n) => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'sv-node');
        g.style.transform = `translate(${n.x}px, ${n.y}px)`;
        g.innerHTML = `
          <circle r="20" class="sv-circle ${n.cls || ''}"></circle>
          <text class="sv-label" y="5" text-anchor="middle">${n.label}</text>
          <text class="sv-badge" y="-25" text-anchor="middle">${n.bf || ''}</text>
        `;
        gNodes.appendChild(g);
        nodeEls[n.id] = g;
      });

      function drawEdges(edges) {
        gEdges.innerHTML = '';
        edges.forEach(([a, b, cls]) => {
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', a.x);
          line.setAttribute('y1', a.y);
          line.setAttribute('x2', b.x);
          line.setAttribute('y2', b.y);
          line.setAttribute('class', `sv-edge ${cls || ''}`);
          gEdges.appendChild(line);
        });
      }

      const posMap = {};
      nodesStart.forEach((n) => (posMap[n.id] = { x: n.x, y: n.y }));
      drawEdges(edgesStart.map(([a, b, c]) => [posMap[a], posMap[b], c]));
      setCap(captionStart || '');

      return {
        moveTo(nextNodes, nextEdges, capText) {
          nextNodes.forEach((n) => {
            posMap[n.id] = { x: n.x, y: n.y };
            const g = nodeEls[n.id];
            if (!g) return;
            g.style.transform = `translate(${n.x}px, ${n.y}px)`;
            const c = g.querySelector('.sv-circle');
            if (c) c.setAttribute('class', `sv-circle ${n.cls || ''}`);
            const b = g.querySelector('.sv-badge');
            if (b && n.bf !== undefined) b.textContent = n.bf;
          });
          if (nextEdges) {
            drawEdges(nextEdges.map(([a, b, c]) => [posMap[a], posMap[b], c]));
          }
          if (capText !== undefined) setCap(capText);
        },
        setOverlay(html) {
          gOver.innerHTML = html;
        }
      };
    }

    switch (key) {
      case 'avl-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 205" role="img">
            <line x1="210" y1="42" x2="128" y2="104" class="sv-edge"/>
            <line x1="210" y1="42" x2="292" y2="104" class="sv-edge"/>
            <line x1="128" y1="104" x2="82" y2="164" class="sv-edge"/>
            <line x1="128" y1="104" x2="174" y2="164" class="sv-edge" stroke-dasharray="4 4"/>
            <g transform="translate(210,42)"><circle id="apR" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">20</text><text id="apRb" y="-24" text-anchor="middle" class="sv-badge">h = ?</text></g>
            <g transform="translate(128,104)"><circle id="apL" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">10</text><text id="apLb" x="-44" y="5" text-anchor="middle" class="sv-badge">h = ?</text></g>
            <g transform="translate(292,104)"><circle id="apRt" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">30</text><text id="apRtb" x="44" y="5" text-anchor="middle" class="sv-badge">h = ?</text></g>
            <g transform="translate(82,164)"><circle id="apLL" r="17" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">5</text><text id="apLLb" y="30" text-anchor="middle" class="sv-badge">h = ?</text></g>
            <g transform="translate(174,164)"><rect x="-18" y="-12" width="36" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-dasharray="3 3"/><text y="4" text-anchor="middle" class="sv-badge">NULL</text><text id="apNb" y="28" text-anchor="middle" class="sv-badge">h = 0</text></g>
          </svg>
        `;
        setCap('Yükseklik en alttan yukarı sayılır: NULL = 0');
        addVTimer(() => {
          stage.querySelector('#apLL')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#apRt')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#apLLb').textContent = 'Yaprak: h = 1';
          stage.querySelector('#apRtb').textContent = 'h = 1';
          setCap('1) Çocuğu olmayan yapraklar (5 ve 30): h = 1');
        }, 700);
        addVTimer(() => {
          stage.querySelector('#apL')?.setAttribute('class', 'sv-circle warn');
          stage.querySelector('#apLb').textContent = 'h=2, BF=+1';
          setCap('2) 10 düğümü: h = 1 + max(1, 0) = 2 · BF(10) = 1 − 0 = +1');
        }, 1650);
        addVTimer(() => {
          stage.querySelector('#apR')?.setAttribute('class', 'sv-circle success');
          stage.querySelector('#apRb').textContent = 'h=3 · BF = 2−1 = +1 ✓';
          setCap('3) Kök (20): sol h=2, sağ h=1 → BF = 2 − 1 = +1 (Dengeli!)');
        }, 2650);
        break;
      }

      case 'rb-trie-prereq': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">NIL &amp; Siyah Yükseklik</div>
              <div class="sv-mini-body">• Boş çocuk ucu = <strong>NIL (Siyah)</strong><br>• Kök → NIL yolundaki Siyah düğümler sayılır<br>• Kırmızı düğümler bu sayıma <strong>girmez</strong></div>
              <div class="sv-mini-foot">Red-Black dengesi</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">Önek (Prefix) Nedir?</div>
              <div class="sv-mini-body">• <strong>"al"</strong> → "ali" ve "alt"ın önekidir<br>• Ortak önekler Trie\'de aynı üst dalı paylaşır<br>• <strong>*</strong> = burada bir kelime biter</div>
              <div class="sv-mini-foot">Trie dallanma temeli</div>
            </div>
          </div>
        `;
        setCap('Bu 3 terimi bilince Red-Black kuralları ve Trie çizimi saniyeler sürer.');
        break;
      }

      case 'graph-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 190" role="img">
            <line id="gp1" x1="115" y1="60" x2="235" y2="60" class="sv-edge"/>
            <line id="gp2" x1="115" y1="60" x2="175" y2="150" class="sv-edge"/>
            <line id="gp3" x1="235" y1="60" x2="175" y2="150" class="sv-edge"/>
            <line id="gp4" x1="235" y1="60" x2="335" y2="115" class="sv-edge"/>
            <g transform="translate(115,60)"><circle id="gpnA" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text><text id="gpbA" y="-23" text-anchor="middle" class="sv-badge">deg=?</text></g>
            <g transform="translate(235,60)"><circle id="gpnB" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="gpbB" y="-23" text-anchor="middle" class="sv-badge">deg=?</text></g>
            <g transform="translate(175,150)"><circle id="gpnC" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text><text id="gpbC" y="32" text-anchor="middle" class="sv-badge">deg=2</text></g>
            <g transform="translate(335,115)"><circle id="gpnD" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text><text id="gpbD" y="32" text-anchor="middle" class="sv-badge">deg=1</text></g>
          </svg>
        `;
        setCap('4 düğüm (|V|=4) ve 4 kenar (|E|=4)...');
        addVTimer(() => {
          stage.querySelector('#gpnB')?.setAttribute('class', 'sv-circle primary');
          ['#gp1', '#gp3', '#gp4'].forEach((s) => stage.querySelector(s)?.classList.add('active'));
          stage.querySelector('#gpbB').textContent = 'deg(B) = 3';
          stage.querySelector('#gpbA').textContent = 'deg(A) = 2';
          setCap('Derece: B\'ye 3 kenar dokunuyor → deg(B) = 3. Toplam derece = 2+3+2+1 = 8 = 2|E|!');
        }, 700);
        addVTimer(() => {
          ['#gp1', '#gp3', '#gp4'].forEach((s) => stage.querySelector(s)?.classList.remove('active'));
          ['#gp1', '#gp2', '#gp3'].forEach((s) => stage.querySelector(s)?.classList.add('danger'));
          setCap('A–B–C–A kapalı üçgeni = 3 kenarlı (tek uzunluklu) bir ÇEVRİM (Cycle)!');
        }, 1900);
        break;
      }

      case 'bfs-dfs-prereq': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">Kuyruk (Queue · FIFO)</div>
              <div class="sv-struct-bar" id="pqBox">[ A ]</div>
              <div class="sv-mini-body">Önden çıkar ← [ A, B, C ] ← Arkadan girer</div>
              <div class="sv-mini-foot">BFS bunu kullanır</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">Yığın (Stack · LIFO)</div>
              <div class="sv-struct-bar" id="psBox">[ A ]</div>
              <div class="sv-mini-body">En son giren C en üsttedir → ilk C çıkar!</div>
              <div class="sv-mini-foot">DFS bunu kullanır</div>
            </div>
          </div>
        `;
        setCap('A, B, C sırasıyla ekleniyor...');
        addVTimer(() => {
          stage.querySelector('#pqBox').textContent = '[ A, B, C ] → Çıkan: A';
          stage.querySelector('#psBox').textContent = '[ A, B, C ] → Çıkan: C';
          setCap('Aynı sırayla girdiler: Kuyruktan ilk A çıkar (FIFO), Yığından ilk C çıkar (LIFO)!');
        }, 900);
        break;
      }

      case 'dijkstra-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 175" role="img">
            <line id="dpE" x1="105" y1="90" x2="315" y2="90" class="sv-edge active"/>
            <text x="210" y="76" text-anchor="middle" class="sv-w" style="fill:var(--primary);font-size:13px">w(A, B) = 4</text>
            <g transform="translate(105,90)"><circle r="21" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">A</text><text y="-27" text-anchor="middle" class="sv-badge">d[A] = 0</text></g>
            <g transform="translate(315,90)"><circle id="dpB" r="21" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="dpBl" y="-27" text-anchor="middle" class="sv-badge">d[B] = ∞</text><text id="dpBp" y="37" text-anchor="middle" class="sv-badge">prev[B] = —</text></g>
          </svg>
        `;
        setCap('Başlangıçta B\'ye yol bilinmediği için d[B] = ∞');
        addVTimer(() => {
          stage.querySelector('#dpB')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#dpBl').textContent = 'd[B] = 0 + 4 = 4';
          stage.querySelector('#dpBp').textContent = 'prev[B] = A';
          setCap('0 + 4 < ∞ → d[B] = 4 olarak güncellendi ve prev[B] = A kaydedildi!');
        }, 1050);
        break;
      }

      case 'mst-prereq': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 180" role="img">
            <line x1="90" y1="90" x2="180" y2="45" class="sv-edge success"/>
            <line x1="180" y1="45" x2="290" y2="45" class="sv-edge success"/>
            <line x1="290" y1="45" x2="340" y2="125" class="sv-edge success"/>
            <line id="mpCycle" x1="90" y1="90" x2="290" y2="45" class="sv-edge" style="opacity:0.2"/>
            <g transform="translate(90,90)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">1</text></g>
            <g transform="translate(180,45)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">2</text></g>
            <g transform="translate(290,45)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">3</text></g>
            <g transform="translate(340,125)"><circle r="17" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">4</text></g>
          </svg>
        `;
        setCap('4 düğüm (V=4) → tam V − 1 = 3 yeşil kenarla bağlı, çevrim yok (Kapsayan Ağaç ✓)');
        addVTimer(() => {
          const c = stage.querySelector('#mpCycle');
          if (c) { c.style.opacity = '1'; c.classList.add('danger'); }
          setCap('4. kenarı eklersen (1–3) anında ÇEVRİM oluşur! Union-Find bunu yakalayıp reddeder.');
        }, 1400);
        break;
      }

      case 'hash-heap-prereq': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">Mod (k mod m)</div>
              <div class="sv-struct-bar">15 mod 7 = 1 · 22 mod 7 = 1</div>
              <div class="sv-mini-body">Kalan = dizi indeksi. İkisi de 1 çıktığı için <strong>Çakışma</strong> olur!</div>
              <div class="sv-mini-foot">Hash temeli</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">Tam İkili Ağaç (Dizi)</div>
              <div class="sv-struct-bar">[5, 10, 14, 20]</div>
              <div class="sv-mini-body">İndeks <code>i</code>\'nin sol çocuğu <strong>2i+1</strong>, sağ çocuğu <strong>2i+2</strong> (boşluksuz dolum).</div>
              <div class="sv-mini-foot">Heap temeli</div>
            </div>
          </div>
        `;
        setCap('Bu iki kural Hash tablolarının ve Heap dizisinin tüm mekanizmasını açıklar.');
        break;
      }

      case 'avl-bf': {
        const tree = renderMovingTree(
          [
            { id: '10', label: '10', x: 110, y: 42, cls: 'danger', bf: 'BF = -2' },
            { id: '20', label: '20', x: 185, y: 98, cls: 'warn', bf: 'BF = -1' },
            { id: '30', label: '30', x: 260, y: 154, cls: '', bf: 'BF = 0' }
          ],
          [['10', '20'], ['20', '30']],
          'Sıralı BST → tek yöne uzar (dengesiz: BF = −2)'
        );
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '20', x: 210, y: 55, cls: 'success', bf: 'BF = 0' },
              { id: '10', x: 130, y: 145, cls: 'success', bf: 'BF = 0' },
              { id: '30', x: 290, y: 145, cls: 'success', bf: 'BF = 0' }
            ],
            [['20', '10', 'active'], ['20', '30', 'active']],
            'AVL dengesi kuruldu → tüm BF = 0, yükseklik O(log n)!'
          );
        }, 1250);
        break;
      }

      case 'avl-ll': {
        const tree = renderMovingTree(
          [
            { id: '30', label: '30', x: 255, y: 42, cls: 'danger', bf: 'BF = +2' },
            { id: '20', label: '20', x: 185, y: 102, cls: 'primary', bf: 'BF = +1' },
            { id: '10', label: '10', x: 115, y: 162, cls: '', bf: 'BF = 0' }
          ],
          [['30', '20'], ['20', '10']],
          'LL dengesizliği: 30 düğümünde BF = +2 → Sağa Rotasyon başlıyor...'
        );
        addVTimer(() => {
          tree.setOverlay('<path class="sv-rot-arc" d="M 195 52 Q 245 20 288 76" fill="none"/><polygon points="292,82 281,76 290,69" fill="var(--primary)"/>');
        }, 700);
        addVTimer(() => {
          tree.setOverlay('');
          tree.moveTo(
            [
              { id: '20', x: 210, y: 54, cls: 'success', bf: 'Yeni Kök · 0' },
              { id: '10', x: 130, y: 148, cls: '', bf: '0' },
              { id: '30', x: 290, y: 148, cls: '', bf: '0' }
            ],
            [['20', '10', 'active'], ['20', '30', 'active']],
            'RightRotate(30) tamamlandı → 20 köke oturdu, ağaç dengeli!'
          );
        }, 1450);
        break;
      }

      case 'avl-rr': {
        const tree = renderMovingTree(
          [
            { id: '10', label: '10', x: 155, y: 42, cls: 'danger', bf: 'BF = -2' },
            { id: '20', label: '20', x: 225, y: 102, cls: 'primary', bf: 'BF = -1' },
            { id: '30', label: '30', x: 295, y: 162, cls: '', bf: 'BF = 0' }
          ],
          [['10', '20'], ['20', '30']],
          'RR dengesizliği: 10 düğümünde BF = −2 → Sola Rotasyon başlıyor...'
        );
        addVTimer(() => {
          tree.setOverlay('<path class="sv-rot-arc" d="M 225 52 Q 175 20 132 76" fill="none"/><polygon points="128,82 139,76 130,69" fill="var(--primary)"/>');
        }, 700);
        addVTimer(() => {
          tree.setOverlay('');
          tree.moveTo(
            [
              { id: '20', x: 210, y: 54, cls: 'success', bf: 'Yeni Kök · 0' },
              { id: '10', x: 130, y: 148, cls: '', bf: '0' },
              { id: '30', x: 290, y: 148, cls: '', bf: '0' }
            ],
            [['20', '10', 'active'], ['20', '30', 'active']],
            'LeftRotate(10) tamamlandı → 20 köke oturdu, ağaç dengeli!'
          );
        }, 1450);
        break;
      }

      case 'avl-lr': {
        const tree = renderMovingTree(
          [
            { id: '30', label: '30', x: 245, y: 42, cls: 'danger', bf: 'BF = +2' },
            { id: '10', label: '10', x: 155, y: 104, cls: 'warn', bf: 'BF = -1' },
            { id: '20', label: '20', x: 220, y: 164, cls: 'primary', bf: '0' }
          ],
          [['30', '10'], ['10', '20']],
          'LR Zikzak (30 → 10 → 20): 1. Hamle sol çocuk 10\'a SOLA rotasyon...'
        );
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '30', x: 255, y: 42, cls: 'danger', bf: 'BF = +2' },
              { id: '20', x: 185, y: 104, cls: 'primary', bf: 'Düzleşti (LL)' },
              { id: '10', x: 115, y: 164, cls: '', bf: '0' }
            ],
            [['30', '20'], ['20', '10']],
            '1. Hamle bitti → artık düz LL oldu! 2. Hamle köke SAĞA rotasyon...'
          );
        }, 1250);
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '20', x: 210, y: 54, cls: 'success', bf: 'Yeni Kök · 0' },
              { id: '10', x: 130, y: 148, cls: '', bf: '0' },
              { id: '30', x: 290, y: 148, cls: '', bf: '0' }
            ],
            [['20', '10', 'active'], ['20', '30', 'active']],
            '2. Hamle bitti → ortanca değer 20 köke oturdu, tam dengeli!'
          );
        }, 2550);
        break;
      }

      case 'avl-inorder': {
        const tree = renderMovingTree(
          [
            { id: '20', label: '20', x: 210, y: 54, cls: '', bf: 'Kök (2.)' },
            { id: '10', label: '10', x: 130, y: 148, cls: '', bf: 'Sol (1.)' },
            { id: '30', label: '30', x: 290, y: 148, cls: '', bf: 'Sağ (3.)' }
          ],
          [['20', '10'], ['20', '30']],
          'Inorder (Sol → Kök → Sağ) kontrolü başlıyor...'
        );
        addVTimer(() => {
          tree.moveTo([{ id: '10', x: 130, y: 148, cls: 'primary' }], null, 'Inorder: 10');
        }, 550);
        addVTimer(() => {
          tree.moveTo(
            [{ id: '10', x: 130, y: 148, cls: 'success' }, { id: '20', x: 210, y: 54, cls: 'primary' }],
            null,
            'Inorder: 10 → 20'
          );
        }, 1250);
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '10', x: 130, y: 148, cls: 'success' },
              { id: '20', x: 210, y: 54, cls: 'success' },
              { id: '30', x: 290, y: 148, cls: 'success' }
            ],
            [['20', '10', 'active'], ['20', '30', 'active']],
            'Inorder: 10 → 20 → 30 (Sıralı!) ✓ Rotasyon kesinlikle doğru!'
          );
        }, 1950);
        break;
      }

      case 'rb-rules': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 205" role="img">
            <line x1="210" y1="42" x2="130" y2="105" class="sv-edge" id="rbe1"/>
            <line x1="210" y1="42" x2="290" y2="105" class="sv-edge" id="rbe2"/>
            <line x1="130" y1="105" x2="88" y2="165" class="sv-edge" id="rbe3"/>
            <line x1="130" y1="105" x2="172" y2="165" class="sv-edge" id="rbe4"/>
            <line x1="290" y1="105" x2="250" y2="165" class="sv-edge" id="rbe5"/>
            <line x1="290" y1="105" x2="332" y2="165" class="sv-edge" id="rbe6"/>
            <g class="sv-rb-node" id="rbRoot" transform="translate(210,42)"><circle r="19" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">20</text></g>
            <g class="sv-rb-node" id="rbL" transform="translate(130,105)"><circle r="19" fill="#dc2626" stroke="#fca5a5" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">10</text></g>
            <g class="sv-rb-node" id="rbR" transform="translate(290,105)"><circle r="19" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">30</text></g>
            <g transform="translate(88,165)"><circle r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">5</text></g>
            <g transform="translate(172,165)"><circle r="17" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><text y="5" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">15</text></g>
            <g transform="translate(250,165)"><rect x="-15" y="-11" width="30" height="22" rx="4" fill="#1e293b"/><text y="4" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="700">NIL</text></g>
            <g transform="translate(332,165)"><rect x="-15" y="-11" width="30" height="22" rx="4" fill="#1e293b"/><text y="4" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="700">NIL</text></g>
          </svg>
        `;
        setCap('Kural 2: Kök (20) her zaman SİYAHTIR.');
        addVTimer(() => {
          stage.querySelector('#rbL circle')?.setAttribute('stroke-width', '4');
          setCap('Kural 4: Kırmızı (10)\'un çocukları (5 ve 15) SİYAHTIR — art arda iki Kırmızı yok!');
        }, 1200);
        addVTimer(() => {
          ['#rbe1', '#rbe3', '#rbe2', '#rbe5'].forEach((s) => stage.querySelector(s)?.classList.add('active'));
          setCap('Kural 5: Sol yol (20→5 = 2 Siyah) = Sağ yol (20→30 = 2 Siyah) ✓');
        }, 2500);
        break;
      }

      case 'rb-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card" id="cmpAvl">
              <div class="sv-mini-title">AVL Ağacı</div>
              <div class="sv-bar-row"><span>Arama Hızı</span><div class="sv-bar"><div class="sv-bar-fill primary" style="width:0%" data-w="95%"></div></div></div>
              <div class="sv-bar-row"><span>Ekle/Sil Rotasyon Azlığı</span><div class="sv-bar"><div class="sv-bar-fill warn" style="width:0%" data-w="55%"></div></div></div>
              <div class="sv-mini-foot">Arama yoğun sistemler</div>
            </div>
            <div class="sv-mini-card" id="cmpRb">
              <div class="sv-mini-title">Red-Black Ağacı</div>
              <div class="sv-bar-row"><span>Arama Hızı</span><div class="sv-bar"><div class="sv-bar-fill primary" style="width:0%" data-w="82%"></div></div></div>
              <div class="sv-bar-row"><span>Ekle/Sil Rotasyon Azlığı</span><div class="sv-bar"><div class="sv-bar-fill success" style="width:0%" data-w="94%"></div></div></div>
              <div class="sv-mini-foot">Sık ekleme / silme</div>
            </div>
          </div>
        `;
        setCap('Aynı O(log n) sınıfında: Okuma ağırlıklı → AVL, Yazma ağırlıklı → Red-Black.');
        addVTimer(() => {
          stage.querySelectorAll('.sv-bar-fill').forEach((el) => {
            el.style.width = el.dataset.w;
          });
        }, 200);
        break;
      }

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
        `;
        const show = (id) => stage.querySelector('#' + id)?.classList.add('shown');
        setCap('Trie oluşturuluyor...');
        addVTimer(() => { show('te-a'); show('tn-a'); show('te-l'); show('tn-l'); setCap('1) "al" eklendi → a → l*'); }, 350);
        addVTimer(() => { show('te-i'); show('tn-i'); setCap('2) "ali" eklendi → ortak "al" dalı paylaşıldı → i*'); }, 1050);
        addVTimer(() => { show('te-t'); show('tn-t'); setCap('3) "at" eklendi → a\'dan yeni dal → t*'); }, 1750);
        addVTimer(() => { show('te-e'); show('tn-e'); show('te-v'); show('tn-v'); setCap('4) "ev" eklendi → arama süresi daima O(L)!'); }, 2450);
        break;
      }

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
        setCap('Kenar sorgusu (A–B) Matriste O(1) doğrudan hücreye gider; Listede komşu zinciri taranır.');
        addVTimer(() => {
          ['#mc-ab', '#mc-ba', '#al-a'].forEach((s) => stage.querySelector(s)?.classList.add('hi'));
        }, 500);
        addVTimer(() => {
          ['#mc-ab', '#mc-ba', '#al-a'].forEach((s) => stage.querySelector(s)?.classList.remove('hi'));
          ['#mc-bc', '#mc-cb', '#al-b'].forEach((s) => stage.querySelector(s)?.classList.add('hi'));
          setCap('Yönsüz grafta Matris simetriktir (M[B][C] = M[C][B] = 1).');
        }, 1700);
        break;
      }

      case 'bipartite': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 190" role="img">
            <text x="105" y="22" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">✓ Bipartite (4-Çevrim)</text>
            <line x1="60" y1="60" x2="150" y2="60" class="sv-edge"/>
            <line x1="150" y1="60" x2="150" y2="145" class="sv-edge"/>
            <line x1="150" y1="145" x2="60" y2="145" class="sv-edge"/>
            <line x1="60" y1="145" x2="60" y2="60" class="sv-edge"/>
            <circle id="bp1" cx="60" cy="60" r="16" class="sv-circle"/>
            <circle id="bp2" cx="150" cy="60" r="16" class="sv-circle"/>
            <circle id="bp3" cx="150" cy="145" r="16" class="sv-circle"/>
            <circle id="bp4" cx="60" cy="145" r="16" class="sv-circle"/>

            <line x1="210" y1="20" x2="210" y2="175" stroke="var(--border)" stroke-dasharray="4 4"/>

            <text x="315" y="22" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">✕ Değil (3-Çevrim)</text>
            <line x1="315" y1="55" x2="265" y2="145" class="sv-edge"/>
            <line x1="315" y1="55" x2="365" y2="145" class="sv-edge"/>
            <line id="bpConflict" x1="265" y1="145" x2="365" y2="145" class="sv-edge"/>
            <circle id="bp5" cx="315" cy="55" r="16" class="sv-circle"/>
            <circle id="bp6" cx="265" cy="145" r="16" class="sv-circle"/>
            <circle id="bp7" cx="365" cy="145" r="16" class="sv-circle"/>
          </svg>
        `;
        setCap('2 renge boyama testi yapılıyor...');
        addVTimer(() => {
          stage.querySelector('#bp1')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#bp3')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#bp5')?.setAttribute('class', 'sv-circle primary');
        }, 450);
        addVTimer(() => {
          stage.querySelector('#bp2')?.setAttribute('class', 'sv-circle warn');
          stage.querySelector('#bp4')?.setAttribute('class', 'sv-circle warn');
          stage.querySelector('#bp6')?.setAttribute('class', 'sv-circle warn');
          stage.querySelector('#bp7')?.setAttribute('class', 'sv-circle warn');
        }, 1150);
        addVTimer(() => {
          stage.querySelector('#bpConflict')?.setAttribute('class', 'sv-edge danger');
          stage.querySelector('#bp6')?.setAttribute('class', 'sv-circle danger');
          stage.querySelector('#bp7')?.setAttribute('class', 'sv-circle danger');
          setCap('Sol: Hiç çakışma yok ✓ | Sağ: Tek çevrimde iki komşu aynı renge düştü ✕');
        }, 1850);
        break;
      }

      case 'welch-powell': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 190" role="img">
            <line x1="120" y1="55" x2="230" y2="55" class="sv-edge"/>
            <line x1="120" y1="55" x2="120" y2="145" class="sv-edge"/>
            <line x1="120" y1="55" x2="230" y2="145" class="sv-edge"/>
            <line x1="230" y1="55" x2="330" y2="100" class="sv-edge"/>
            <line x1="230" y1="145" x2="330" y2="100" class="sv-edge"/>
            <g transform="translate(120,55)"><circle id="wpA" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A(3)</text></g>
            <g transform="translate(230,55)"><circle id="wpB" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B(2)</text></g>
            <g transform="translate(230,145)"><circle id="wpC" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C(2)</text></g>
            <g transform="translate(330,100)"><circle id="wpD" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D(2)</text></g>
            <g transform="translate(120,145)"><circle id="wpE" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">E(1)</text></g>
          </svg>
        `;
        setCap('Derece sırası: A(3), B(2), C(2), D(2), E(1)');
        addVTimer(() => {
          stage.querySelector('#wpA')?.setAttribute('class', 'sv-circle primary');
          stage.querySelector('#wpD')?.setAttribute('class', 'sv-circle primary');
          setCap('Renk 1 (Mavi): A ve ona komşu olmayan D boyandı.');
        }, 800);
        addVTimer(() => {
          stage.querySelector('#wpB')?.setAttribute('class', 'sv-circle success');
          stage.querySelector('#wpC')?.setAttribute('class', 'sv-circle success');
          stage.querySelector('#wpE')?.setAttribute('class', 'sv-circle success');
          setCap('Renk 2 (Yeşil): B, C ve E birbirine komşu değil → Toplam 2 renk yeterli!');
        }, 1900);
        break;
      }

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
        const seq = isBfs
          ? [
              { n: 'A', e: null, struct: 'Kuyruk: [B, C] · Çıktı: A' },
              { n: 'B', e: 'ge-ab', struct: 'Kuyruk: [C, D, E] · Çıktı: A → B' },
              { n: 'C', e: 'ge-ac', struct: 'Kuyruk: [D, E, F] · Çıktı: A → B → C' },
              { n: 'D', e: 'ge-bd', struct: 'Kuyruk: [E, F] · Çıktı: A → B → C → D' },
              { n: 'E', e: 'ge-be', struct: 'Kuyruk: [F] · Çıktı: A → B → C → D → E' },
              { n: 'F', e: 'ge-cf', struct: 'Kuyruk: [] · Tamam: A → B → C → D → E → F' }
            ]
          : [
              { n: 'A', e: null, struct: 'Yığın: [A] · Çıktı: A' },
              { n: 'B', e: 'ge-ab', struct: 'Yığın: [A, B] · Çıktı: A → B' },
              { n: 'D', e: 'ge-bd', struct: 'Yığın: [A, B, D] · Dal sonu → geri dön!' },
              { n: 'E', e: 'ge-be', struct: 'Yığın: [A, B, E] · Dal sonu → A\'ya dön!' },
              { n: 'C', e: 'ge-ac', struct: 'Yığın: [A, C] · Çıktı: A → B → D → E → C' },
              { n: 'F', e: 'ge-cf', struct: 'Yığın: [] · Tamam: A → B → D → E → C → F' }
            ];
        const bar = stage.querySelector('#svStructBar');
        setCap(isBfs ? 'BFS seviye seviye yayılıyor...' : 'DFS dal sonuna inip geri dönüyor...');
        seq.forEach((step, i) => {
          addVTimer(() => {
            if (step.e) stage.querySelector('#' + step.e)?.classList.add('active');
            stage.querySelector('#gn-' + step.n)?.setAttribute('class', `sv-circle ${isBfs ? 'primary' : 'success'}`);
            if (bar) bar.textContent = step.struct;
          }, 400 + i * 520);
        });
        break;
      }

      case 'bfs-dfs-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">BFS (Kuyruk)</div>
              <div class="sv-mini-body">• Katman katman yayılır<br>• Ağırlıksız en kısa yol<br>• Bipartite 2-renk testi</div>
              <div class="sv-mini-foot">Liste: O(V+E) · Matris: O(V²)</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">DFS (Yığın / Özyineleme)</div>
              <div class="sv-mini-body">• Dal sonuna kadar iner<br>• Çevrim (cycle) tespiti<br>• Topolojik sıralama</div>
              <div class="sv-mini-foot">Liste: O(V+E) · Matris: O(V²)</div>
            </div>
          </div>
        `;
        setCap('İkisi de her düğümü ve kenarı 1 kez gezer: O(V + E).');
        break;
      }

      case 'dijkstra-anim': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 195" role="img">
            <line id="de-ab" x1="70" y1="100" x2="180" y2="42" class="sv-edge"/>
            <text x="115" y="60" class="sv-w">2</text>
            <line id="de-ac" x1="70" y1="100" x2="180" y2="158" class="sv-edge"/>
            <text x="115" y="146" class="sv-w">5</text>
            <line id="de-bc" x1="180" y1="42" x2="180" y2="158" class="sv-edge"/>
            <text x="192" y="104" class="sv-w">1</text>
            <line id="de-bd" x1="180" y1="42" x2="340" y2="100" class="sv-edge"/>
            <text x="268" y="58" class="sv-w">6</text>
            <line id="de-cd" x1="180" y1="158" x2="340" y2="100" class="sv-edge"/>
            <text x="268" y="146" class="sv-w">2</text>

            <g transform="translate(70,100)"><circle id="dn-A" r="19" class="sv-circle primary"/><text y="5" text-anchor="middle" class="sv-label">A</text><text id="dl-A" y="-24" text-anchor="middle" class="sv-badge">d=0</text></g>
            <g transform="translate(180,42)"><circle id="dn-B" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="dl-B" y="-24" text-anchor="middle" class="sv-badge">d=∞</text></g>
            <g transform="translate(180,158)"><circle id="dn-C" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text><text id="dl-C" y="34" text-anchor="middle" class="sv-badge">d=∞</text></g>
            <g transform="translate(340,100)"><circle id="dn-D" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text><text id="dl-D" y="-24" text-anchor="middle" class="sv-badge">d=∞</text></g>
          </svg>
        `;
        const setD = (id, txt, cls) => {
          const l = stage.querySelector('#dl-' + id);
          if (l) l.textContent = txt;
          if (cls) stage.querySelector('#dn-' + id)?.setAttribute('class', 'sv-circle ' + cls);
        };
        setCap('Başlangıç: d[A] = 0, diğerleri ∞');
        addVTimer(() => {
          stage.querySelector('#de-ab')?.classList.add('active');
          stage.querySelector('#de-ac')?.classList.add('active');
          setD('A', 'd=0 ✓', 'success');
          setD('B', 'd=2', 'warn');
          setD('C', 'd=5', 'warn');
          setCap('1) A seçildi → B: 2, C: 5 olarak güncellendi.');
        }, 700);
        addVTimer(() => {
          stage.querySelector('#de-bc')?.classList.add('active');
          stage.querySelector('#de-bd')?.classList.add('active');
          setD('B', 'd=2 ✓', 'success');
          setD('C', '5 → 3!', 'primary');
          setD('D', 'd=8', 'warn');
          setCap('2) En küçük B(2) seçildi → B→C (2+1=3 < 5) gevşetildi! D: 8');
        }, 1750);
        addVTimer(() => {
          stage.querySelector('#de-cd')?.classList.add('active');
          setD('C', 'd=3 ✓', 'success');
          setD('D', '8 → 5 ✓', 'success');
          setCap('3) C(3) seçildi → C→D (3+2=5 < 8) → En kısa rota: A → B → C → D (5)');
        }, 2850);
        break;
      }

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
        ['#dt1', '#dt2', '#dt3', '#dt4'].forEach((id, i) => {
          const r = stage.querySelector(id);
          if (r) r.style.opacity = '0.18';
          addVTimer(() => {
            if (r) r.style.opacity = '1';
            if (i === 3) setCap('prev[] geri izleme: D ← C ← B ← A ⇒ Yol: A → B → C → D (Maliyet = 5)');
          }, 300 + i * 650);
        });
        setCap('Dijkstra tablosu adım adım doluyor...');
        break;
      }

      case 'dijkstra-neg': {
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 175" role="img">
            <line id="ne-ab" x1="85" y1="90" x2="320" y2="50" class="sv-edge"/>
            <text x="200" y="55" class="sv-w">2</text>
            <line id="ne-ac" x1="85" y1="90" x2="210" y2="145" class="sv-edge"/>
            <text x="135" y="136" class="sv-w">5</text>
            <line id="ne-cb" x1="210" y1="145" x2="320" y2="50" class="sv-edge"/>
            <text x="284" y="114" class="sv-w" style="fill:var(--danger)">−10</text>
            <g transform="translate(85,90)"><circle r="19" class="sv-circle success"/><text y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(320,50)"><circle id="nn-B" r="19" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text><text id="nl-B" y="-24" text-anchor="middle" class="sv-badge">d=2</text></g>
            <g transform="translate(210,145)"><circle r="19" class="sv-circle warn"/><text y="5" text-anchor="middle" class="sv-label">C</text><text y="34" text-anchor="middle" class="sv-badge">d=5</text></g>
          </svg>
        `;
        setCap('Dijkstra önce küçük olan B(2)\'yi kesinleştirip kilitler...');
        addVTimer(() => {
          stage.querySelector('#ne-ab')?.classList.add('active');
          stage.querySelector('#nn-B')?.setAttribute('class', 'sv-circle primary');
        }, 500);
        addVTimer(() => {
          stage.querySelector('#ne-ac')?.classList.add('danger');
          stage.querySelector('#ne-cb')?.classList.add('danger');
          stage.querySelector('#nn-B')?.setAttribute('class', 'sv-circle danger');
          const lb = stage.querySelector('#nl-B');
          if (lb) lb.textContent = 'Gerçek: 5−10 = −5!';
          setCap('A → C → B yolu −5 olmasına rağmen B kilitlendiği için Dijkstra YANLIŞ bulur! (Çözüm: Bellman-Ford)');
        }, 1500);
        break;
      }

      case 'mst-prim':
      case 'mst-kruskal': {
        const isPrim = key === 'mst-prim';
        stage.innerHTML = `
          <svg class="sv-svg" viewBox="0 0 420 190" role="img">
            <line id="me-ab" x1="80" y1="55" x2="210" y2="40" class="sv-edge"/><text x="145" y="36" class="sv-w">1</text>
            <line id="me-ac" x1="80" y1="55" x2="100" y2="150" class="sv-edge"/><text x="72" y="108" class="sv-w">4</text>
            <line id="me-bc" x1="210" y1="40" x2="100" y2="150" class="sv-edge"/><text x="144" y="104" class="sv-w">3</text>
            <line id="me-bd" x1="210" y1="40" x2="335" y2="85" class="sv-edge"/><text x="278" y="52" class="sv-w">2</text>
            <line id="me-cd" x1="100" y1="150" x2="335" y2="85" class="sv-edge"/><text x="230" y="138" class="sv-w">5</text>
            <g transform="translate(80,55)"><circle id="mn-A" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">A</text></g>
            <g transform="translate(210,40)"><circle id="mn-B" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">B</text></g>
            <g transform="translate(100,150)"><circle id="mn-C" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">C</text></g>
            <g transform="translate(335,85)"><circle id="mn-D" r="18" class="sv-circle"/><text y="5" text-anchor="middle" class="sv-label">D</text></g>
          </svg>
        `;
        if (isPrim) {
          setCap('Prim: A düğümünden başlayarak en ucuz dış kenarı seçer...');
          addVTimer(() => { stage.querySelector('#mn-A')?.setAttribute('class', 'sv-circle success'); }, 300);
          addVTimer(() => {
            stage.querySelector('#me-ab')?.classList.add('success');
            stage.querySelector('#mn-B')?.setAttribute('class', 'sv-circle success');
            setCap('1) En ucuz dış kenar A–B (1) eklendi.');
          }, 950);
          addVTimer(() => {
            stage.querySelector('#me-bd')?.classList.add('success');
            stage.querySelector('#mn-D')?.setAttribute('class', 'sv-circle success');
            setCap('2) En ucuz dış kenar B–D (2) eklendi.');
          }, 1750);
          addVTimer(() => {
            stage.querySelector('#me-bc')?.classList.add('success');
            stage.querySelector('#mn-C')?.setAttribute('class', 'sv-circle success');
            setCap('3) B–C (3) eklendi → V − 1 = 3 kenar, Toplam Maliyet = 6 ✓');
          }, 2550);
        } else {
          setCap('Kruskal: Kenarlar sıralandı → [1, 2, 3, 4, 5]');
          addVTimer(() => {
            stage.querySelector('#me-ab')?.classList.add('success');
            stage.querySelector('#mn-A')?.setAttribute('class', 'sv-circle success');
            stage.querySelector('#mn-B')?.setAttribute('class', 'sv-circle success');
            setCap('1) w=1 (A–B) → çevrim yok, AL ✓');
          }, 550);
          addVTimer(() => {
            stage.querySelector('#me-bd')?.classList.add('success');
            stage.querySelector('#mn-D')?.setAttribute('class', 'sv-circle success');
            setCap('2) w=2 (B–D) → çevrim yok, AL ✓');
          }, 1350);
          addVTimer(() => {
            stage.querySelector('#me-bc')?.classList.add('success');
            stage.querySelector('#mn-C')?.setAttribute('class', 'sv-circle success');
            setCap('3) w=3 (B–C) → çevrim yok, AL ✓ (V − 1 = 3 kenar tamam!)');
          }, 2150);
          addVTimer(() => {
            stage.querySelector('#me-ac')?.classList.add('danger');
            setCap('w=4 (A–C) çevrim (A–B–C–A) oluşturur → ATLA! Toplam MST = 6 ✓');
          }, 2950);
        }
        break;
      }

      case 'mst-compare': {
        stage.innerHTML = `
          <div class="sv-cards-row">
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--primary)">Prim</div>
              <div class="sv-mini-body">• Tek düğümden büyür<br>• Bağlı ağaç olarak genişler<br>• Yoğun graflarda ideal</div>
              <div class="sv-mini-foot">O(V²) / O(E log V)</div>
            </div>
            <div class="sv-mini-card">
              <div class="sv-mini-title" style="color:var(--success)">Kruskal</div>
              <div class="sv-mini-body">• Kenarları küçükten sıralar<br>• Union-Find ile çevrim eler<br>• Seyrek graflarda ideal</div>
              <div class="sv-mini-foot">O(E log E)</div>
            </div>
          </div>
        `;
        setCap('İkisi de V − 1 kenarla aynı minimum toplam ağırlığa ulaşır.');
        break;
      }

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
        setCap('Anahtarlar ekleniyor: 15 (15 mod 7 = 1), sonra 22 (22 mod 7 = 1)...');
        addVTimer(() => {
          stage.querySelector('#hs1').textContent = '15';
          stage.querySelector('#hsWrap1')?.classList.add('hi');
          setCap('1) 15 → indeks 1\'e yerleşti (O(1)).');
        }, 600);
        addVTimer(() => {
          stage.querySelector('#hsWrap1')?.classList.add('collision');
          stage.querySelector('#hs1').textContent = '15 ⚡ 22';
          setCap('2) 22 de indeks 1\'e düştü → ÇAKIŞMA (Collision)!');
        }, 1500);
        addVTimer(() => {
          stage.querySelector('#hsWrap1')?.classList.remove('collision');
          stage.querySelector('#hs1').textContent = '15 → 22 (Chain)';
          stage.querySelector('#hs2').textContent = 'veya 22 (Probe)';
          stage.querySelector('#hsWrap2')?.classList.add('hi');
          setCap('Çözüm: Chaining aynı hücrede bağlar · Linear Probing sonraki boş hücreye (2) koyar!');
        }, 2550);
        break;
      }

      case 'heap-anim': {
        const tree = renderMovingTree(
          [
            { id: '5', label: '5', x: 210, y: 42, cls: 'primary', bf: 'Min (Kök)' },
            { id: '10', label: '10', x: 130, y: 112, cls: '', bf: '' },
            { id: '14', label: '14', x: 290, y: 112, cls: '', bf: '' },
            { id: '3', label: '3', x: 85, y: 175, cls: 'warn', bf: 'Yeni!' }
          ],
          [['5', '10'], ['5', '14'], ['10', '3']],
          'Min-Heap\'e 3 eklendi → 3 < 10 olduğu için yukarı süzülür (bubble-up)...'
        );
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '3', x: 130, y: 112, cls: 'warn', bf: '3 < 5!' },
              { id: '10', x: 85, y: 175, cls: '', bf: '' }
            ],
            [['5', '3', 'active'], ['5', '14'], ['3', '10']],
            '1. Takas: 3 ile 10 yer değiştirdi → hâlâ 3 < 5!'
          );
        }, 1150);
        addVTimer(() => {
          tree.moveTo(
            [
              { id: '3', x: 210, y: 42, cls: 'success', bf: 'Yeni Min!' },
              { id: '5', x: 130, y: 112, cls: '', bf: '' }
            ],
            [['3', '5', 'active'], ['3', '14'], ['5', '10']],
            '2. Takas: 3 köke oturdu! Ekleme süresi O(log n), en küçüğü okuma O(1).'
          );
        }, 2350);
        break;
      }

      case 'ds-select': {
        stage.innerHTML = `
          <div class="sv-select-list">
            <div class="sv-sel-row"><span>Anlık ID / Anahtar Arama</span><strong>Hash Table · O(1)</strong></div>
            <div class="sv-sel-row"><span>Sıralı + Dengeli Arama / Güncelleme</span><strong>AVL / Red-Black · O(log n)</strong></div>
            <div class="sv-sel-row"><span>Sözlük / Autocomplete / Önek</span><strong>Trie · O(L)</strong></div>
            <div class="sv-sel-row"><span>Acil Servis / Öncelik Kuyruğu</span><strong>Min / Max Heap · O(log n)</strong></div>
            <div class="sv-sel-row"><span>Harita / En Kısa Yol / Ağ Maliyeti</span><strong>BFS / Dijkstra / Prim–Kruskal</strong></div>
          </div>
        `;
        stage.querySelectorAll('.sv-sel-row').forEach((row, i) => {
          addVTimer(() => row.classList.add('shown'), 150 + i * 220);
        });
        setCap('Senaryo sorusunda hem veri yapısını hem Big-O gerekçesini yaz!');
        break;
      }

      default:
        setCap('');
    }
  }

  return {
    init,
    hasStory,
    open,
    close,
    isOpen: () => isOpen
  };
})();
