"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Parte un título en palabras enmascaradas. El nombre accesible se conserva en aria-label. */
function split(el: HTMLElement) {
  const text = el.textContent ?? "";
  el.dataset.orig = text;
  el.setAttribute("aria-label", text);
  el.innerHTML = text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => `<span class="w" aria-hidden="true"><span>${w.replace(/</g, "&lt;")}</span></span>`)
    .join(" ");
  return Array.from(el.querySelectorAll<HTMLElement>(".w > span"));
}
/** Parte en letras (solo dentro de un contenedor que ya es aria-hidden). */
function splitChars(el: HTMLElement) {
  const text = el.textContent ?? "";
  el.dataset.orig = text;
  el.innerHTML = Array.from(text).map((c) => `<span class="ch">${c === " " ? "&nbsp;" : c.replace(/</g, "&lt;")}</span>`).join("");
  return Array.from(el.querySelectorAll<HTMLElement>(".ch"));
}
function unsplit(el: HTMLElement) {
  if (el.dataset.orig !== undefined) {
    el.textContent = el.dataset.orig;
    if (el.hasAttribute("data-split")) el.removeAttribute("aria-label");
    delete el.dataset.orig;
  }
}

/**
 * Sistema de movimiento: Lenis (único motor de scroll suave) + GSAP ScrollTrigger.
 * Hero: nombre letra a letra, foto que se descubre, palabras que rotan, foco violeta y foto que se inclina con el puntero.
 * Con prefers-reduced-motion no se inicia nada y todo queda en su estado final.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { root.classList.remove("js-motion"); return; }
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const splitEls = gsap.utils.toArray<HTMLElement>("[data-split]");
    const charEls = gsap.utils.toArray<HTMLElement>("[data-chars]");
    const off: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, type: K, fn: (e: WindowEventMap[K]) => void) => {
      t.addEventListener(type, fn as EventListener, { passive: true });
      off.push(() => t.removeEventListener(type, fn as EventListener));
    };

    const ctx = gsap.context(() => {
      // 1) Intro del hero
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        gsap.set("[data-intro]", { autoAlpha: 1 });
        const chars = charEls.flatMap(splitChars);
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".hero-photo .frame", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.6 }, 0)
          .from(".hero-photo img", { scale: 1.18, duration: 2.2 }, 0)
          .from(".spot", { autoAlpha: 0, duration: 2, ease: "power2.out" }, 0.2)
          .from(chars, { yPercent: 115, rotate: 8, duration: 1.1, stagger: 0.035 }, 0.2)
          .from(".hero [data-intro-item]", { y: 18, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75)
          .from(".marquee", { autoAlpha: 0, duration: 1.2, ease: "power2.out" }, 1);

        // 2) Palabras que rotan: "Construyo … apps móviles / sitios web / …"
        const words = gsap.utils.toArray<HTMLElement>("[data-rotor] > span");
        if (words.length > 1) {
          gsap.set(words, { y: 0, yPercent: (i) => (i === 0 ? 0 : 110) });
          const cycle = gsap.timeline({ repeat: -1, delay: 2.2 });
          words.forEach((w, i) => {
            const next = words[(i + 1) % words.length];
            cycle
              .to(w, { yPercent: -110, duration: 0.7, ease: "expo.inOut" }, `+=1.9`)
              .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", immediateRender: false }, "<");
          });
          // pausa cuando el hero no se ve
          ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onToggle: (s) => (s.isActive ? cycle.play() : cycle.pause()) });
        }

        // 3) Puntero: foco violeta que lo sigue, foto que se inclina un poco. Solo con ratón.
        if (finePointer) {
          const spot = { x: 72, y: 38 };
          const paint = () => { hero.style.setProperty("--sx", `${spot.x}%`); hero.style.setProperty("--sy", `${spot.y}%`); };
          const sx = gsap.quickTo(spot, "x", { duration: 1.2, ease: "power3.out", onUpdate: paint });
          const sy = gsap.quickTo(spot, "y", { duration: 1.2, ease: "power3.out", onUpdate: paint });
          const frame = document.querySelector<HTMLElement>(".tilt .frame");
          const rx = frame ? gsap.quickTo(frame, "rotationX", { duration: 0.9, ease: "power3.out" }) : null;
          const ry = frame ? gsap.quickTo(frame, "rotationY", { duration: 0.9, ease: "power3.out" }) : null;
          const reset = () => { sx(72); sy(38); rx?.(0); ry?.(0); };
          on(hero, "pointermove", (e) => {
            const r = hero.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
            sx(45 + px * 45); sy(20 + py * 40);
            rx?.((0.5 - py) * 6); ry?.((px - 0.5) * 8);
          });
          on(hero, "pointerleave", reset);
          on(window, "blur", reset);
        }

        // Paralaje sutil: la foto se queda atrás al bajar.
        gsap.to(".hero-photo img", {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }

      // 4) Botones magnéticos (solo ratón)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((b) => {
          const mx = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3.out" });
          const my = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3.out" });
          on(b, "pointermove", (e) => {
            const r = b.getBoundingClientRect();
            mx((e.clientX - r.left - r.width / 2) * 0.22); my((e.clientY - r.top - r.height / 2) * 0.3);
          });
          on(b, "pointerleave", () => { mx(0); my(0); });
        });
      }

      // 5) Títulos de sección: palabra a palabra, una sola vez.
      splitEls.forEach((el) => {
        gsap.from(split(el), {
          yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // 6) Bloques: entran escalonados según su posición entre hermanos.
      gsap.utils.toArray<HTMLElement>("[data-rv]").forEach((el) => {
        const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        gsap.fromTo(el, { autoAlpha: 0, y: 32 }, {
          autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", delay: Math.min(i, 4) * 0.08,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // 7) Capturas de proyectos: se descubren desde abajo y se asientan.
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: "inset(18% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out" })
          .fromTo(el.querySelector("img"), { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "expo.out", clearProps: "scale,transform" }, 0);
      });
    });

    root.classList.add("motion-ready");
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      off.forEach((f) => f());
      ctx.revert();
      splitEls.forEach(unsplit);
      charEls.forEach(unsplit);
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.remove("motion-ready");
    };
  }, [pathname]);

  return null;
}
