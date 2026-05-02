/* =========================================================
   GAMING PAGE — JavaScript
   Handles: Hero card hover effects, clip play animations
   ========================================================= */
'use strict';

/* ── Hero card tilt effect ─────────────────────────────── */
document.querySelectorAll('.hero-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left - rect.width  / 2;
    const y     = e.clientY - rect.top  - rect.height / 2;
    const rotX  = (-y / rect.height) * 10;
    const rotY  = ( x / rect.width)  * 10;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Clip play button ripple ───────────────────────────── */
document.querySelectorAll('.clip-play').forEach(btn => {
  btn.addEventListener('click', function () {
    // Simulate a "playing" state toggle
    const thumb = this.closest('.clip-thumb');
    this.textContent = this.textContent === '▶' ? '⏸' : '▶';
    thumb.style.boxShadow = '0 0 40px rgba(199,120,240,0.4)';
    setTimeout(() => thumb.style.boxShadow = '', 600);
  });
});

/* ── Rank steps: animate on scroll ─────────────────────── */
(function animateRankTrack() {
  const track = document.querySelector('.rank-track');
  if (!track) return;
  const steps = track.querySelectorAll('.rank-step');
  const lines = track.querySelectorAll('.rank-line.filled');

  const io = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    steps.forEach((step, i) => {
      setTimeout(() => step.style.opacity = '1', i * 120);
    });
    lines.forEach((line, i) => {
      setTimeout(() => {
        line.style.transition = 'width 0.5s ease';
      }, i * 120 + 60);
    });
    io.disconnect();
  }, { threshold: 0.3 });

  // start hidden
  steps.forEach(s => { s.style.opacity = '0'; s.style.transition = 'opacity 0.4s ease'; });
  io.observe(track);
})();
