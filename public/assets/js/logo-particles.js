(() => {
  'use strict';

  const LOGO_SELECTOR = '.card-logo';
  const CANVAS_SELECTOR = '.card-logo-canvas';
  const READY_CLASS = 'is-ready';

  const CONFIG = {
    samplingColor: '#000000',
    sampleScale: 4,
    sampleStep: 1.5,
    minParticleRadius: 0.7,
    maxParticleRadius: 0.95,
    homeJitter: 0.15,
    springStiffness: 0.045,
    damping: 0.87,
    maxSpeed: 9,
    breathingAmplitude: 0.45,
    breathingSpeed: 0.0011,
    twinkleSpeed: 0.0023,
    twinkleAmplitude: 0.12,
    repelRadius: 34,
    repelStrength: 2.2,
    burstSpeed: 2.4,
    introInitialSpeed: 1.2,
    // 触摸按住越久打散能量越高，松手后能量衰减、弹簧变软，恢复时间随之变长
    chargeFillMs: 1600,
    chargeDecayMs: 2600,
    maxRepelRadiusBoost: 0.6,
    maxRepelStrengthBoost: 1.5,
    maxSpringSlowdown: 0.7,
    millisPerFrame: 1000 / 60,
    maxDevicePixelRatio: 3,
  };

  const MAX_SPEED_SQ = CONFIG.maxSpeed * CONFIG.maxSpeed;

  const logo = document.querySelector(LOGO_SELECTOR);
  if (!logo) {
    return;
  }

  const canvas = logo.querySelector(CANVAS_SELECTOR);
  const context = canvas ? canvas.getContext('2d') : null;
  const logoArt = window.LogoArt;
  if (!canvas || !context || !logoArt) {
    return;
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

  // 画布逻辑尺寸（CSS 像素），与粒子坐标同一坐标系
  let width = 0;
  let height = 0;
  let particleColor = '#ffffff';
  let particles = [];
  let rafId = null;
  let lastTimestamp = 0;
  let elapsed = 0;
  let isActive = false;
  let isVisible = true;
  let shouldPlayIntro = true;

  const pointer = { x: 0, y: 0, active: false };
  let activeTouchId = null;
  let charge = 0;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function setupCanvas() {
    const rect = logo.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return false;
    }
    const dpr = clamp(window.devicePixelRatio || 1, 1, CONFIG.maxDevicePixelRatio);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function refreshColor() {
    particleColor = window.getComputedStyle(logo).color;
  }

  // 超采样离屏渲染 logo 图形并采样像素，得到贴合描边轮廓的粒子阵型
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
        const alpha = data[(y * offscreen.width + x) * 4 + 3];
        if (alpha > 128) {
          targets.push({
            x: (x + 0.5) / scale,
            y: (y + 0.5) / scale,
          });
        }
      }
    }
    return targets;
  }

  function createParticles(scatter = false) {
    particles = sampleTargets().map((target) => {
      const radius = randomBetween(CONFIG.minParticleRadius, CONFIG.maxParticleRadius);
      const homeX = clamp(
        target.x + randomBetween(-CONFIG.homeJitter, CONFIG.homeJitter),
        radius,
        width - radius
      );
      const homeY = clamp(
        target.y + randomBetween(-CONFIG.homeJitter, CONFIG.homeJitter),
        radius,
        height - radius
      );
      const angle = randomBetween(0, Math.PI * 2);
      const initialSpeed = scatter ? randomBetween(0, CONFIG.introInitialSpeed) : 0;
      return {
        homeX,
        homeY,
        x: scatter ? randomBetween(radius, width - radius) : homeX,
        y: scatter ? randomBetween(radius, height - radius) : homeY,
        vx: Math.cos(angle) * initialSpeed,
        vy: Math.sin(angle) * initialSpeed,
        radius,
        phase: randomBetween(0, Math.PI * 2),
        twinklePhase: randomBetween(0, Math.PI * 2),
      };
    });
  }

  function scatterParticles(originX, originY) {
    for (const particle of particles) {
      let dx = particle.x - originX;
      let dy = particle.y - originY;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.001) {
        const angle = randomBetween(0, Math.PI * 2);
        dx = Math.cos(angle);
        dy = Math.sin(angle);
      } else {
        dx /= distance;
        dy /= distance;
      }
      // 离指针越近，受力越大
      const distanceFactor = clamp(1 - distance / (CONFIG.repelRadius * 1.6), 0.35, 1);
      const impulse = CONFIG.burstSpeed * distanceFactor * randomBetween(0.55, 1.25);
      particle.vx += dx * impulse;
      particle.vy += dy * impulse;
    }
  }

  function render(deltaMs) {
    const scale = clamp(deltaMs / CONFIG.millisPerFrame, 0.25, 2);
    const friction = Math.pow(CONFIG.damping, scale);

    if (activeTouchId !== null) {
      charge = Math.min(1, charge + deltaMs / CONFIG.chargeFillMs);
    } else if (charge > 0) {
      charge = Math.max(0, charge - deltaMs / CONFIG.chargeDecayMs);
    }

    const springStiffness = CONFIG.springStiffness * (1 - charge * CONFIG.maxSpringSlowdown);
    const repelRadius = CONFIG.repelRadius * (1 + charge * CONFIG.maxRepelRadiusBoost);
    const repelStrength = CONFIG.repelStrength * (1 + charge * CONFIG.maxRepelStrengthBoost);
    const repelRadiusSq = repelRadius * repelRadius;

    context.clearRect(0, 0, width, height);
    context.fillStyle = particleColor;

    for (const particle of particles) {
      const breathX =
        Math.sin(elapsed * CONFIG.breathingSpeed + particle.phase) * CONFIG.breathingAmplitude;
      const breathY =
        Math.cos(elapsed * CONFIG.breathingSpeed * 0.86 + particle.phase * 1.31) *
        CONFIG.breathingAmplitude;

      let ax = (particle.homeX + breathX - particle.x) * springStiffness;
      let ay = (particle.homeY + breathY - particle.y) * springStiffness;

      if (pointer.active) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distanceSq = dx * dx + dy * dy;
        if (distanceSq < repelRadiusSq && distanceSq > 0.0001) {
          const distance = Math.sqrt(distanceSq);
          const force = (1 - distance / repelRadius) * repelStrength;
          ax += (dx / distance) * force;
          ay += (dy / distance) * force;
        }
      }

      particle.vx = (particle.vx + ax * scale) * friction;
      particle.vy = (particle.vy + ay * scale) * friction;

      const speedSq = particle.vx * particle.vx + particle.vy * particle.vy;
      if (speedSq > MAX_SPEED_SQ) {
        const speedScale = CONFIG.maxSpeed / Math.sqrt(speedSq);
        particle.vx *= speedScale;
        particle.vy *= speedScale;
      }

      particle.x += particle.vx * scale;
      particle.y += particle.vy * scale;

      // 粒子被裁剪在圆角方块内，触边做轻微反弹
      const minX = particle.radius;
      const maxX = width - particle.radius;
      const minY = particle.radius;
      const maxY = height - particle.radius;
      if (particle.x < minX) {
        particle.x = minX;
        particle.vx = Math.abs(particle.vx) * 0.4;
      } else if (particle.x > maxX) {
        particle.x = maxX;
        particle.vx = -Math.abs(particle.vx) * 0.4;
      }
      if (particle.y < minY) {
        particle.y = minY;
        particle.vy = Math.abs(particle.vy) * 0.4;
      } else if (particle.y > maxY) {
        particle.y = maxY;
        particle.vy = -Math.abs(particle.vy) * 0.4;
      }

      const twinkle =
        1 + Math.sin(elapsed * CONFIG.twinkleSpeed + particle.twinklePhase) * CONFIG.twinkleAmplitude;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius * twinkle, 0, Math.PI * 2);
      context.fill();
    }
  }

  function tick(timestamp) {
    rafId = null;
    if (!isActive || !isVisible) {
      return;
    }
    if (lastTimestamp === 0) {
      lastTimestamp = timestamp;
    }
    const deltaMs = timestamp - lastTimestamp;
    lastTimestamp = timestamp;
    elapsed += Math.min(deltaMs, 50);
    render(deltaMs);
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId !== null) {
      return;
    }
    lastTimestamp = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // 静态展示：直接绘制 logo 图形（减弱动效时使用）
  function renderStatic() {
    context.clearRect(0, 0, width, height);
    logoArt.draw(context, width, height, particleColor);
  }

  function enable() {
    if (isActive || !setupCanvas()) {
      return;
    }
    refreshColor();
    // 本次页面加载首次启用时播放粒子汇聚，后续交互或尺寸变化不重复播放
    createParticles(shouldPlayIntro);
    shouldPlayIntro = false;
    logo.classList.add(READY_CLASS);
    isActive = true;
  }

  function disable() {
    isActive = false;
    stopLoop();
    pointer.active = false;
    activeTouchId = null;
    charge = 0;
    if (setupCanvas()) {
      refreshColor();
      renderStatic();
      logo.classList.add(READY_CLASS);
    }
  }

  function sync() {
    if (motionQuery.matches) {
      disable();
      return;
    }
    if (!isVisible) {
      stopLoop();
      return;
    }
    if (!isActive) {
      enable();
    }
    if (isActive) {
      startLoop();
    }
  }

  function updatePointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  }

  // 桌面端：鼠标悬停排斥，进入时爆散
  logo.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch' || !isActive) {
      return;
    }
    updatePointer(event);
    scatterParticles(pointer.x, pointer.y);
  });

  logo.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || !isActive) {
      return;
    }
    updatePointer(event);
  });

  logo.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') {
      return;
    }
    pointer.active = false;
  });

  // 移动端：统一使用 Touch Events，兼容微信内置浏览器等 WebView
  // 手指按下时爆散一次，按住滑动期间持续排斥
  function findTouch(touchList, identifier) {
    for (const touch of touchList) {
      if (touch.identifier === identifier) {
        return touch;
      }
    }
    return null;
  }

  logo.addEventListener(
    'touchstart',
    (event) => {
      if (!isActive || activeTouchId !== null) {
        return;
      }
      const touch = event.changedTouches[0];
      if (!touch) {
        return;
      }
      activeTouchId = touch.identifier;
      updatePointer(touch);
      scatterParticles(pointer.x, pointer.y);
    },
    { passive: true }
  );

  logo.addEventListener(
    'touchmove',
    (event) => {
      if (!isActive || activeTouchId === null) {
        return;
      }
      const touch = findTouch(event.changedTouches, activeTouchId);
      if (!touch) {
        return;
      }
      // 旧内核不识别 touch-action: none，主动阻止页面滚动
      event.preventDefault();
      updatePointer(touch);
    },
    { passive: false }
  );

  function releaseTouch(event) {
    if (activeTouchId === null) {
      return;
    }
    if (!findTouch(event.changedTouches, activeTouchId)) {
      return;
    }
    activeTouchId = null;
    pointer.active = false;
  }

  logo.addEventListener('touchend', releaseTouch);
  logo.addEventListener('touchcancel', releaseTouch);

  window.addEventListener('resize', () => {
    if (!logo.classList.contains(READY_CLASS)) {
      return;
    }
    const prevWidth = width;
    const prevHeight = height;
    if (!setupCanvas()) {
      return;
    }
    refreshColor();
    const sizeChanged = width !== prevWidth || height !== prevHeight;
    if (isActive) {
      if (sizeChanged) {
        createParticles();
      }
      return;
    }
    renderStatic();
  });

  colorSchemeQuery.addEventListener('change', () => {
    refreshColor();
    if (!isActive && logo.classList.contains(READY_CLASS)) {
      renderStatic();
    }
  });
  motionQuery.addEventListener('change', sync);

  // 首页隐藏时不空转动画循环
  const visibilityObserver = new IntersectionObserver((entries) => {
    isVisible = entries[entries.length - 1].isIntersecting;
    sync();
  });
  visibilityObserver.observe(logo);

  sync();
})();
