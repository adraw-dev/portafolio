"use client";

import { useState } from "react";

export type GalleryItem = { src: string; alt: string; label: string; fit?: "contain" };

/** Captura grande + miniaturas para cambiarla. Todas las imágenes quedan apiladas y se cruzan con opacidad. */
export default function Gallery({ items, name, groupLabel }: { items: GalleryItem[]; name: string; groupLabel: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <div className="shot-wrap" data-shot>
        {items.map((it, i) => (
          <img
            key={it.src}
            src={it.src}
            alt={i === active ? it.alt : ""}
            aria-hidden={i === active ? undefined : true}
            className={`${i === active ? "on" : ""}${it.fit === "contain" ? " contain" : ""}`}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      {items.length > 1 && (
        <div className="thumbs" role="group" aria-label={`${groupLabel}: ${name}`}>
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              className="thumb"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <img src={it.src} alt="" loading="lazy" decoding="async" className={it.fit === "contain" ? "contain" : undefined} />
              <span className="mono">{it.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
