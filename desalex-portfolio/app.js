// DesAlex Flagship Portfolio Interactions (Zero dependencies)
(function () {
  // 1. Hero Live MP4 Stage Switcher
  const heroVideo = document.getElementById('hero-video');
  const heroBadge = document.getElementById('hero-stage-badge');
  const stageTabs = document.querySelectorAll('.stage-tab');
  stageTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      stageTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (heroVideo && btn.dataset.video) {
        heroVideo.src = btn.dataset.video;
        heroVideo.poster = btn.dataset.poster || '';
        heroVideo.play().catch(() => {});
      }
      if (heroBadge && btn.dataset.label) {
        heroBadge.textContent = btn.dataset.label;
      }
    });
  });

  // 2. WB 8-Slide Case Switcher
  const caseTabs = document.querySelectorAll('.case-tab');
  const casePanels = document.querySelectorAll('.case-panel');
  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.case;
      caseTabs.forEach((t) => t.classList.remove('active'));
      casePanels.forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById('panel-' + id);
      if (target) {
        target.classList.add('active');
        const v = target.querySelector('video');
        if (v) v.play().catch(() => {});
      }
    });
  });

  // 3. Spotlight cursor tracking on cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // 4. Lightbox viewer for all slides, proofs & mockups
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const closeLb = () => lb && lb.classList.remove('open');

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lb || !lbImg) return;
      lbImg.src = el.dataset.lightbox;
      if (lbCap) lbCap.textContent = el.dataset.caption || '';
      lb.classList.add('open');
    });
  });
  const btnClose = document.getElementById('lightbox-close');
  if (btnClose) btnClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

  // 5. Scroll reveal
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
})();
