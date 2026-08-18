(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var particles = [];
  var width = 0;
  var height = 0;
  var frameId = 0;
  var running = true;

  function themeColors() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      line: dark ? 'rgba(45, 212, 191, 0.12)' : 'rgba(13, 148, 136, 0.22)',
      dot: dark ? 'rgba(129, 140, 248, 0.35)' : 'rgba(99, 102, 241, 0.45)',
      glow: dark ? 'rgba(45, 212, 191, 0.08)' : 'rgba(45, 212, 191, 0.18)',
    };
  }

  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = width;
    canvas.height = height;
    initParticles();
  }

  function initParticles() {
    var count = Math.min(55, Math.max(28, Math.floor((width * height) / 18000)));
    particles = [];
    for (var i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.6,
      });
    }
  }

  function draw() {
    if (!running) return;
    var colors = themeColors();
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < particles.length; i += 1) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = colors.dot;
      ctx.fill();
    }

    for (var a = 0; a < particles.length; a += 1) {
      for (var b = a + 1; b < particles.length; b += 1) {
        var dx = particles[a].x - particles[b].x;
        var dy = particles[a].y - particles[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.strokeStyle = colors.line;
          ctx.globalAlpha = 1 - dist / 120;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    var g = ctx.createRadialGradient(width * 0.5, height * 0.35, 0, width * 0.5, height * 0.35, width * 0.45);
    g.addColorStop(0, colors.glow);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);

    frameId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      running = false;
      window.cancelAnimationFrame(frameId);
    } else {
      running = true;
      draw();
    }
  });

  var observer = new MutationObserver(function () {
    /* redraw picks up new theme colors on next frame */
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
