"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; hue: number; trail: boolean };

/**
 * Pó mágico: partículas douradas flutuando + rastro de brilho no cursor/toque.
 * Desenhado num canvas fixo que não bloqueia cliques.
 */
export default function MagicDust({ ambient = 46, trail = true }: { ambient?: number; trail?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const parts: P[] = [];
    const spawnAmbient = (initial = false): P => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -(0.12 + Math.random() * 0.35),
      life: 0,
      max: 600 + Math.random() * 700,
      size: 0.8 + Math.random() * 2.2,
      hue: Math.random() < 0.75 ? 45 : 330,
      trail: false,
    });
    if (!reduce) for (let i = 0; i < ambient; i++) parts.push(spawnAmbient(true));

    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (!trail || reduce) return;
      const now = performance.now();
      if (now - last < 16) return;
      last = now;
      for (let i = 0; i < 2; i++) {
        parts.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 0.3 + Math.random() * 1.1,
          life: 0,
          max: 40 + Math.random() * 40,
          size: 1.5 + Math.random() * 3.2,
          hue: Math.random() < 0.7 ? 45 : 330,
          trail: true,
        });
      }
    };
    window.addEventListener("pointermove", onMove);

    const star = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.2);
      ctx.quadraticCurveTo(x, y, x + r * 2.2, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.2);
      ctx.quadraticCurveTo(x, y, x - r * 2.2, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.2);
      ctx.fill();
    };

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        p.x += p.vx + (p.trail ? 0 : Math.sin((p.life + i * 40) / 60) * 0.15);
        p.y += p.vy;
        if (p.trail) p.vy *= 0.97;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -20) {
          if (p.trail) parts.splice(i, 1);
          else parts[i] = spawnAmbient();
          continue;
        }
        const twinkle = p.trail ? 1 - t : Math.sin(t * Math.PI) * (0.55 + 0.45 * Math.sin(p.life / 9 + i));
        const light = p.hue === 45 ? "75%" : "82%";
        ctx.fillStyle = `hsla(${p.hue}, 95%, ${light}, ${Math.max(0, twinkle)})`;
        ctx.shadowColor = `hsla(${p.hue}, 100%, 70%, ${Math.max(0, twinkle)})`;
        ctx.shadowBlur = p.size * 4;
        if (p.size > 2.4) star(p.x, p.y, p.size * (p.trail ? 1 - t * 0.6 : 1));
        else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [ambient, trail]);

  return <canvas ref={ref} className="magic-dust" aria-hidden="true" />;
}
