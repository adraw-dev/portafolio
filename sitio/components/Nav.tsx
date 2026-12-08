"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/content";
import type { Home } from "@/lib/home";
import { LINKS } from "@/lib/home";
import Icon from "./Icon";

export default function Nav({ lang, d }: { lang: Lang; d: Home["nav"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const other: Lang = lang === "es" ? "en" : "es";
  const switchHref = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${other}`);
  const home = `/${lang}/`;

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: `${home}#sobre-mi`, label: d.about },
    { href: `${home}#proyectos`, label: d.projects },
    { href: `${home}#ia`, label: d.ai },
    { href: `${home}#metodo`, label: d.work },
    { href: `${home}#trayectoria`, label: d.path },
    { href: `${home}#contacto`, label: d.contact },
  ];

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <nav className="container" aria-label={lang === "es" ? "Principal" : "Main"}>
        <Link className="brand" href={home}>Alejandro Vélez</Link>
        <ul id="menu">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link></li>
          ))}
        </ul>
        <div className="nav-r">
          <Link className="lang" href={switchHref} hrefLang={other} lang={other} aria-label={other === "en" ? "English" : "Español"}>
            {other.toUpperCase()}
          </Link>
          <a className="btn primary" href={`mailto:${LINKS.email}`}>{d.cta}</a>
          <button className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={d.menu} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close-circle-linear" : "hamburger-menu-linear"} size={22} />
          </button>
        </div>
      </nav>
    </header>
  );
}
