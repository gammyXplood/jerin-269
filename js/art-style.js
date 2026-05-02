/* =========================================================
   ART & STYLE PAGE — JavaScript
   Handles: Lightbox, masonry item clicks, tab buttons
   ========================================================= */
'use strict';

/* ── Lightbox ──────────────────────────────────────────── */
const lightbox   = document.getElementById('lightbox');
const lbTitle    = document.getElementById('lb-title');
const lbDesc     = document.getElementById('lb-desc');
const lbArt      = document.getElementById('lb-art-display');
const lbClose    = document.getElementById('lb-close');
const lbBackdrop = document.getElementById('lb-backdrop');

function openLightbox(item) {
  const title = item.dataset.title || 'Artwork';
  const desc  = item.dataset.desc  || '';
  const bg1   = getComputedStyle(item).getPropertyValue('--mc1').trim() || '#1a1040';
  const bg2   = getComputedStyle(item).getPropertyValue('--mc2').trim() || '#4a1080';
  const emoji = item.querySelector('.mi-art-bg span')?.textContent || '🎨';

  lbTitle.textContent = title;
  lbDesc.textContent  = desc;
  lbArt.style.background = `linear-gradient(135deg, ${bg1}, ${bg2})`;
  lbArt.innerHTML = `<span style="font-size:5rem;filter:drop-shadow(0 6px 24px rgba(255,255,255,0.3))">${emoji}</span>`;

  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.masonry-item').forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
  item.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(item); });
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');
  item.setAttribute('aria-label', `View ${item.dataset.title || 'artwork'}`);
});

lbClose?.addEventListener('click',   closeLightbox);
lbBackdrop?.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ── Tab buttons (scroll to section) ──────────────────── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const target = document.getElementById(this.dataset.tab);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── Swatch tooltip ────────────────────────────────────── */
document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('mouseenter', () => {
    sw.title = sw.getAttribute('title') || sw.style.background;
  });
});
