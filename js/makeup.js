/* =========================================================
   MAKEUP PAGE — JavaScript
   Handles: Two independent carousels (Looks + Products),
            Scroll-triggered entrance animations
   ========================================================= */
'use strict';

/* ── Generic Carousel Factory ──────────────────────────── */
function buildCarousel({ trackId, prevId, nextId, dotsId, visibleCount }) {
  const track  = document.getElementById(trackId);
  const prev   = document.getElementById(prevId);
  const next   = document.getElementById(nextId);
  const dotsEl = document.getElementById(dotsId);
  if (!track || !prev || !next) return;

  const slides = Array.from(track.children);
  const total  = slides.length;
  let current  = 0;

  /* Build dot buttons */
  const dots = [];
  if (dotsEl) {
    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Go to slide ${i + 1}`);
      d.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(d);
      dots.push(d);
    });
  }

  function updateDots() {
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, total - visibleCount));
    const slideW = slides[0].offsetWidth;
    track.style.transform = `translateX(-${current * slideW}px)`;
    updateDots();
  }

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));

  /* Touch / swipe support */
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
  });

  /* Recalculate on resize */
  window.addEventListener('resize', () => goTo(current), { passive: true });

  updateDots();
}

/* ── Init Carousels ────────────────────────────────────── */
function getVisible(trackId) {
  const track  = document.getElementById(trackId);
  const slide  = track?.children[0];
  if (!slide) return 3;
  const tw = track.parentElement.offsetWidth;
  const sw = slide.offsetWidth;
  return Math.round(tw / sw) || 1;
}

buildCarousel({
  trackId: 'look-track',
  prevId:  'look-prev',
  nextId:  'look-next',
  dotsId:  'look-dots',
  visibleCount: getVisible('look-track')
});

buildCarousel({
  trackId: 'prod-track',
  prevId:  'prod-prev',
  nextId:  'prod-next',
  dotsId:  'prod-dots',
  visibleCount: getVisible('prod-track')
});

/* ── Scroll entrance: stagger inspo cards ─────────────── */
(function staggerInspo() {
  const cards = document.querySelectorAll('.inspo-card');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const i = Array.from(cards).indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'scale(1)';
        }, i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(c => {
    c.style.opacity   = '0';
    c.style.transform = 'scale(0.92)';
    c.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    io.observe(c);
  });
})();
