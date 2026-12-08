"use client";

import { useEffect, useRef } from "react";

/**
 * Concepto «de las estrellas a la montaña»: un cielo fijo detrás de toda la página.
 * Arriba es noche cerrada con estrellas en paralaje. A medida que bajas, el cielo aclara hacia
 * un amanecer, las estrellas se apagan, sale el sol y al final suben las montañas por capas.
 * El avance del scroll (0 → 1) controla todo, así que subir deshace el descenso.
 * Se pausa con la pestaña oculta. Con movimiento reducido se pinta el estado del scroll sin animar.
 */

type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB, a = 1) => `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${a})`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Paleta: noche → hora azul → amanecer
const NIGHT: RGB[] = [[11, 9, 16], [11, 9, 16], [13, 10, 22]];
const BLUE: RGB[] = [[14, 11, 34], [38, 22, 74], [74, 38, 108]];
const DAWN: RGB[] = [[22, 16, 52], [92, 46, 120], [236, 128, 104]];

/** Ruido 1D suave con semilla, para crestas de montaña repetibles. */
function ridge(seed: number, n: number, rough: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const octaves = [1.2, 2.7, 6.1].map((f, i) => ({ f, a: Math.pow(rough, i), p: rnd() * Math.PI * 2 }));
  const pts: number[] = [];
  for (let i = 0; i <= n; i++) {
    const x = i / n;
    let v = 0, norm = 0;
    // ruido «ridged»: 1 - |sin| da crestas afiladas en vez de ondas
    // la primera octava da las cumbres afiladas; las demás, detalle suave
    octaves.forEach((o, i) => { const sn = Math.sin(x * Math.PI * o.f + o.p); v += (i === 0 ? 1 - Math.abs(sn) : sn * 0.5 + 0.5) * o.a; norm += o.a; });
    pts.push((v / norm) * 2 - 1);
  }
  return pts;
}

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
    // capas de montaña: de la más lejana a la más cercana
    const LAYERS = [
      { seed: 11, base: 0.36, amp: 0.13, rough: 0.38, rise: 0.30 },
      { seed: 23, base: 0.29, amp: 0.11, rough: 0.36, rise: 0.42 },
      { seed: 37, base: 0.21, amp: 0.09, rough: 0.34, rise: 0.56 },
      { seed: 51, base: 0.12, amp: 0.06, rough: 0.32, rise: 0.72 },
    ].map((l) => ({ ...l, pts: ridge(l.seed * 7919, 180, l.rough) }));
    let w = 0, h = 0, raf = 0, last = 0;
    let scroll = 0, sm = 0, target = 0, prog = 0;
    // tramos ligados a secciones (no al % de la página), para que la entrada sea larga y suave
    let dawnT = 0, dawnP = 0, landT = 0, landP = 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = 3000 + Math.random() * 5000;

    const measure = () => {
      scroll = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      target = max > 0 ? clamp(scroll / max) : 0;
      const at = (sel: string, fallback: number) => {
        const el = document.querySelector<HTMLElement>(sel);
        return el ? el.getBoundingClientRect().top + scroll : fallback;
      };
      const end = Math.max(1, max);
      // amanecer: desde que Trayectoria entra en pantalla hasta el final
      const d0 = Math.min(end - 1, at("#trayectoria", end * 0.6) - innerHeight);
      dawnT = clamp((scroll - d0) / (end - d0));
      // montañas: empiezan ~1,5 pantallas antes del contacto y terminan al final
      const l0 = Math.min(end - 1, at("#contacto", end * 0.85) - innerHeight * 1.5);
      landT = clamp((scroll - l0) / (end - l0));
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 5200);
      stars = Array.from({ length: n }, (_, i) => {
        const layer = i % 3;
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

    const glow = (cx: number, cy: number, rad: number, c: RGB, alpha: number) => {
      if (alpha <= 0.002) return;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, css(c, alpha)); g.addColorStop(0.5, css(c, alpha * 0.35)); g.addColorStop(1, css(c, 0));
      ctx.fillStyle = g; ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    };

    const draw = (t: number) => {
      const p = prog;
      const blue = smooth(0.3, 0.82, p);          // noche → hora azul
      const dawn = smooth(0.05, 1, dawnP);         // hora azul → amanecer, a lo largo de las últimas secciones
      const land = smooth(0, 1, landP);            // subida de las montañas, larga y con aceleración suave
      const m = Math.max(w, h);

      // 1) cielo
      const stops = [0, 1, 2].map((i) => mix(mix(NIGHT[i], BLUE[i], blue), DAWN[i], dawn));
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, css(stops[0])); sky.addColorStop(0.55, css(stops[1])); sky.addColorStop(1, css(stops[2]));
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

      // 2) nebulosas (se disuelven con el amanecer)
      const neb = 1 - dawn * 0.8;
      glow(w * (0.85 - 0.6 * p) + px * 30, h * (0.25 + 0.3 * Math.sin(p * Math.PI)) + py * 20, m * 0.55, [124, 77, 255], (0.11 + 0.04 * Math.sin(p * 6.28)) * neb);
      glow(w * (0.12 + 0.6 * p) - px * 20, h * (0.8 - 0.5 * p) - py * 15, m * 0.45, [70, 110, 255], 0.07 * neb);

      // 3) estrellas (se apagan al aclarar)
      const starFade = 1 - dawn * 0.85 - blue * 0.1;
      for (const s of stars) {
        const flick = reduced ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 * s.tw + s.ph);
        let y = (s.y - sm * s.speed) % h; if (y < 0) y += h;
        const x = s.x + px * s.speed * 60;
        const a = s.a * flick * starFade * (1 - land * smooth(0.45, 1, y / h) * 0.9);
        if (a <= 0.01) continue;
        ctx.fillStyle = `hsla(${s.hue}, 90%, 88%, ${a})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.glint) {
          const len = s.r * 5 * flick;
          ctx.strokeStyle = `hsla(${s.hue}, 100%, 92%, ${0.5 * flick * starFade})`; ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
        }
      }

      // 4) estrella fugaz (solo de noche)
      if (shoot && starFade > 0.3) {
        const n = Math.hypot(shoot.vx, shoot.vy), tail = 110;
        const ex = shoot.x - (shoot.vx / n) * tail, ey = shoot.y - (shoot.vy / n) * tail;
        const g = ctx.createLinearGradient(shoot.x, shoot.y, ex, ey);
        g.addColorStop(0, `rgba(236, 228, 255, ${Math.min(1, shoot.life * 2) * 0.85 * starFade})`); g.addColorStop(1, "rgba(180, 150, 255, 0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(ex, ey); ctx.stroke();
      }

      if (land <= 0.001 && dawn <= 0.001) return;

      // 5) sol que sale detrás de las montañas
      // en pantallas altas (celular) las montañas ocupan menos alto y se ven menos cumbres
      const vs = Math.min(1, (w / h) * 1.25), span = Math.min(1, w / 1300) * 0.7 + 0.3;
      const horizon = h - h * (LAYERS[0].base + LAYERS[0].amp * 0.3) * vs;
      const sunX = w * (w < 700 ? 0.7 : 0.74) + px * 12;
      const rise = smooth(0.1, 1, land) * 0.6 + smooth(0, 1, dawn) * 0.4;
      const sunY = horizon + h * 0.2 - rise * h * 0.22;
      const sunA = smooth(0.15, 0.95, dawn) * smooth(0.05, 0.55, land);
      glow(sunX, sunY, m * 0.6, [255, 150, 110], 0.38 * Math.pow(dawn, 1.4));
      glow(sunX, sunY, m * 0.22, [255, 196, 150], 0.55 * sunA);
      if (sunA > 0.01) {
        ctx.fillStyle = `rgba(255, 228, 196, ${0.9 * sunA})`;
        ctx.beginPath(); ctx.arc(sunX, sunY, Math.max(18, m * 0.035), 0, Math.PI * 2); ctx.fill();
      }

      // 6) montañas por capas: las lejanas toman el color del cielo, las cercanas casi negras
      const far: RGB = mix([44, 30, 84], [150, 82, 128], dawn);
      const near: RGB = [10, 8, 15];
      LAYERS.forEach((L, i) => {
        const k = i / (LAYERS.length - 1);
        const li = smooth(k * 0.25, 0.75 + k * 0.25, land); // escalonado: primero las lejanas
        if (li <= 0.001) return;
        const offset = (1 - li) * h * L.rise; // las cercanas suben más (paralaje)
        const col = mix(far, near, Math.pow(k, 0.8));
        ctx.globalAlpha = smooth(0, 0.45, li);
        const shiftX = px * (6 + i * 10);
        ctx.fillStyle = css(col);
        ctx.beginPath();
        ctx.moveTo(-20, h + 2);
        const N = L.pts.length - 1;
        for (let j = 0; j <= N; j++) {
          const x = (j / N) * (w + 40) - 20 + shiftX;
          const v = L.pts[Math.min(N, Math.round(j * span))];
          const y = h - h * (L.base + L.amp * v) * vs + offset;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w + 20, h + 2); ctx.closePath(); ctx.fill();
        // bruma entre capas
        if (i < LAYERS.length - 1) {
          const top = h - h * (L.base + L.amp) * vs + offset;
          const mist = ctx.createLinearGradient(0, top, 0, h);
          mist.addColorStop(0, css(mix(stops[2], [255, 170, 140], dawn * 0.4), 0));
          mist.addColorStop(1, css(mix(stops[1], [255, 170, 140], dawn * 0.3), 0.14 * (1 - k)));
          ctx.fillStyle = mist; ctx.fillRect(0, top, w, h - top);
        }
        ctx.globalAlpha = 1;
      });
    };

    const loop = (t: number) => {
      const dt = last ? Math.min(t - last, 50) : 16; last = t;
      sm += (scroll - sm) * 0.12;
      prog += (target - prog) * 0.06;
      dawnP += (dawnT - dawnP) * 0.05;
      landP += (landT - landP) * 0.05;
      px += (tx - px) * 0.04; py += (ty - py) * 0.04;
      if (shoot) {
        shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt; shoot.life -= dt / 1100;
        if (shoot.life <= 0) { shoot = null; nextShoot = 6000 + Math.random() * 8000; }
      } else if ((nextShoot -= dt) <= 0) {
        shoot = { x: w * (0.35 + Math.random() * 0.6), y: h * Math.random() * 0.45, vx: -(0.55 + Math.random() * 0.3), vy: 0.22 + Math.random() * 0.12, life: 1 };
      }
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    sm = scroll; prog = target; dawnP = dawnT; landP = landT;
    draw(0);

    const onScroll = () => { measure(); if (reduced) { sm = 0; prog = target; dawnP = dawnT; landP = landT; draw(0); } };
    const onResize = () => { resize(); if (reduced) { prog = target; dawnP = dawnT; landP = landT; draw(0); } };
    const onMove = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };
    const onVis = () => (document.hidden ? stop() : start());
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    if (!reduced) {
      if (fine) addEventListener("pointermove", onMove, { passive: true });
      start();
    }
    return () => {
      stop(); ro.disconnect();
      removeEventListener("scroll", onScroll); removeEventListener("resize", onResize); removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
