// DesAlex v2 Interactive Engine (Before/After Slider + 4-Case Switcher + Live ROI Calculator + Lightbox)
(function () {
  // 1. Before / After Slider
  const baRange = document.getElementById('ba-range');
  const baBefore = document.getElementById('ba-before');
  const baHandle = document.getElementById('ba-handle');
  const baBeforeImg = document.getElementById('ba-before-img');
  const baWrap = document.getElementById('ba-wrap');

  function syncBA(val) {
    if (!baBefore || !baHandle || !baWrap) return;
    baBefore.style.width = val + '%';
    baHandle.style.left = val + '%';
    if (baBeforeImg) baBeforeImg.style.width = baWrap.clientWidth + 'px';
  }
  if (baRange) {
    baRange.addEventListener('input', (e) => syncBA(e.target.value));
    window.addEventListener('resize', () => syncBA(baRange.value));
    syncBA(baRange.value);
  }

  // 2. 4-Case WB Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('case-' + btn.dataset.case);
      if (target) {
        target.classList.add('active');
        const v = target.querySelector('video');
        if (v) v.play().catch(() => {});
      }
    });
  });

  // 3. Live WB/Ozon CTR ROI Calculator
  const slBudget = document.getElementById('roi-budget');
  const slCtr = document.getElementById('roi-ctr');
  const outBudget = document.getElementById('lbl-budget');
  const outCtr = document.getElementById('lbl-ctr');
  const resClicks = document.getElementById('res-clicks');
  const resSave = document.getElementById('res-save');
  const resPayback = document.getElementById('res-payback');

  function calcROI() {
    if (!slBudget || !slCtr) return;
    const budget = Number(slBudget.value); // RUB / month on WB ads
    const ctr = Number(slCtr.value);       // Current CTR %
    const newCtr = +(ctr * 1.48).toFixed(1); // Conservative +48% relative CTR lift after repackaging
    const cpm = 220; // avg RUB per 1000 impressions
    const impressions = (budget / cpm) * 1000;
    const oldClicks = Math.round(impressions * (ctr / 100));
    const newClicks = Math.round(impressions * (newCtr / 100));
    const extraClicks = Math.max(0, newClicks - oldClicks);
    const savedBudget = Math.round(budget * (1 - ctr / newCtr));
    const paybackDays = Math.max(3, Math.min(30, Math.round((50000 / Math.max(savedBudget, 1)) * 30)));

    outBudget.textContent = budget.toLocaleString('ru-RU') + ' ₽/мес';
    outCtr.textContent = ctr.toFixed(1) + '% → прогноз ' + newCtr.toFixed(1) + '%';
    resClicks.textContent = '+' + extraClicks.toLocaleString('ru-RU');
    resSave.textContent = savedBudget.toLocaleString('ru-RU') + ' ₽/мес';
    resPayback.textContent = paybackDays + ' дн.';
  }
  if (slBudget && slCtr) {
    slBudget.addEventListener('input', calcROI);
    slCtr.addEventListener('input', calcROI);
    calcROI();
  }

  // 4. Lightbox
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('[data-lb]').forEach((el) => {
    el.addEventListener('click', () => {
      lbImg.src = el.dataset.lb;
      lbCap.textContent = el.dataset.cap || '';
      lb.classList.add('open');
    });
  });
  const close = () => lb && lb.classList.remove('open');
  const x = document.getElementById('lb-x');
  if (x) x.addEventListener('click', close);
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
