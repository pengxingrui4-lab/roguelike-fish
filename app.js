(function () {
  const header = document.getElementById('siteHeader');
  const hero = document.getElementById('hero');
  const mobileDock = document.getElementById('mobileTapDock');

  function updateChromeOnScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (mobileDock && hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      mobileDock.classList.toggle('is-visible', heroBottom < 120);
    }
  }

  window.addEventListener('scroll', updateChromeOnScroll, { passive: true });
  window.addEventListener('resize', updateChromeOnScroll, { passive: true });
  updateChromeOnScroll();

  // 实机画面画廊灯箱交互
  const cards = Array.from(document.querySelectorAll('#galleryGrid .shot-card'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  const items = cards.map((card) => {
    const img = card.querySelector('img');
    const title = card.querySelector('figcaption strong');
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: title ? title.textContent : ''
    };
  });

  let activeIdx = 0;

  function showLightbox(idx) {
    if (!lightbox || !lbImg || items.length === 0) return;
    activeIdx = (idx + items.length) % items.length;
    const item = items[activeIdx];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    if (lbCap) lbCap.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function hideLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  cards.forEach((card, idx) => {
    const btn = card.querySelector('.shot-trigger');
    if (btn) {
      btn.addEventListener('click', () => showLightbox(idx));
    }
  });

  if (lbClose) lbClose.addEventListener('click', hideLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => showLightbox(activeIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightbox(activeIdx + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) hideLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') hideLightbox();
    else if (e.key === 'ArrowLeft') showLightbox(activeIdx - 1);
    else if (e.key === 'ArrowRight') showLightbox(activeIdx + 1);
  });
})();
