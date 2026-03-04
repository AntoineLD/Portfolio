/**
 * main.js — Entry point, bootstraps all modules
 */

import { initCursor }    from './cursor.js';
import { initParticles } from './particles.js';
import { initReveal }    from './reveal.js';
import { initSkillBars } from './skills.js';
import { initNav }       from './nav.js';

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initReveal();
  initSkillBars();
  initNav();
});
