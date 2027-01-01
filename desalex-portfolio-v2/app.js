// 1) Hero Live MP4 Switcher
const heroVideo = document.getElementById('hero-video');
document.querySelectorAll('.stage-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.stage-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    heroVideo.src = btn.dataset.video;
    heroVideo.poster = btn.dataset.poster;
    heroVideo.play().catch(() => {});
  });
});

// 2) WB Cases Tab Switcher
document.querySelectorAll('.wb-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.case;
    document.querySelectorAll('.wb-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.wb-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('case-' + id).classList.add('active');
  });
});

// 3) Full-Page Vertical Scroll Web Cases (mouse-wheel scroll + reveal blocks!)
const WEB_SCROLL_CASES = {
  prichal: {
    title: 'ЖК «Причал» — сайт жилого комплекса',
    sub: 'Недвижимость · Подбор квартир, шахматка, планировки, ипотека и CRM',
    blocks: [
      'assets/web-scroll/prichal/block_01.jpg',
      'assets/web-scroll/prichal/block_02.jpg',
      'assets/web-scroll/prichal/block_03.jpg',
      'assets/web-scroll/prichal/block_04.jpg',
      'assets/web-scroll/prichal/block_05.jpg',
      'assets/web-scroll/prichal/block_06.jpg'
    ]
  },
  blackline: {
    title: 'BLACKLINE Detailing — посадочный сайт под Яндекс.Директ',
    sub: 'Автодетейлинг · Средний чек 80 000+ ₽ · Конверсия с мобильного трафика',
    blocks: [
      'assets/web-scroll/blackline/block_01.jpg',
      'assets/web-scroll/blackline/block_02.jpg',
      'assets/web-scroll/blackline/block_03.jpg',
      'assets/web-scroll/blackline/block_04.jpg'
    ]
  },
  kampus: {
    title: 'Кампус EdTech — образовательная платформа и UI-Kit',
    sub: 'EdTech / SaaS · Модульная сетка, онбординг по ролям и адаптив',
    blocks: [
      'assets/web-scroll/kampus/block_01.jpg',
      'assets/web-scroll/kampus/block_02.jpg',
      'assets/web-scroll/kampus/block_03.jpg'
    ]
  },
  studio: {
    title: 'Корпоративный сайт дизайн-студии',
    sub: 'Digital B2B · Витрина услуг и кейсов на высокий чек',
    blocks: [
      'assets/web-scroll/studio/block_01.jpg',
      'assets/web-scroll/studio/block_02.jpg',
      'assets/web-scroll/studio/block_03.jpg',
      'assets/web-scroll/studio/block_04.jpg',
      'assets/web-scroll/studio/block_05.jpg'
    ]
  }
};

const modal = document.getElementById('modal');
const mTitle = document.getElementById('m-title');
const mSub = document.getElementById('m-sub');
const mStage = document.getElementById('m-stage');
const mCap = document.getElementById('m-cap');
const mCounter = document.getElementById('m-counter');
const mThumbs = document.getElementById('m-thumbs');
const mPrev = document.getElementById('m-prev');
const mNext = document.getElementById('m-next');
const mClose = document.getElementById('m-close');
const mScrollHint = document.getElementById('m-scroll-hint');
const mProgress = document.getElementById('m-progress');
const mProgressBar = document.getElementById('m-progress-bar');
const mBottom = document.querySelector('.modal-bottom');

let currentGallery = null;
let currentIdx = 0;
let scrollObs = null;

function updateScrollProgress() {
  const max = mStage.scrollHeight - mStage.clientHeight;
  const pct = max > 0 ? Math.min(100, Math.max(0, (mStage.scrollTop / max) * 100)) : 100;
  mProgressBar.style.width = pct.toFixed(1) + '%';
}

function openWebScrollCase(caseData) {
  currentGallery = null;
  mTitle.textContent = caseData.title;
  mSub.textContent = caseData.sub;
  mPrev.style.display = 'none';
  mNext.style.display = 'none';
  mCounter.style.display = 'none';
  mScrollHint.style.display = 'inline';
  mProgress.classList.add('active');
  mProgressBar.style.width = '0%';
  mBottom.style.display = 'none';

  mStage.className = 'modal-stage web-scroll-mode';
  mStage.innerHTML = `<div class="web-scroll-feed">${
    caseData.blocks.map((src, i) =>
      `<img class="web-scroll-block ${i === 0 ? 'in-view' : ''}" src="${src}" alt="${caseData.title} — блок ${i + 1}" loading="${i < 2 ? 'eager' : 'lazy'}">`
    ).join('')
  }</div>`;
  mStage.scrollTop = 0;

  if (scrollObs) scrollObs.disconnect();
  scrollObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        scrollObs.unobserve(entry.target);
      }
    });
  }, { root: mStage, rootMargin: '0px 0px -60px 0px', threshold: 0.04 });

  mStage.querySelectorAll('.web-scroll-block').forEach((el, idx) => {
    if (idx > 0) scrollObs.observe(el);
  });

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

