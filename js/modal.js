/* ===========================
   SF6 LP — modal.js
   (Video modal for character intro videos & trailer)
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  const overlay   = document.getElementById('video-modal');
  const iframeWrap = document.getElementById('modal-iframe-wrap');
  const closeBtn  = document.querySelector('.modal-close');

  if (!overlay) return;

  function openModal(videoId) {
    iframeWrap.innerHTML = `<iframe
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
      allow="autoplay; fullscreen"
      allowfullscreen
      title="Video">
    </iframe>`;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    // Stop video by clearing the iframe src
    iframeWrap.innerHTML = '';
  }

  // Open via [data-video] buttons
  document.querySelectorAll('[data-video]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.video));
  });

  // Close via close button
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  // Close via overlay background click
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  // Close via Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });

});
