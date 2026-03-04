/**
 * nav.js — Nav background on scroll
 */

export function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 60
      ? 'rgba(4,8,15,0.88)'
      : 'rgba(4,8,15,0.6)';
  }, { passive: true });
}
