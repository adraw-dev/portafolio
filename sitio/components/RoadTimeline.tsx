"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Item = { time: string; org: string; role: string };

/**
 * Trayectoria como una carretera que baja en curvas. Las paradas se alternan a cada lado.
 * Al hacer scroll, la línea de avance recorre la carretera, un punto luminoso va al frente
 * y cada parada se enciende cuando el punto pasa. La lista es HTML normal: sin JS se lee igual.
 */
export default function RoadTimeline({ items, startLabel, endLabel }: { items: Item[]; startLabel: string; endLabel: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = wrap.current;
    if (!root) return;
    const svg = root.querySelector<SVGSVGElement>("svg")!;
    const road = svg.querySelector<SVGPathElement>(".road-base")!;
    const edge = svg.querySelector<SVGPathElement>(".road-edge")!;
    const dash = svg.querySelector<SVGPathElement>(".road-dash")!;
    const lit = svg.querySelector<SVGPathElement>(".road-lit")!;
    const car = svg.querySelector<SVGGElement>(".road-car")!;
    const stops = Array.from(root.querySelectorAll<HTMLLIElement>("li.stop"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let st: ScrollTrigger | null = null;
    let fractions: number[] = [];
    let len = 0;

    const build = () => {
      const W = root.clientWidth, H = root.clientHeight;
      const narrow = W < 760;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", String(W)); svg.setAttribute("height", String(H));
      const pts: [number, number][] = [[narrow ? 28 : W / 2, 0]];
      stops.forEach((li, i) => {
        const y = li.offsetTop + li.offsetHeight / 2;
        // la carretera pasa por el lado contrario a la tarjeta
        const x = narrow ? (i % 2 ? 40 : 18) : li.classList.contains("left") ? W * 0.6 : W * 0.4;
        pts.push([x, y]);
      });
      pts.push([narrow ? 28 : W / 2, H]);
      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const dy = (y1 - y0) * 0.55;
        d += ` C ${x0} ${y0 + dy}, ${x1} ${y1 - dy}, ${x1} ${y1}`;
      }
      [road, edge, dash, lit].forEach((p) => p.setAttribute("d", d));
      len = lit.getTotalLength();
      lit.style.strokeDasharray = `${len}`;
      // fracción del recorrido donde queda cada parada (la más cercana en vertical)
      fractions = pts.slice(1, -1).map(([, y]) => {
        let lo = 0, hi = len;
        for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2; if (lit.getPointAtLength(mid).y < y) lo = mid; else hi = mid; }
        return lo / len;
      });
    };

    const paint = (p: number) => {
      lit.style.strokeDashoffset = `${len * (1 - p)}`;
      const pt = lit.getPointAtLength(len * p);
      const ahead = lit.getPointAtLength(Math.min(len, len * p + 2));
      const ang = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      car.setAttribute("transform", `translate(${pt.x} ${pt.y}) rotate(${ang})`);
      stops.forEach((li, i) => li.classList.toggle("reached", p >= fractions[i] - 0.01));
    };

    build();
    if (reduced) { paint(1); } else {
      paint(0);
      st = ScrollTrigger.create({
        trigger: root, start: "top 65%", end: "bottom 55%", scrub: 0.6,
        onUpdate: (s) => paint(s.progress),
      });
    }
    root.classList.add("road-ready");
    const ro = new ResizeObserver(() => { build(); paint(st ? st.progress : 1); ScrollTrigger.refresh(); });
    ro.observe(root);
    return () => { ro.disconnect(); st?.kill(); };
  }, []);

  const ordered = [...items].reverse(); // del pasado al presente: bajar es avanzar en el tiempo
  return (
    <div className="road" ref={wrap}>
      <svg className="road-svg" aria-hidden="true">
        <path className="road-edge" />
        <path className="road-base" />
        <path className="road-dash" />
        <path className="road-lit" />
        <g className="road-car"><circle r="11" className="halo" /><circle r="5.5" className="core" /></g>
      </svg>
      <p className="road-flag start mono" aria-hidden="true">{startLabel}</p>
      <ol>
        {ordered.map((it, i) => (
          <li key={it.org} className={`stop ${i % 2 ? "right" : "left"}`}>
            <span className="pin" aria-hidden="true" />
            <time className="mono">{it.time}</time>
            <b>{it.org}</b>
            <span className="role">{it.role}</span>
          </li>
        ))}
      </ol>
      <p className="road-flag end mono" aria-hidden="true">{endLabel}</p>
    </div>
  );
}
