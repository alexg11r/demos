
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

// 3) Unified Multi-Screen Case Modal & WB Slide Gallery
const WEB_CASES = {
  prichal: {
    title: 'ЖК «Причал» — сайт жилого комплекса',
    sub: 'Недвижимость · Подбор квартир, шахматка, планировки, ипотека и CRM',
    mode: 'web',
    items: [
      { label: 'Главная', src: 'assets/web-screens/prichal/01_hero.jpg', cap: 'Первый экран: быстрый подбор квартиры и ключевое позиционирование ЖК' },
      { label: 'Шахматка', src: 'assets/web-screens/prichal/02_chess.jpg', cap: 'Интерактивная шахматка корпусов и статусов доступных квартир' },
      { label: 'Планировки', src: 'assets/web-screens/prichal/03_plans.jpg', cap: 'Каталог планировок с метражом, этажностью и стоимостью' },
      { label: 'Ипотека', src: 'assets/web-screens/prichal/04_mortgage.jpg', cap: 'Ипотечный калькулятор с расчётом ежемесячного платежа' },
      { label: 'Заявка в CRM', src: 'assets/web-screens/prichal/05_crm.jpg', cap: 'Запись на просмотр и передача лидов в отдел продаж' }
    ]
  },
  blackline: {
    title: 'BLACKLINE Detailing — посадочный сайт под Яндекс.Директ',
    sub: 'Автодетейлинг · Средний чек 80 000+ ₽ · Конверсия с мобильного трафика',
    mode: 'web',
    items: [
      { label: 'Главная', src: 'assets/web-screens/blackline/01_hero.jpg', cap: 'Первый экран с акцентом на оклейку полиуретановой плёнкой и расчёт цены' },
      { label: 'Зоны оклейки', src: 'assets/web-screens/blackline/02_zones.jpg', cap: 'Наглядная схема защищаемых элементов кузова' },
      { label: 'Сравнение пакетов', src: 'assets/web-screens/blackline/03_compare.jpg', cap: 'Прозрачное сравнение тарифов для быстрого выбора услуги' }
    ]
  },
  kampus: {
    title: 'Кампус EdTech — образовательная платформа и UI-Kit',
    sub: 'EdTech / SaaS · Модульная сетка, онбординг по ролям и адаптив',
    mode: 'web',
    items: [
      { label: 'Главная', src: 'assets/web-screens/kampus/01_hero.jpg', cap: 'Продуктовый Hero-экран образовательной платформы' },
      { label: 'UI-Kit', src: 'assets/web-screens/kampus/02_uikit.jpg', cap: 'Дизайн-система: типографика, палитра, кнопки и компоненты' },
      { label: 'Курсы', src: 'assets/web-screens/kampus/03_carousel.jpg', cap: 'Витрина программ и карточек направлений обучения' },
      { label: 'Онбординг', src: 'assets/web-screens/kampus/04_roles.jpg', cap: 'Ролевые сценарии для студентов и преподавателей' },
      { label: 'FAQ и доверие', src: 'assets/web-screens/kampus/05_faq.jpg', cap: 'Ответы на вопросы и снятие возражений перед оплатой' },
      { label: 'Мобильная версия', src: 'assets/web-screens/kampus/06_mobile.jpg', cap: 'Адаптивные экраны под смартфоны' }
    ]
  },
  studio: {
    title: 'Корпоративный сайт дизайн-студии',
    sub: 'Digital B2B · Швейцарская сетка и подача кейсов на высокий чек',
    mode: 'web',
    items: [
      { label: 'Главная', src: 'assets/web-screens/studio/01_hero.jpg', cap: 'Главный экран с чистой типографикой и акцентом на экспертизу' },
      { label: 'Кейсы', src: 'assets/web-screens/studio/02_cases.jpg', cap: 'Витрина проектов с крупной сеткой и быстрой навигацией' }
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

let currentGallery = null;
let currentIdx = 0;

function renderModalItem() {
  if (!currentGallery) return;
  const item = currentGallery.items[currentIdx];
  mTitle.textContent = currentGallery.title;
  mSub.textContent = currentGallery.sub;
  mCap.textContent = item.cap || item.label;
  mCounter.textContent = `${currentIdx + 1} / ${currentGallery.items.length}`;
  mStage.className = 'modal-stage' + (currentGallery.mode === 'web' ? ' web-mode' : '');
  if (item.type === 'video') {
    mStage.innerHTML = `<video src="${item.src}" poster="${item.poster || ''}" controls autoplay loop muted playsinline></video>`;
  } else {
    mStage.innerHTML = `<img src="${item.src}" alt="${item.label}">`;
  }
  mStage.scrollTop = 0;
  mThumbs.innerHTML = currentGallery.items.map((it, idx) =>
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
  if (e.key === 'ArrowLeft') mPrev.click();
  if (e.key === 'ArrowRight') mNext.click();
});

// Bind Web Cards
document.querySelectorAll('.web-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.web;
    if (WEB_CASES[key]) openGallery(WEB_CASES[key], 0);
  });
});

// Bind WB Slide Cards (clicking any slide opens whole case funnel with arrows!)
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
    c.addEventListener('click', () => openGallery({ title, sub, mode: 'wb', items }, idx));
  });
  const vidBtn = panel.querySelector('.open-mp4');
  if (vidBtn) {
    vidBtn.addEventListener('click', () => {
      openGallery({
        title: title + ' — видеообложка MP4',
        sub: 'Формат 900×1200 · 30 fps · для карточек Wildberries и Ozon',
        mode: 'wb',
        items: [{ type: 'video', label: 'MP4 3:4', src: vidBtn.dataset.video, poster: vidBtn.dataset.poster, cap: 'Живая видеообложка 900×1200' }]
      }, 0);
    });
  }
});
