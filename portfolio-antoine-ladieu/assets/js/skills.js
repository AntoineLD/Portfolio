/**
 * skills.js — Animate skill progress bars when visible
 */

export function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = parseFloat(entry.target.dataset.w);
        entry.target.style.transform = `scaleX(${w})`;
        observer.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}
