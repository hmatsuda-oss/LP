/* ===========================
   SF6 LP — main.js
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky nav ---- */
  const navbar = document.getElementById('navbar');
  const hero   = document.getElementById('hero');

  const navObserver = new IntersectionObserver(
    ([entry]) => {
      navbar.classList.toggle('scrolled', !entry.isIntersecting);
    },
    { threshold: 0.1 }
  );

  if (hero) navObserver.observe(hero);


  /* ---- Hamburger menu ---- */
  const hamburger  = document.querySelector('.hamburger');
  const navOverlay = document.querySelector('.nav-overlay');
  const navOverlayClose = document.querySelector('.nav-overlay-close');
  const overlayLinks = navOverlay ? navOverlay.querySelectorAll('a') : [];

  function openNav() {
    navOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openNav);
  if (navOverlayClose) navOverlayClose.addEventListener('click', closeNav);
  overlayLinks.forEach(link => link.addEventListener('click', closeNav));


  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ---- Scroll-triggered animations ---- */
  const animateEls = document.querySelectorAll('[data-animate]');

  const animObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          animObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  animateEls.forEach(el => animObserver.observe(el));


  /* ---- Hero inline video placeholder ---- */
  const modernVideoPlaceholder = document.querySelector('.video-placeholder');
  if (modernVideoPlaceholder) {
    modernVideoPlaceholder.addEventListener('click', () => {
      const videoId = modernVideoPlaceholder.dataset.videoId;
      if (!videoId) return;
      const wrap = modernVideoPlaceholder.closest('.modern-video-wrap');
      wrap.innerHTML = `<iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
        allow="autoplay; fullscreen"
        allowfullscreen
        style="position:absolute;inset:0;width:100%;height:100%;border:none;">
      </iframe>`;
    });
  }

});
