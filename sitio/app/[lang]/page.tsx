import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import Icon from "@/components/Icon";
import RoadTimeline from "@/components/RoadTimeline";
import Gallery, { type GalleryItem } from "@/components/Gallery";
import type { Lang } from "@/lib/content";
import { LINKS, SHOTS, home, type Project } from "@/lib/home";

function ProjectCard({ p, lang, open, featured }: { p: Project; lang: Lang; open: string; featured?: boolean }) {
  const items: GalleryItem[] = [
    { src: p.image, alt: p.imageAlt, label: lang === "es" ? "Inicio" : "Home" },
    ...(SHOTS[p.id] ?? []).map((x) => ({ src: x.src, alt: x.alt[lang], label: x.label[lang], fit: x.fit })),
  ];
  const ext = p.link?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <article className={`project${featured ? " featured" : ""}`} data-rv>
      <Gallery items={items} name={p.name} groupLabel={lang === "es" ? "Capturas" : "Screenshots"} />
      <div className="body">
        <span className="plat mono">{p.platform}</span>
        <h3><span className="pname">{p.name}</span> {p.line}</h3>
        <p>{p.body}</p>
        <ul className="tags" aria-label="Stack">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        {p.note && <p className="note">{p.note}</p>}
        <div className="links">
          {p.href && <Link className="go" href={`/${lang}/${p.href}`}>{open}<Icon name="arrow-right-up-linear" size={18} /></Link>}
          {!p.href && p.link && <a className="go" href={p.link} target="_blank" rel="noopener noreferrer">{ext}<Icon name="arrow-right-up-linear" size={18} /></a>}
          {p.repo && (
            <a className="repo" href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${lang === "es" ? "Código de" : "Source code of"} ${p.name} ${lang === "es" ? "en GitHub" : "on GitHub"}`}>
              <Icon name="github" size={18} />GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const AI_TOOLS = new Set(["Claude Code", "GitHub Copilot", "Anthropic SDK", "Vercel AI SDK", "Gemini"]);

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const h = home[lang];
  const [first, ...rest] = h.projects.items;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="spot" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy" data-intro>
            <p className="place mono" data-intro-item><Icon name="map-point-linear" size={16} />{h.hero.place}</p>
            <h1 id="hero-title" aria-label={`${h.hero.first} ${h.hero.last}`}>
              <span className="ln" aria-hidden="true"><span data-chars>{h.hero.first}</span></span>
              <span className="ln accent" aria-hidden="true"><span data-chars>{h.hero.last}</span></span>
            </h1>
            <p className="build" data-intro-item>
              <span className="sr-only">{h.hero.build} {h.hero.words.join(", ")}.</span>
              <span aria-hidden="true">{h.hero.build}{" "}
                <span className="rotor" data-rotor>
                  {h.hero.words.map((w, i) => <span key={w} className={i === 0 ? "on" : undefined}>{w}</span>)}
                </span>
              </span>
            </p>
            <p className="lede" data-intro-item>{h.hero.lede}</p>
            <div className="actions" data-intro-item>
              <a className="btn primary" href="#proyectos" data-magnetic>{h.hero.cta}<Icon name="arrow-down-linear" size={18} /></a>
              <a className="btn" href={`mailto:${LINKS.email}`} data-magnetic>{h.hero.cta2}</a>
            </div>
          </div>
          <div className="hero-photo" data-intro>
            <div className="tilt" data-tilt>
              <div className="frame">
                <img src="/alejandro-recorte.webp" alt={h.hero.photoAlt} width={820} height={768} fetchPriority="high" decoding="async" />
              </div>
            </div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((k) => (
              <span key={k} className="run">{h.hero.marquee.map((m) => <span key={m} className={AI_TOOLS.has(m) ? "ai" : undefined}>{m}</span>)}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="facts">
        <ul className="container">
          {h.facts.map((f) => (
            <li key={f.k} data-rv><b>{f.k}</b><span>{f.v}</span></li>
          ))}
        </ul>
      </div>

      <section className="section about" id="sobre-mi" aria-labelledby="t-about">
        <div className="container about-grid">
          <h2 id="t-about" data-split>{h.about.title}</h2>
          <div className="about-text">
            {h.about.p.map((t) => <p key={t} data-rv>{t}</p>)}
          </div>
          <dl className="about-facts" data-rv>
            {h.about.facts.map((f) => (<div key={f.k}><dt className="mono">{f.k}</dt><dd>{f.v}</dd></div>))}
          </dl>
        </div>
      </section>

      <section className="section" id="proyectos" aria-labelledby="t-proyectos">
        <div className="container">
          <div className="section-head">
            <h2 id="t-proyectos" data-split>{h.projects.title}</h2>
            <p data-rv>{h.projects.intro}</p>
          </div>
          <div className="projects">
            <ProjectCard p={first} lang={lang} open={h.projects.open} featured />
            {rest.map((p) => <ProjectCard key={p.id} p={p} lang={lang} open={h.projects.open} />)}
          </div>
        </div>
      </section>

      <section className="section ai-sec" id="ia" aria-labelledby="t-ia">
        <div className="container">
          <div className="section-head">
            <h2 id="t-ia" data-split>{h.ai.title}</h2>
            <p data-rv>{h.ai.intro}</p>
          </div>
          <div className="ai-role" data-rv>
            <p>{h.ai.role}</p>
            <ul className="ai-tools" aria-label={lang === "es" ? "Herramientas de IA" : "AI tools"}>
              {h.ai.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <ol className="ai-grid">
            {h.ai.items.map((it) => (
              <li key={it.k} data-rv><span className="k mono">{it.k}</span><h3>{it.h}</h3><p>{it.t}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="metodo" aria-labelledby="t-metodo">
        <div className="container">
          <div className="section-head">
            <h2 id="t-metodo" data-split>{h.work.title}</h2>
            <p data-rv>{h.work.intro}</p>
          </div>
          <ol className="steps">
            {h.work.steps.map((s) => (
              <li key={s.n} data-rv><span className="n mono">{s.n}</span><h3>{s.h}</h3><p>{s.t}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="trayectoria" aria-labelledby="t-tray">
        <div className="container">
          <div className="section-head"><h2 id="t-tray" data-split>{h.path.title}</h2></div>
          <RoadTimeline items={h.path.items} startLabel={h.path.start} endLabel={h.path.end} />
        </div>
      </section>

      <section className="section" aria-labelledby="t-stack" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head"><h2 id="t-stack" data-split>{h.stack.title}</h2></div>
          <div className="stack">
            {h.stack.groups.map((g) => (
              <div key={g.h} data-rv><h3 className="mono">{g.h}</h3><p>{g.t}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contacto" aria-labelledby="t-contacto">
        <div className="spot spot-contact" aria-hidden="true" />
        <div className="container">
          <h2 id="t-contacto" data-split>{h.contact.title}</h2>
          <p data-rv>{h.contact.text}</p>
          <div className="mail" data-rv>
            <a className="addr" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <CopyEmail email={LINKS.email} label={h.contact.copy} done={h.contact.copied} />
          </div>
          <div className="socials" data-rv>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" data-magnetic>LinkedIn<Icon name="arrow-right-up-linear" size={18} /></a>
            <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer" data-magnetic><Icon name="github" size={18} />GitHub<Icon name="arrow-right-up-linear" size={18} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
