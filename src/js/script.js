/* ==========================================================================
   DVP Club & Bar — Scripts
   ========================================================================== */

// --- Mute / unmute hero video ---
const video = document.getElementById('heroVideo');
const muteBtn = document.getElementById('muteToggle');

muteBtn.addEventListener('click', () => {
  video.muted = !video.muted;
  muteBtn.textContent = video.muted ? '🔇' : '🔊';
});

// --- Watch Video modal ---
const watchBtn = document.getElementById('watchVideoBtn');
const modal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const closeBtn = document.getElementById('closeModalBtn');

watchBtn.addEventListener('click', () => {
  modal.classList.add('is-open');
  modalVideo.play();
});

function closeModal() {
  modal.classList.remove('is-open');
  modalVideo.pause();
  modalVideo.currentTime = 0;
}

closeBtn.addEventListener('click', closeModal);

// Close modal when clicking the dark background (outside the video itself)
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Close modal with the Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

// --- Mobile nav toggle (single wrapper: links + actions together) ---
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu automatically when any link inside it is clicked
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// --- Navbar background on scroll ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 50);
});
// Collapsible menu categories
document.querySelectorAll('.menu-category__toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const list = btn.nextElementSibling;
    const isOpen = list.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen);
  });
});