/**
 * Ambient Blueprint Backdrop Canvas (HiDPI)
 * Renders subtle vector rays, engineering grid nodes, and pointer-reactive links
 * behind #blueprint-card. Automatically pauses when offscreen or under
 * prefers-reduced-motion, and redraws immediately on theme changes.
 */

export function initRayCanvas() {
  const canvas = document.getElementById("hero-ray-canvas");
  const container = document.getElementById("blueprint-card");
  if (!canvas || !container) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false, addEventListener: null };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let time = 0;
  let isVisible = true;
  let isPageVisible = !document.hidden;
  let isPointerInside = false;

  const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
  let palette = readPalette();
  let nodes = [];

  function readPalette() {
    const styles = getComputedStyle(document.documentElement);
    return {
      accent: styles.getPropertyValue("--accent").trim() || "#38BDF8",
      accent2: styles.getPropertyValue("--accent-2").trim() || "#2563EB",
      proof: styles.getPropertyValue("--proof").trim() || "#10B981"
    };
  }

  function seedNodes(count) {
    nodes = Array.from({ length: count }, (_, idx) => {
      const goldenAngle = idx * 2.399963229728653;
      const radiusFactor = Math.sqrt((idx + 0.5) / count);
      return {
        baseX: 0.5 + Math.cos(goldenAngle) * radiusFactor * 0.44,
        baseY: 0.5 + Math.sin(goldenAngle) * radiusFactor * 0.42,
        phase: idx * 0.85,
        speed: 0.004 + (idx % 5) * 0.0012,
        radius: idx % 6 === 0 ? 2.1 : 1.35,
        tone: idx % 7 === 0 ? "proof" : idx % 3 === 0 ? "accent2" : "accent"
      };
    });
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desiredCount = Math.max(14, Math.min(26, Math.round((width * height) / 14000)));
    if (nodes.length !== desiredCount) {
      seedNodes(desiredCount);
    }
    drawFrame(time);
  }

  function drawGrid() {
    const step = 36;
    ctx.save();
    ctx.strokeStyle = palette.accent;
    ctx.globalAlpha = 0.055;
    ctx.lineWidth = 1;

    ctx.beginPath();
    for (let x = step; x < width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = step; y < height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawRays(t) {
    const originX = width * (0.2 + pointer.x * 0.6);
    const originY = height * (0.18 + pointer.y * 0.35);
    const rayCount = 8;

    ctx.save();
    ctx.lineWidth = 1;
    for (let i = 0; i < rayCount; i++) {
      const progress = i / (rayCount - 1);
      const angle = Math.PI * 0.12 + progress * Math.PI * 0.76 + Math.sin(t * 0.008 + i) * 0.04;
      const length = Math.max(width, height) * 0.9;
      const endX = originX + Math.cos(angle) * length;
      const endY = originY + Math.sin(angle) * length;

      ctx.strokeStyle = i % 3 === 0 ? palette.accent2 : palette.accent;
      ctx.globalAlpha = 0.06 + 0.04 * Math.sin(t * 0.012 + i * 1.1);
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawConstellation(t) {
    const pointerPxX = pointer.x * width;
    const pointerPxY = pointer.y * height;

    const coords = nodes.map((n) => {
      const driftX = Math.sin(t * n.speed + n.phase) * 14;
      const driftY = Math.cos(t * n.speed * 0.9 + n.phase) * 10;
      let x = n.baseX * width + driftX;
      let y = n.baseY * height + driftY;

      if (isPointerInside) {
        const dx = pointerPxX - x;
        const dy = pointerPxY - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 170) {
          const pull = (1 - dist / 170) * 12;
          x += (dx / dist) * pull;
          y += (dy / dist) * pull;
        }
      }
      return { ...n, x, y };
    });

    const maxLinkDist = Math.min(130, Math.max(85, width * 0.24));
    ctx.save();
    ctx.lineWidth = 0.9;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const a = coords[i];
        const b = coords[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < maxLinkDist) {
          ctx.strokeStyle = a.tone === "accent2" ? palette.accent2 : palette.accent;
          ctx.globalAlpha = (1 - dist / maxLinkDist) * 0.14;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const pt of coords) {
      ctx.fillStyle = palette[pt.tone] || palette.accent;
      ctx.globalAlpha = pt.tone === "proof" ? 0.36 : 0.28;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFrame(t) {
    if (width === 0 || height === 0) return;
    ctx.clearRect(0, 0, width, height);
    drawGrid();
    drawRays(t);
    drawConstellation(t);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function shouldAnimate() {
    return isVisible && isPageVisible && !reducedMotionQuery.matches;
  }

  function tick() {
    if (!shouldAnimate()) {
      stopLoop();
      return;
    }
    time += 1;
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;
    drawFrame(time);
    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (!shouldAnimate()) {
      stopLoop();
      drawFrame(time);
      return;
    }
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  container.addEventListener("pointermove", (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    isPointerInside = true;
    pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  });

  container.addEventListener("pointerleave", () => {
    isPointerInside = false;
    pointer.targetX = 0.5;
    pointer.targetY = 0.5;
  });

  document.addEventListener("themechange", () => {
    palette = readPalette();
    drawFrame(time);
  });

  document.addEventListener("visibilitychange", () => {
    isPageVisible = !document.hidden;
    if (isPageVisible) startLoop();
    else stopLoop();
  });

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      if (reducedMotionQuery.matches) {
        stopLoop();
        drawFrame(time);
      } else {
        startLoop();
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(container);
  }

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => resize());
    ro.observe(container);
  } else {
    window.addEventListener("resize", resize);
  }

  resize();
  startLoop();
}
