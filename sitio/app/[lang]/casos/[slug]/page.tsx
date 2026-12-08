import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { LANGS, dict, type Lang } from "@/lib/content";
import { LINKS } from "@/lib/home";

const SLUGS = ["nido"];

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return { title: "Nido", description: dict[lang].nido.tag };
}

function Diagram({ alt, lang }: { alt: string; lang: Lang }) {
  const es = lang === "es";
  return (
    <svg className="diag" viewBox="0 0 900 250" role="img" aria-label={alt}>
      <rect x="10" y="20" width="210" height="70" /><text x="30" y="52">App Expo</text><text className="sub" x="30" y="72">React Native · Router</text>
      <rect x="270" y="20" width="200" height="70" /><text x="290" y="52">TanStack Query</text><text className="sub" x="290" y="72">{es ? "caché persistida" : "persisted cache"}</text>
      <rect className="hl" x="520" y="20" width="270" height="70" /><text x="540" y="52">Supabase</text><text className="sub" x="540" y="72">Postgres · RLS · Realtime</text>
      <path d="M220 55H270" /><path d="M470 55H520" />
      <rect x="10" y="150" width="170" height="70" /><text x="30" y="182">{es ? "Captura" : "Screenshot"}</text><text className="sub" x="30" y="202">{es ? "no se guarda" : "not stored"}</text>
      <rect className="hl" x="230" y="150" width="190" height="70" /><text x="250" y="182">Edge Function</text><text className="sub" x="250" y="202">leer-captura</text>
      <rect x="470" y="150" width="160" height="70" /><text x="490" y="182">Claude Haiku</text><text className="sub" x="490" y="202">{es ? "transcribe" : "transcribes"}</text>
      <rect x="680" y="150" width="210" height="70" /><text x="700" y="182">Zod + parse.ts</text><text className="sub" x="700" y="202">{es ? "aquí vive la lógica" : "logic lives here"}</text>
      <path d="M180 185H230" /><path d="M420 185H470" /><path d="M630 185H680" /><path d="M95 150V90" />
    </svg>
  );
}

export default async function Caso({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const lang = (await params).lang as Lang;
  const d = dict[lang];
  const c = d.nido;
  return (
    <article className="case container">
      <Link className="back" href={`/${lang}/#proyectos`}><Icon name="arrow-right-linear" size={18} />{d.nav.back.replace("← ", "")}</Link>
      <header>
        <h1 data-split>{c.title}</h1>
        <p className="tagline" data-rv>{c.tag}</p>
      </header>
      <dl className="meta" data-rv>
        {c.meta.map((m) => (<div key={m.k}><dt className="mono">{m.k}</dt><dd>{m.v}</dd></div>))}
      </dl>

      <div className="case-body">
        <section className="case-sec">
          <h2 data-split>{c.problem.h}</h2>
          <div>{c.problem.p.map((t) => <p key={t} data-rv>{t}</p>)}</div>
        </section>

        <section className="case-sec wide">
          <h2 data-split>{c.decisions.h}</h2>
          <table data-rv>
            <thead><tr><th>{c.decisions.head[0]}</th><th>{c.decisions.head[1]}</th></tr></thead>
            <tbody>{c.decisions.rows.map(([a, b]) => (<tr key={a}><td>{a}</td><td>{b}</td></tr>))}</tbody>
          </table>
        </section>

        <section className="case-sec wide">
          <h2 data-split>{c.arch.h}</h2>
          <p data-rv>{c.arch.p}</p>
          <div data-rv><Diagram alt={c.arch.alt} lang={lang} /></div>
        </section>

        <section className="case-sec">
          <h2 data-split>{c.ai.h}</h2>
          <div>{c.ai.p.map((t) => <p key={t} data-rv>{t}</p>)}</div>
        </section>

        <section className="case-sec">
          <h2 data-split>{c.design.h}</h2>
          <p data-rv>{c.design.p}</p>
        </section>

        <section className="case-sec wide">
          <h2 data-split>{c.built.h}</h2>
          <figure className="wide-shot" data-rv>
            <img src={c.built.wide.src} alt={c.built.wide.alt} width={1600} height={1112} loading="lazy" decoding="async" />
            <figcaption>{c.built.wide.cap}</figcaption>
          </figure>
          <div className="phones">
            {c.built.shots.map((s) => (
              <figure className="phone" key={s.src} data-rv>
                <img src={s.src} alt={s.alt} width={600} height={1298} loading="lazy" decoding="async" />
                <figcaption>{s.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="pend mono">{c.built.note}</p>
        </section>

        <section className="case-sec">
          <h2 data-split>{c.result.h}</h2>
          <p data-rv>{c.result.p}</p>
        </section>

        <section className="case-sec">
          <h2 data-split>{c.redo.h}</h2>
          <p data-rv>{c.redo.p}<br /><span className="pend mono">{c.redo.pending}</span></p>
        </section>
      </div>

      <div className="case-next">
        <a className="btn primary" href={LINKS.github} target="_blank" rel="noopener noreferrer">{c.more.code}<Icon name="arrow-right-up-linear" size={18} /></a>
        <Link className="btn" href={`/${lang}/#proyectos`}>{d.nav.back.replace("← ", "")}</Link>
      </div>
    </article>
  );
}