mStage.addEventListener('scroll', () => {
  if (mProgress.classList.contains('active')) updateScrollProgress();
});

function renderModalItem() {
  if (!currentGallery) return;
  const item = currentGallery.items[currentIdx];
  mTitle.textContent = currentGallery.title;
  mSub.textContent = currentGallery.sub;
  mCap.textContent = item.cap || item.label;
  mCounter.textContent = `${currentIdx + 1} / ${currentGallery.items.length}`;

  const single = currentGallery.items.length <= 1;
  mPrev.style.display = single ? 'none' : 'flex';
  mNext.style.display = single ? 'none' : 'flex';
  mCounter.style.display = single ? 'none' : 'inline';
  mScrollHint.style.display = 'none';
  mProgress.classList.remove('active');
  mBottom.style.display = 'flex';

  mStage.className = 'modal-stage';
  if (item.type === 'video') {
    mStage.innerHTML = `<video src="${item.src}" poster="${item.poster || ''}" controls autoplay loop muted playsinline></video>`;
  } else {
    mStage.innerHTML = `<img src="${item.src}" alt="${item.label}">`;
  }
  mStage.scrollTop = 0;
  mThumbs.innerHTML = single ? '' : currentGallery.items.map((it, idx) =>
    `<button class="m-thumb ${idx === currentIdx ? 'active' : ''}" data-i="${idx}">${it.label}</button>`
  ).join('');
  mThumbs.querySelectorAll('.m-thumb').forEach(b => {
    b.addEventListener('click', () => {
      currentIdx = Number(b.dataset.i);
      renderModalItem();
    });
  });
}

function openGallery(gallery, startIdx = 0) {
  currentGallery = gallery;
  currentIdx = startIdx;
  renderModalItem();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  mStage.innerHTML = '';
  if (scrollObs) scrollObs.disconnect();
  document.body.style.overflow = '';
}

mPrev.addEventListener('click', () => {
  if (!currentGallery) return;
  currentIdx = (currentIdx - 1 + currentGallery.items.length) % currentGallery.items.length;
  renderModalItem();
});
mNext.addEventListener('click', () => {
  if (!currentGallery) return;
  currentIdx = (currentIdx + 1) % currentGallery.items.length;
  renderModalItem();
});
mClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (currentGallery && e.key === 'ArrowLeft') mPrev.click();
  if (currentGallery && e.key === 'ArrowRight') mNext.click();
});

// Bind Web Cards -> Vertical Full-Page Live Scroll!
document.querySelectorAll('.web-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.web;
    if (WEB_SCROLL_CASES[key]) openWebScrollCase(WEB_SCROLL_CASES[key]);
  });
});

// Bind WB Slide Cards
document.querySelectorAll('.wb-panel').forEach(panel => {
  const title = panel.querySelector('.wb-title').textContent;
  const sub = panel.dataset.sub || 'Серия слайдов Wildberries / Ozon';
  const cards = Array.from(panel.querySelectorAll('.slide-card'));
  const items = cards.map((c, idx) => ({
    label: c.dataset.label || `Слайд ${idx + 1}`,
    src: c.dataset.src,
    cap: c.dataset.cap || ''
  }));
  cards.forEach((c, idx) => {
    c.addEventListener('click', () => openGallery({ title, sub, items }, idx));
  });
  const vidBtn = panel.querySelector('.open-mp4');
  if (vidBtn) {
    vidBtn.addEventListener('click', () => {
      openGallery({
        title: title + ' — живая обложка MP4',
        sub: 'Формат 900×1200 · 25 fps · Motion-графика под Wildberries и Ozon',
        items: [{ type: 'video', label: 'MP4 3:4', src: vidBtn.dataset.video, poster: vidBtn.dataset.poster, cap: 'Живая обложка 900×1200 с кинетической графикой' }]
      }, 0);
    });
  }
});
