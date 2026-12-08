"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo de toda la página: un cielo fijo detrás del contenido.
 * - Tres capas de estrellas que se desplazan a distinta velocidad al bajar (paralaje) y titilan.
 * - Dos nebulosas violeta/azul muy suaves cuya posición e intensidad siguen el avance del scroll.
 * - Estrellas fugaces ocasionales.
 * Se pausa con la pestaña oculta. Con movimiento reducido se pinta quieto.
 */
export default function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

    type Star = { x: number; y: number; r: number; a: number; tw: number; ph: number; speed: number; hue: number; glint: boolean };
    let stars: Star[] = [];
    let w = 0, h = 0, raf = 0, last = 0;
    let scroll = 0, smooth = 0, progress = 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = 3000 + Math.random() * 5000;

    const measure = () => {
      scroll = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress = max > 0 ? Math.min(1, Math.max(0, scroll / max)) : 0;
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 5200);
      stars = Array.from({ length: n }, (_, i) => {
        const layer = i % 3; // 0 lejos · 1 medio · 2 cerca
        const big = layer === 2 && Math.random() < 0.12;
        return {
          x: Math.random() * w, y: Math.random() * h,
          r: [0.45, 0.75, 1.05][layer] + Math.random() * 0.45 + (big ? 0.5 : 0),
          a: [0.35, 0.5, 0.7][layer] + Math.random() * 0.25,
          tw: 0.4 + Math.random() * 1.4, ph: Math.random() * Math.PI * 2,
          speed: [0.04, 0.12, 0.26][layer],
          hue: Math.random() < 0.6 ? 255 + Math.random() * 25 : 225 + Math.random() * 15,
          glint: big,
        };
      });
      measure();
    };

    const nebula = (cx: number, cy: number, rad: number, rgb: string, alpha: number) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
      g.addColorStop(0.5, `rgba(${rgb}, ${alpha * 0.35})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const p = progress;
      const m = Math.max(w, h);
      // Nebulosas: cruzan la pantalla mientras avanzas por la página.
      nebula(w * (0.85 - 0.7 * p) + px * 30, h * (0.25 + 0.45 * Math.sin(p * Math.PI)) + py * 20, m * 0.55, "124, 77, 255", 0.11 + 0.05 * Math.sin(p * Math.PI * 2));
      nebula(w * (0.1 + 0.75 * p) - px * 20, h * (0.85 - 0.6 * p) - py * 15, m * 0.45, "70, 110, 255", 0.06 + 0.04 * Math.cos(p * Math.PI * 3));
      nebula(w * 0.5, h * (1.1 - p * 0.5), m * 0.35, "196, 120, 255", 0.05 * p);

      for (const s of stars) {
        const flick = reduced ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 * s.tw + s.ph);
        let y = (s.y - smooth * s.speed) % h; if (y < 0) y += h;
        const x = s.x + px * s.speed * 60;
        const a = s.a * flick;
        ctx.fillStyle = `hsla(${s.hue}, 90%, 88%, ${a})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.glint) {
          const len = s.r * 5 * flick;
          ctx.strokeStyle = `hsla(${s.hue}, 100%, 92%, ${0.5 * flick})`; ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
        }
      }

      if (shoot) {
        const n = Math.hypot(shoot.vx, shoot.vy), tail = 110;
        const ex = shoot.x - (shoot.vx / n) * tail, ey = shoot.y - (shoot.vy / n) * tail;
        const g = ctx.createLinearGradient(shoot.x, shoot.y, ex, ey);
        g.addColorStop(0, `rgba(236, 228, 255, ${Math.min(1, shoot.life * 2) * 0.85})`); g.addColorStop(1, "rgba(180, 150, 255, 0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(ex, ey); ctx.stroke();
      }
    };

    const loop = (t: number) => {
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      smooth += (scroll - smooth) * 0.12;
      px += (tx - px) * 0.04; py += (ty - py) * 0.04;
      if (shoot) {
        shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt; shoot.life -= dt / 1100;
        if (shoot.life <= 0) { shoot = null; nextShoot = 6000 + Math.random() * 8000; }
      } else if ((nextShoot -= dt) <= 0) {
        shoot = { x: w * (0.35 + Math.random() * 0.6), y: h * Math.random() * 0.5, vx: -(0.55 + Math.random() * 0.3), vy: 0.22 + Math.random() * 0.12, life: 1 };
      }
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    smooth = scroll;
    draw(0);

    const onScroll = () => { measure(); if (reduced) { smooth = 0; draw(0); } };
    const onResize = () => { resize(); if (reduced) draw(0); };
    const onMove = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };
    const onVis = () => (document.hidden ? stop() : start());
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    if (!reduced) {
      if (fine) addEventListener("pointermove", onMove, { passive: true });
      start();
    }
    return () => {
      stop();
      removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
