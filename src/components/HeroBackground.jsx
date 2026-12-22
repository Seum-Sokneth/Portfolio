import { useEffect, useRef } from "react";

function HeroBackground({ isDark = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let nodes = [];
    let particles = [];

    const seedScene = () => {
      nodes = [];
      const nodeCount = width < 768 ? 16 : 28;
      for (let i = 0; i < nodeCount; i += 1) {
        const leftSide = i % 2 === 0;
        const x = leftSide
          ? Math.random() * (width * 0.36)
          : width - Math.random() * (width * 0.36);
        const y = height * (0.24 + Math.random() * 0.56);
        nodes.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.18,
          r: 1.6 + Math.random() * 2.2,
          hue: i % 3 === 0 ? "cyan" : "purple",
          side: leftSide ? "left" : "right",
        });
      }

      particles = [];
      const particleCount = width < 768 ? 22 : 44;
      for (let i = 0; i < particleCount; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + Math.random() * 1.5,
          vy: -0.08 - Math.random() * 0.16,
          alpha: 0.18 + Math.random() * 0.45,
          hue: i % 2 === 0 ? "cyan" : "purple",
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene();
    };

    const drawRibbon = (t, side, baseFreq, amp, yOffset, dotRows, alphaScale) => {
      const startX = side === "left" ? -20 : width * 0.56;
      const endX = side === "left" ? width * 0.48 : width + 20;
      const span = endX - startX;
      const steps = width < 768 ? 38 : 64;

      // Primary glowing curve
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const p = i / steps;
        const x = startX + p * span;
        const fade = side === "left" ? Math.sin(p * Math.PI * 0.92) : Math.sin((1 - p) * Math.PI * 0.92);
        const y =
          height * yOffset +
          Math.sin(p * Math.PI * baseFreq + t * 0.9 + (side === "left" ? 0 : 1.7)) * amp * fade +
          Math.cos(p * Math.PI * 1.4 - t * 0.6) * (amp * 0.25) * fade;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createLinearGradient(startX, 0, endX, 0);
      if (isDark) {
        grad.addColorStop(0, `rgba(45, 212, 191, ${0.05 * alphaScale})`);
        grad.addColorStop(0.45, `rgba(56, 189, 248, ${0.58 * alphaScale})`);
        grad.addColorStop(0.85, `rgba(139, 92, 246, ${0.52 * alphaScale})`);
        grad.addColorStop(1, `rgba(139, 92, 246, ${0.02 * alphaScale})`);
      } else {
        grad.addColorStop(0, `rgba(15, 157, 122, ${0.04 * alphaScale})`);
        grad.addColorStop(0.5, `rgba(56, 189, 248, ${0.32 * alphaScale})`);
        grad.addColorStop(1, `rgba(139, 92, 246, ${0.04 * alphaScale})`);
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Dotted wave mesh rows
      for (let row = 0; row < dotRows; row += 1) {
        const rowShift = (row - (dotRows - 1) / 2) * 9.5;
        const rowAlpha = (1 - Math.abs(row - (dotRows - 1) / 2) / (dotRows * 0.65)) * alphaScale;
        for (let i = 0; i <= steps; i += 1) {
          const p = i / steps;
          const x = startX + p * span;
          const fade = side === "left" ? 1 - p * 0.85 : p * 0.85 + 0.15;
          const wave =
            Math.sin(p * Math.PI * baseFreq + t * 0.9 + row * 0.12 + (side === "left" ? 0 : 1.7)) *
            (amp * 0.9) *
            fade;
          const y = height * yOffset + wave + rowShift;

          ctx.fillStyle =
            p < 0.5
              ? `rgba(45, 212, 191, ${(isDark ? 0.36 : 0.22) * rowAlpha * fade})`
              : `rgba(167, 139, 250, ${(isDark ? 0.34 : 0.2) * rowAlpha * fade})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawFrame = (timeMs) => {
      const t = timeMs * 0.00055;
      ctx.clearRect(0, 0, width, height);

      // Ambient dotted wave ribbons on both sides
      drawRibbon(t, "left", 2.2, 68, 0.58, 7, 1);
      drawRibbon(t + 1.4, "left", 1.7, 52, 0.66, 4, 0.72);
      drawRibbon(t + 0.6, "right", 2.1, 70, 0.46, 7, 1);
      drawRibbon(t + 2.1, "right", 1.6, 48, 0.56, 4, 0.72);

      // Constellation network nodes + connecting lines
      const maxDist = width < 768 ? 110 : 145;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.side === "left") {
            if (a.x < 10 || a.x > width * 0.38) a.vx *= -1;
          } else if (a.x < width * 0.62 || a.x > width - 10) {
            a.vx *= -1;
          }
          if (a.y < height * 0.2 || a.y > height * 0.84) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          if (a.side !== b.side) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDark ? 0.26 : 0.16);
            ctx.strokeStyle =
              a.hue === "cyan"
                ? `rgba(56, 189, 248, ${lineAlpha})`
                : `rgba(167, 139, 250, ${lineAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Glowing node core
        const glowRadius = a.r * 3.8;
        const glow = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, glowRadius);
        if (a.hue === "cyan") {
          glow.addColorStop(0, isDark ? "rgba(103, 232, 249, 0.85)" : "rgba(14, 165, 233, 0.5)");
          glow.addColorStop(1, "rgba(56, 189, 248, 0)");
        } else {
          glow.addColorStop(0, isDark ? "rgba(192, 132, 252, 0.8)" : "rgba(139, 92, 246, 0.45)");
          glow.addColorStop(1, "rgba(139, 92, 246, 0)");
        }
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(a.x, a.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = a.hue === "cyan" ? "#a5f3fc" : "#ddd6fe";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating ambient particles
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!reducedMotion) {
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }
        ctx.fillStyle =
          p.hue === "cyan"
            ? `rgba(103, 232, 249, ${p.alpha * (isDark ? 0.55 : 0.3)})`
            : `rgba(192, 132, 252, ${p.alpha * (isDark ? 0.5 : 0.25)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame(0);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div className="hero-bg-layer" aria-hidden="true">
      <div className="hero-bg-grid" />
      <div className="hero-bg-glow hero-bg-glow-left" />
      <div className="hero-bg-glow hero-bg-glow-right" />
      <canvas ref={canvasRef} className="hero-bg-canvas" />
    </div>
  );
}

export default HeroBackground;
