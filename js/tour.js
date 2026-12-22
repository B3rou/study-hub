/**
 * StudyHub Interactive Spotlight Onboarding Tour
 * Runs automatically once for first-time visitors until completed or skipped.
 * Can be replayed anytime via the discreet "?" button in the bottom-right corner.
 */
window.StudyTour = (() => {
  const TOUR_KEY = 'studyhub_tour_done_v1';
  const COOKIE_NAME = 'studyhub_tour_done';

  const STEPS = [
    {
      selector: '#courseSwitcherBtn',
      title: 'Dersini Seç veya Yeni Ders Ekle',
      text: 'Çalışmak istediğin dersi buradan seçebilir, kendi ders rotanı JSON olarak içe veya dışa aktarabilirsin.'
    },
    {
      selector: '#sidebar',
      title: 'Müfredatı Sırayla Takip Et',
      text: 'Dersleri adım adım buradan takip et, bitirdiklerini işaretle ve kalan derslerini filtrele.'
    },
    {
      selector: '.content-tabs',
      title: 'Videolar, Sorular ve Özet',
      text: 'Buradan soru çözüm videolarına, alıştırma sorularına, konu özetine ve takıldığın yerler için yardım sihirbazına geçebilirsin.'
    },
    {
      selector: '#whiteboardToggleBtn',
      title: 'Temiz Tahta (W)',
      text: 'Özellikle ekran kalemin varsa buradan veya W tuşuyla tahtayı açıp her soruyu kendi sayfasında çözebilirsin.'
    },
    {
      selector: '#focusToggleBtn',
      title: 'Odak Modu (F) ve Tema',
      text: 'Tüm menüleri gizleyip tam odaklanmak için F tuşunu kullanabilir, sağ üstten açık veya koyu temaya geçebilirsin.'
    }
  ];

  let active = false;
  let stepIdx = 0;
  let rootEl, spotlightEl, cardEl, titleEl, textEl, counterEl, prevBtn, nextBtn, skipBtn;

  function isDone() {
    try {
      if (localStorage.getItem(TOUR_KEY) === '1') return true;
    } catch (_) {}
    return document.cookie.includes(`${COOKIE_NAME}=1`);
  }

  function markDone() {
    try {
      localStorage.setItem(TOUR_KEY, '1');
    } catch (_) {}
    try {
      const d = new Date();
      d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000);
      document.cookie = `${COOKIE_NAME}=1;expires=${d.toUTCString()};path=/;SameSite=Lax`;
    } catch (_) {}
  }

  function getVisibleSteps() {
    return STEPS.filter((s) => {
      const el = document.querySelector(s.selector);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  function positionStep() {
    if (!active) return;
    const list = getVisibleSteps();
    if (!list.length) {
      finish();
      return;
    }
    if (stepIdx >= list.length) stepIdx = list.length - 1;
    const step = list[stepIdx];
    const target = document.querySelector(step.selector);
    if (!target) return;

    const pad = 6;
    const r = target.getBoundingClientRect();

    // Clamp spotlight neatly inside viewport (especially for tall sidebar)
    const sTop = Math.max(4, r.top - pad);
    const sLeft = Math.max(4, r.left - pad);
    const sWidth = Math.min(window.innerWidth - sLeft - 4, r.width + pad * 2);
    const sHeight = Math.min(window.innerHeight - sTop - 4, r.height + pad * 2);

    spotlightEl.style.top = `${sTop}px`;
    spotlightEl.style.left = `${sLeft}px`;
    spotlightEl.style.width = `${sWidth}px`;
    spotlightEl.style.height = `${sHeight}px`;

    // Update tooltip text
    counterEl.textContent = `${stepIdx + 1} / ${list.length}`;
    titleEl.textContent = step.title;
    textEl.textContent = step.text;
    prevBtn.classList.toggle('hidden', stepIdx === 0);
    nextBtn.textContent = stepIdx === list.length - 1 ? 'Başla ✓' : 'İleri →';

    // Smart tooltip placement (below, above, or to the right for sidebar)
    const cardW = Math.min(340, window.innerWidth - 24);
    cardEl.style.width = `${cardW}px`;
    const cardH = cardEl.offsetHeight || 190;

    let cTop, cLeft;
    if (step.selector === '#sidebar' && window.innerWidth > 960) {
      cLeft = sLeft + sWidth + 16;
      cTop = Math.min(window.innerHeight - cardH - 16, Math.max(76, sTop + 40));
    } else if (sTop + sHeight + cardH + 20 < window.innerHeight) {
      cTop = sTop + sHeight + 14;
      cLeft = Math.min(window.innerWidth - cardW - 14, Math.max(14, sLeft));
    } else {
      cTop = Math.max(14, sTop - cardH - 14);
      cLeft = Math.min(window.innerWidth - cardW - 14, Math.max(14, sLeft));
    }

    cardEl.style.top = `${cTop}px`;
    cardEl.style.left = `${cLeft}px`;
  }

  function start(force = false) {
    if (!force && isDone()) return;
    const list = getVisibleSteps();
    if (!list.length) return;
    active = true;
    stepIdx = 0;
    rootEl.classList.remove('hidden');
    requestAnimationFrame(positionStep);
  }

  function finish() {
    active = false;
    markDone();
    rootEl.classList.add('hidden');
  }

  function init() {
    rootEl = document.getElementById('tourOverlay');
    spotlightEl = document.getElementById('tourSpotlight');
    cardEl = document.getElementById('tourCard');
    titleEl = document.getElementById('tourTitle');
    textEl = document.getElementById('tourText');
    counterEl = document.getElementById('tourCounter');
    prevBtn = document.getElementById('tourPrevBtn');
    nextBtn = document.getElementById('tourNextBtn');
    skipBtn = document.getElementById('tourSkipBtn');
    const replayBtn = document.getElementById('tourReplayBtn');

    if (!rootEl || !spotlightEl || !cardEl) return;

    prevBtn.addEventListener('click', () => {
      if (stepIdx > 0) {
        stepIdx--;
        positionStep();
      }
    });

    nextBtn.addEventListener('click', () => {
      const list = getVisibleSteps();
      if (stepIdx < list.length - 1) {
        stepIdx++;
        positionStep();
      } else {
        finish();
      }
    });

    skipBtn.addEventListener('click', finish);

    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        if (window.StudyWhiteboard && StudyWhiteboard.isOpen()) StudyWhiteboard.close();
        if (document.body.classList.contains('focus-mode')) {
          document.body.classList.remove('focus-mode');
          const fb = document.getElementById('focusFloatingBar');
          if (fb) fb.classList.add('hidden');
        }
        start(true);
      });
    }

    window.addEventListener('resize', () => {
      if (active) positionStep();
    });
    window.addEventListener('scroll', () => {
      if (active) positionStep();
    }, true);

    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.key === 'Escape') finish();
      else if (e.key === 'ArrowRight') nextBtn.click();
      else if (e.key === 'ArrowLeft' && stepIdx > 0) prevBtn.click();
    });

    // Launch automatically for first-time visitors after initial layout settles
    if (!isDone()) {
      setTimeout(() => start(false), 550);
    }
  }

  return { init, start, finish };
})();
