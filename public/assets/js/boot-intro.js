(() => {
  'use strict';

  const SPLASH_ID = 'boot-splash';
  const EXIT_ANIMATION_NAME = 'boot-splash-exit';

  const CONFIG = {
    samplingColor: '#000000',
    sampleScale: 3,
    sampleStep: 2.2,
    particleRadius: 1.05,
    minStartRadiusRatio: 0.38,
    maxStartRadiusRatio: 0.48,
    minConvergeMs: 680,
    maxConvergeMs: 900,
    maxDelayMs: 160,
    // 晚于 CSS 的 1.85s 停留 + 0.4s 淡出结束时间
    autoRemoveMs: 2350,
    maxDevicePixelRatio: 2,
  };

  const TOTAL_CONVERGE_MS = CONFIG.maxConvergeMs + CONFIG.maxDelayMs;
  const splash = document.getElementById(SPLASH_ID);
  if (!splash) {
    return;
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.matches) {
    splash.remove();
    return;
  }

  const logoBox = splash.querySelector('.boot-splash-logo');
  const canvas = splash.querySelector('.boot-splash-canvas');
  const context = canvas ? canvas.getContext('2d') : null;
  const logoArt = window.LogoArt;
  const main = document.querySelector('.page');
  const previousBodyOverflow = document.body.style.overflow;
  const previousMainInert = main ? main.inert : false;

  let width = 0;
  let height = 0;
  let particleColor = '#1f2328';
  let particles = [];
  let rafId = null;
  let startTime = null;
  let autoRemoveTimer = null;
  let isDisposed = false;

  document.body.style.overflow = 'hidden';
  if (main) {
    main.inert = true;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function finish() {
    if (isDisposed) {
      return;
    }
    isDisposed = true;
    stopLoop();
    if (autoRemoveTimer !== null) {
      clearTimeout(autoRemoveTimer);
    }
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('keydown', handleKeydown);
    motionQuery.removeEventListener('change', handleMotionChange);
    document.body.style.overflow = previousBodyOverflow;
    if (main) {
      main.inert = previousMainInert;
    }
    splash.remove();
  }

  function dismiss() {
    finish();
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      dismiss();
    }
  }

  function handleMotionChange(event) {
    if (event.matches) {
      finish();
    }
  }

  function setupCanvas() {
    if (!logoBox || !canvas || !context) {
      return false;
    }
    const rect = logoBox.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return false;
    }
    const dpr = clamp(window.devicePixelRatio || 1, 1, CONFIG.maxDevicePixelRatio);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    particleColor = window.getComputedStyle(splash).color;
    return true;
  }

  function sampleTargets() {
    const scale = CONFIG.sampleScale;
    const offscreen = document.createElement('canvas');
    offscreen.width = Math.max(1, Math.round(width * scale));
    offscreen.height = Math.max(1, Math.round(height * scale));
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!offCtx) {
      return [];
    }

    offCtx.scale(scale, scale);
    logoArt.draw(offCtx, width, height, CONFIG.samplingColor);

    const { data } = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
    const targets = [];
    const deviceStep = Math.max(1, Math.round(CONFIG.sampleStep * scale));
    for (let y = 0; y < offscreen.height; y += deviceStep) {
      for (let x = 0; x < offscreen.width; x += deviceStep) {
        if (data[(y * offscreen.width + x) * 4 + 3] > 128) {
          targets.push({ x: (x + 0.5) / scale, y: (y + 0.5) / scale });
        }
      }
    }
    return targets;
  }

  function createParticles() {
    particles = sampleTargets().map((target) => {
      const angle = randomBetween(0, Math.PI * 2);
      const radiusRatio = randomBetween(CONFIG.minStartRadiusRatio, CONFIG.maxStartRadiusRatio);
      return {
        targetX: target.x,
        targetY: target.y,
        startX: width / 2 + Math.cos(angle) * width * radiusRatio,
        startY: height / 2 + Math.sin(angle) * height * radiusRatio,
        delay: randomBetween(0, CONFIG.maxDelayMs),
        duration: randomBetween(CONFIG.minConvergeMs, CONFIG.maxConvergeMs),
      };
    });
  }

  function render(elapsedMs) {
    if (!context) {
      return;
    }
    context.clearRect(0, 0, width, height);
    context.fillStyle = particleColor;

    for (const particle of particles) {
      const progress = clamp((elapsedMs - particle.delay) / particle.duration, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const x = particle.startX + (particle.targetX - particle.startX) * eased;
      const y = particle.startY + (particle.targetY - particle.startY) * eased;
      context.beginPath();
      context.arc(x, y, CONFIG.particleRadius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function tick(timestamp) {
    rafId = null;
    if (isDisposed) {
      return;
    }
    if (startTime === null) {
      startTime = timestamp;
    }
    const elapsed = timestamp - startTime;
    render(elapsed);
    if (elapsed < TOTAL_CONVERGE_MS) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function handleResize() {
    if (isDisposed || isDismissing || !setupCanvas()) {
      return;
    }
    createParticles();
    render(startTime === null ? 0 : performance.now() - startTime);
  }

  splash.addEventListener('click', dismiss);
  splash.addEventListener('animationend', (event) => {
    if (event.animationName === EXIT_ANIMATION_NAME) {
      finish();
    }
  });
  document.addEventListener('keydown', handleKeydown);
  motionQuery.addEventListener('change', handleMotionChange);
  window.addEventListener('resize', handleResize, { passive: true });
  autoRemoveTimer = window.setTimeout(finish, CONFIG.autoRemoveMs);

  if (context && logoArt && setupCanvas()) {
    createParticles();
    render(0);
    rafId = requestAnimationFrame(tick);
  }
})();
