/**
 * particles.js — Animated network of floating particles on canvas
 */

export function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const PARTICLE_COUNT  = 80;
  const CONNECTION_DIST = 120;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x       = Math.random() * canvas.width;
      this.y       = Math.random() * canvas.height;
      this.vx      = (Math.random() - 0.5) * 0.3;
      this.vy      = (Math.random() - 0.5) * 0.3;
      this.radius  = Math.random() * 1.5 + 0.3;
      this.alpha   = Math.random() * 0.5 + 0.1;
      this.life    = 0;
      this.maxLife = Math.random() * 300 + 150;
    }

    update() {
      this.life++;
      if (this.life > this.maxLife) { this.reset(); return; }

      this.x += this.vx;
      this.y += this.vy;

      const progress = this.life / this.maxLife;
      const opacity  = this.alpha * Math.sin(progress * Math.PI);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,194,255,${opacity})`;
      ctx.fill();
    }
  }

  const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DIST) {
          const opacity = (1 - dist / CONNECTION_DIST) * 0.06;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,194,255,${opacity})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => p.update());
    drawConnections();
    requestAnimationFrame(loop);
  }
  loop();
}
