// Small UI helpers for the portfolio
document.addEventListener('DOMContentLoaded', () => {
  // year
  const yearEl = document.getElementById('year'); if (yearEl) yearEl.textContent = new Date().getFullYear();

  // nav toggle (adds/removes .open and updates aria-expanded)
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // ensure nav closes when viewport grows
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720 && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // contact form handling (no backend) — simple UX
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      status.textContent = 'Sending...';
      setTimeout(() => {
        status.textContent = 'Thanks! Your message was recorded (demo).';
        form.reset();
      }, 700);
    });
  }

  // Lightbox / project image preview
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lightbox-image');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.querySelector('.lightbox-close');

  function openLightbox(src, alt, caption){
    if (!lightbox) return;
    lbImage.src = src;
    lbImage.alt = alt || 'Project preview';
    lbCaption.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(){
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbImage.src = '';
    document.body.style.overflow = '';
  }

  // Attach click handlers to project images
  const projectImages = document.querySelectorAll('.project-placeholders .placeholder img');
  projectImages.forEach(img => {
    const fig = img.closest('figure');
    const caption = fig ? (fig.querySelector('figcaption')?.textContent || '') : '';
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img.getAttribute('src'), img.getAttribute('alt'), caption));
  });

  // Close interactions
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
});