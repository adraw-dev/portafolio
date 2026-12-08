import type { Lang } from "./content";

export const LINKS = {
  email: "alejandrovelez74@gmail.com",
  linkedin: "https://www.linkedin.com/in/alejandro-velez-ortiz/",
  github: "https://github.com/adraw-dev",
};

const IMG = {
  nido: "Landing de Nido: el título «La casa de los dos, en una sola línea» junto a un mapa de metro con las líneas de cada persona.",
  shaddai: "Inicio del sitio de Shaddai: «Procuramos por el sabor de un buen café» con tazas de café y botón para cotizar por WhatsApp.",
  sunnycast: "Menú de SunnyCast para elegir el gato, con vista previa en vivo del gato sobre un teclado RGB.",
  prebelia: "Chat de PrebelIA: «¿En qué te ayudo hoy?» con caja de pregunta y temas de Gestión Humana.",
  menelik: "Portada del portafolio de Menelik Puerta Herrera con fotos flotando sobre un paisaje de páramo con niebla.",
};

/** Capturas extra de cada proyecto. `fit: "contain"` para pantallas de celular (no se recortan). */
export type Shot = { src: string; alt: { es: string; en: string }; label: { es: string; en: string }; fit?: "contain" };
const s = (src: string, es: string, en: string, les: string, len: string, fit?: "contain"): Shot => ({ src, alt: { es, en }, label: { es: les, en: len }, fit });
export const SHOTS: Record<string, Shot[]> = {
  nido: [
    s("/proyectos/nido/tablet.webp", "Nido en tablet: riel lateral de navegación y la pantalla Hoy con el mapa de tareas de cada persona.", "Nido on a tablet: side navigation rail and the Today screen with each person's task map.", "Tablet", "Tablet"),
    s("/proyectos/nido/hoy.webp", "Pantalla Hoy de Nido: tareas de Alejo, de Sol y compartidas como líneas de metro, hábitos y gasto del mes.", "Nido's Today screen: Alejo's, Sol's and shared tasks as metro lines, habits and the month's spending.", "Hoy", "Today", "contain"),
    s("/proyectos/nido/dinero.webp", "Pantalla Dinero de Nido: libre del período, ingresos, gastos, ahorro y movimientos por día.", "Nido's Money screen: free this period, income, spending, savings and transactions by day.", "Dinero", "Money", "contain"),
    s("/proyectos/nido/habitos.webp", "Pantalla Hábitos de Nido con anillos de progreso por hábito.", "Nido's Habits screen with a progress ring per habit.", "Hábitos", "Habits", "contain"),
    s("/proyectos/nido/garaje.webp", "Pantalla Garaje de Nido: moto y carro con kilometraje, gasto del año y próximo mantenimiento.", "Nido's Garage screen: motorbike and car with mileage, yearly spend and next service.", "Garaje", "Garage", "contain"),
  ],
  shaddai: [
    s("/proyectos/shaddai/categoria.webp", "Categoría Café del catálogo de Shaddai con filtros por línea y tarjetas de producto.", "Shaddai's Coffee category with line filters and product cards.", "Categoría", "Category"),
    s("/proyectos/shaddai/producto.webp", "Ficha de producto de Shaddai: Cappuccino Vainilla con precio y botón para cotizar por WhatsApp.", "Shaddai product page: Vanilla Cappuccino with price and a WhatsApp quote button.", "Producto", "Product"),
    s("/proyectos/shaddai/movil.webp", "Inicio de Shaddai en celular.", "Shaddai's home page on a phone.", "Celular", "Mobile", "contain"),
  ],
  sunnycast: [
    s("/proyectos/sunnycast/accesorios.webp", "Menú de accesorios de SunnyCast: sombreros para el gato con vista previa.", "SunnyCast accessories menu: hats for the cat with a live preview.", "Accesorios", "Accessories"),
    s("/proyectos/sunnycast/teclado.webp", "El gato de SunnyCast en 3D sobre un teclado con luces RGB.", "SunnyCast's 3D cat on an RGB-lit keyboard.", "Gato 3D", "3D cat", "contain"),
    s("/proyectos/sunnycast/obs.webp", "Ajustes de OBS en SunnyCast: servidor local, puerto y URL de la fuente de navegador.", "SunnyCast OBS settings: local server, port and browser source URL.", "OBS", "OBS"),
  ],
  prebelia: [
    s("/proyectos/prebelia/respuesta.webp", "PrebelIA respondiendo una pregunta sobre vacaciones, con temas sugeridos debajo.", "PrebelIA answering a question about vacation days, with suggested topics below.", "Respuesta", "Answer"),
    s("/proyectos/prebelia/admin.webp", "Administración de Gestión Humana en PrebelIA: lista de preguntas que el asistente sabe responder, por categoría.", "PrebelIA's HR admin: the list of questions the assistant can answer, by category.", "Administración", "Admin"),
  ],
  menelik: [
    s("/proyectos/menelik/trabajo.webp", "Sección de trabajos del portafolio de Menelik: «Del celeste a la noche» en tipografía editorial.", "Menelik's work section: «Del celeste a la noche» in editorial type.", "Trabajos", "Work"),
    s("/proyectos/menelik/pueblo.webp", "Serie «Pueblo» del portafolio de Menelik: balcones y calles de un pueblo antioqueño.", "Menelik's «Pueblo» series: balconies and streets of an Antioquian town.", "Serie", "Series"),
  ],
};

export type Project = {
  id: string;
  name: string;
  platform: string;
  line: string;
  body: string;
  stack: string[];
  hue: number;
  href?: string;
  note?: string;
  image: string;
  imageAlt: string;
  link?: string;
  /** Repositorio público del proyecto. */
  repo?: string;
};

export type Home = {
  nav: { projects: string; about: string; ai: string; work: string; path: string; contact: string; cta: string; skip: string; menu: string };
  hero: { first: string; last: string; build: string; words: string[]; lede: string; cta: string; cta2: string; place: string; photoAlt: string; marquee: string[] };
  facts: { k: string; v: string }[];
  about: { title: string; p: string[]; facts: { k: string; v: string }[] };
  ai: { title: string; intro: string; role: string; tools: string[]; items: { k: string; h: string; t: string }[] };
  projects: { title: string; intro: string; open: string; items: Project[] };
  work: { title: string; intro: string; steps: { n: string; h: string; t: string }[] };
  path: { title: string; start: string; end: string; items: { time: string; org: string; role: string }[] };
  stack: { title: string; groups: { h: string; t: string }[] };
  contact: { title: string; text: string; copy: string; copied: string };
  footer: string;
};

export const home: Record<Lang, Home> = {
  es: {
    nav: { projects: "Proyectos", about: "Sobre mí", ai: "IA", work: "Cómo trabajo", path: "Trayectoria", contact: "Contacto", cta: "Escríbeme", skip: "Saltar al contenido", menu: "Menú" },
    hero: {
      first: "Alejandro",
      last: "Vélez",
      build: "Construyo",
      words: ["herramientas con IA", "apps móviles", "sitios web", "design systems", "apps de escritorio"],
      lede: "Desarrollador AI-First en Medellín. Trabajo con Claude Code, GitHub Copilot y specs para diseñar y construir apps, sitios y herramientas con IA, con un sistema detrás que les permite crecer sin romperse.",
      cta: "Ver proyectos",
      cta2: "Escríbeme",
      place: "Medellín, Colombia",
      photoAlt: "Alejandro Vélez sentado en una silla, con sudadera negra, sobre fondo oscuro.",
      marquee: ["Claude Code", "GitHub Copilot", "Anthropic SDK", "Vercel AI SDK", "Gemini", "React", "Next.js", "TypeScript", "Expo", "React Native", "Supabase", "Electron", "Three.js", "Astro", "GSAP", "n8n", "Qdrant"],
    },
    facts: [
      { k: "Desde 2016", v: "construyendo software" },
      { k: "AI-First", v: "Claude Code, Copilot y specs" },
      { k: "Hoy", v: "AI-First Development en Sistecrédito" },
    ],
    about: {
      title: "Quién soy",
      p: [
        "Soy Alejandro Vélez Ortiz, ingeniero frontend senior en Medellín. Escribo software desde 2016: empecé en el SENA, pasé por PHP en CEERE, hice frontend para Luegopago.com con Quality Code y desde 2022 estoy en Sistecrédito como AI-First Development Solutions Engineer.",
        "Mi trabajo une tres cosas: design systems y tokens que mantienen la interfaz coherente, arquitectura frontend que aguanta el crecimiento y la IA como parte del proceso de ingeniería. Además construyo productos propios, como Nido y SunnyCast, de punta a punta.",
      ],
      facts: [
        { k: "Base", v: "Medellín, Colombia" },
        { k: "En el oficio", v: "Desde 2016" },
        { k: "Hoy", v: "AI-First Development Solutions Engineer · Sistecrédito" },
        { k: "Especialidad", v: "React · TypeScript · Next.js · Design systems" },
        { k: "Formación reciente", v: "Spec Driven Development · Claude Code" },
      ],
    },
    ai: {
      title: "IA en todo el proceso",
      intro: "La IA no es un extra en mi trabajo: está en cómo especifico, cómo programo, cómo reviso y en lo que construyo. Siempre con criterio humano al final.",
      role: "Las herramientas con las que trabajo cada día:",
      tools: ["Claude Code", "GitHub Copilot", "Skills", "CLAUDE.md", "Anthropic SDK", "Vercel AI SDK", "Gemini"],
      items: [
        { k: "Spec", h: "Specs antes que prompts", t: "Escribo qué se construye, para quién y cómo se valida antes de pedirle código a un modelo. La spec es el contrato con la IA." },
        { k: "Claude Code", h: "Agentes con contexto", t: "Claude Code con skills propias y un CLAUDE.md con las reglas del proyecto: la IA arranca sabiendo cómo trabajamos. Menos tiempo de arranque y menos retrabajo." },
        { k: "Copilot", h: "Copilot en el editor", t: "GitHub Copilot para el trabajo del día a día dentro del editor; las piezas grandes las conduzco con specs y Claude Code." },
        { k: "Producto", h: "IA dentro del producto", t: "Nido lee capturas bancarias con Claude Haiku y valida cada salida con Zod. Claves solo en el servidor y el modelo más barato que alcanza." },
      ],
    },
    projects: {
      title: "Proyectos",
      intro: "Cinco productos distintos a propósito: cada uno resolvió un problema real, en una plataforma diferente.",
      open: "Leer el caso",
      items: [
        {
          id: "nido", repo: "https://github.com/adraw-dev/nido", name: "Nido", platform: "App Android · 2026",
          line: "La casa de los dos, en una sola línea.",
          body: "Una pareja organiza tareas, hábitos, finanzas y vehículos en tiempo real. Lee capturas bancarias con IA para no registrar gastos a mano.",
          stack: ["Expo", "React Native", "Supabase", "Claude Haiku"], hue: 268, href: "casos/nido/", image: "/proyectos/nido.webp", imageAlt: IMG.nido,
        },
        {
          id: "shaddai", repo: "https://github.com/adraw-dev/shaddai-web", name: "Shaddai Colombia", platform: "Sitio web · cliente",
          line: "Un catálogo que convierte en cotizaciones.",
          body: "Sitio 100 % estático para un distribuidor de insumos de café en Medellín: 78 productos desde Strapi y cotización directa por WhatsApp.",
          stack: ["Next.js", "Tailwind", "Strapi 5"], hue: 30, image: "/proyectos/shaddai.webp", imageAlt: IMG.shaddai,
        },
        {
          id: "sunny", repo: "https://github.com/adraw-dev/SunnyCast", name: "SunnyCast", platform: "App de escritorio · Windows",
          line: "Un gato que escribe contigo.",
          body: "Una mascota que pulsa la misma tecla que el usuario y aparece en OBS con fondo transparente. Electron con procesos aislados y modo privacidad.",
          stack: ["Electron", "Three.js", "uiohook-napi"], hue: 210, image: "/proyectos/sunnycast.webp", imageAlt: IMG.sunnycast,
          note: "Los estilos 2D y 3D usan el motor KuroCat (MIT).",
        },
        {
          id: "prebel", repo: "https://github.com/adraw-dev/prebelia-plus", name: "PrebelIA", platform: "Asistente con IA · hackathon",
          line: "Gestión Humana por WhatsApp y web.",
          body: "Asistente que responde 110 preguntas oficiales en 14 temas. Hecho en equipo para el hackathon Estud-IA; mi parte fue el frontend y el sitio.",
          stack: ["Cloudflare Pages", "Supabase", "n8n", "Qdrant"], hue: 160, image: "/proyectos/prebelia.webp", imageAlt: IMG.prebelia, link: "https://prebelia.pages.dev/",
        },
        {
          id: "menelik", repo: "https://github.com/adraw-dev/menelik-porfolio", name: "Menelik Puerta", platform: "Sitio web · portafolio de fotografía",
          line: "Del celeste a la noche, contado con el scroll.",
          body: "Portafolio bilingüe de una fotógrafa y realizadora audiovisual: el color del fondo cambia a medida que avanzas por las fotos, en cinco colecciones con su propia puesta en escena.",
          stack: ["Astro", "GSAP", "sharp"], hue: 205, image: "/proyectos/menelik.webp", imageAlt: IMG.menelik,
        },
      ],
    },
    work: {
      title: "Cómo trabajo",
      intro: "Un método sencillo que se repite en cada proyecto.",
      steps: [
        { n: "01", h: "Primero el producto", t: "Usuarios, criterio de éxito y decisiones por escrito antes de dibujar pantallas." },
        { n: "02", h: "IA como herramienta de ingeniería", t: "La spec guía a Claude Code y a Copilot; yo reviso cada cambio antes de que llegue al producto." },
        { n: "03", h: "Revisión con criterio", t: "Salidas validadas con Zod, claves solo en el servidor y el modelo más barato que alcanza. Accesibilidad por defecto." },
      ],
    },
    path: {
      title: "Trayectoria",
      start: "Salida · 2016",
      end: "Hoy",
      items: [
        { time: "2022 — hoy", org: "Sistecrédito", role: "AI-First Development Solutions Engineer" },
        { time: "2020 — 2022", org: "Quality Code", role: "Frontend Developer · cliente: Luegopago.com" },
        { time: "2018 — 2019", org: "CEERE", role: "PHP Developer" },
        { time: "2016 — 2017", org: "SENA", role: "Junior Developer" },
      ],
    },
    stack: {
      title: "Con qué construyo",
      groups: [
        { h: "IA", t: "Claude Code, GitHub Copilot, Anthropic SDK, Vercel AI SDK, Gemini, salidas estructuradas" },
        { h: "Web", t: "React, Next.js, TypeScript, Astro, Tailwind, GSAP" },
        { h: "Mobile y escritorio", t: "Expo, React Native, Electron, Three.js" },
        { h: "Datos y backend", t: "Supabase, NestJS, Strapi, n8n, Qdrant, Zod" },
      ],
    },
    contact: { title: "¿Construimos algo?", text: "Si tienes un producto, un equipo o una idea donde pueda aportar, escríbeme. Respondo personalmente.", copy: "Copiar correo", copied: "Copiado" },
    footer: "Medellín, Colombia",
  },
  en: {
    nav: { projects: "Projects", about: "About", ai: "AI", work: "How I work", path: "Experience", contact: "Contact", cta: "Get in touch", skip: "Skip to content", menu: "Menu" },
    hero: {
      first: "Alejandro",
      last: "Vélez",
      build: "I build",
      words: ["AI tools", "mobile apps", "websites", "design systems", "desktop apps"],
      lede: "AI-First developer in Medellín, Colombia. I work with Claude Code, GitHub Copilot and specs to design and build apps, websites and AI tools, with a system behind them that lets them grow without breaking.",
      cta: "See projects",
      cta2: "Get in touch",
      place: "Medellín, Colombia",
      photoAlt: "Alejandro Vélez sitting in a chair, wearing a black hoodie, on a dark background.",
      marquee: ["Claude Code", "GitHub Copilot", "Anthropic SDK", "Vercel AI SDK", "Gemini", "React", "Next.js", "TypeScript", "Expo", "React Native", "Supabase", "Electron", "Three.js", "Astro", "GSAP", "n8n", "Qdrant"],
    },
    facts: [
      { k: "Since 2016", v: "building software" },
      { k: "AI-First", v: "Claude Code, Copilot and specs" },
      { k: "Today", v: "AI-First Development at Sistecrédito" },
    ],
    about: {
      title: "About me",
      p: [
        "I'm Alejandro Vélez Ortiz, a senior frontend engineer in Medellín, Colombia. I've been writing software since 2016: I started at SENA, moved through PHP at CEERE, did frontend for Luegopago.com with Quality Code, and since 2022 I've been at Sistecrédito as an AI-First Development Solutions Engineer.",
        "My work brings three things together: design systems and tokens that keep an interface consistent, frontend architecture that holds up as it grows, and AI as part of the engineering process. I also build my own products, like Nido and SunnyCast, end to end.",
      ],
      facts: [
        { k: "Based in", v: "Medellín, Colombia" },
        { k: "In the craft", v: "Since 2016" },
        { k: "Today", v: "AI-First Development Solutions Engineer · Sistecrédito" },
        { k: "Focus", v: "React · TypeScript · Next.js · Design systems" },
        { k: "Recent training", v: "Spec Driven Development · Claude Code" },
      ],
    },
    ai: {
      title: "AI across the whole process",
      intro: "AI isn't an add-on in my work: it's in how I specify, how I code, how I review and in what I build. Always with human judgment at the end.",
      role: "The tools I work with every day:",
      tools: ["Claude Code", "GitHub Copilot", "Skills", "CLAUDE.md", "Anthropic SDK", "Vercel AI SDK", "Gemini"],
      items: [
        { k: "Spec", h: "Specs before prompts", t: "I write what gets built, for whom and how it's validated before asking a model for code. The spec is the contract with the AI." },
        { k: "Claude Code", h: "Agents with context", t: "Claude Code with my own skills and a CLAUDE.md holding the project's rules: the AI starts out knowing how we work. Less startup time and less rework." },
        { k: "Copilot", h: "Copilot in the editor", t: "GitHub Copilot for day-to-day work inside the editor; the bigger pieces I drive with specs and Claude Code." },
        { k: "Product", h: "AI inside the product", t: "Nido reads bank screenshots with Claude Haiku and validates every output with Zod. Keys stay on the server, and the cheapest model that does the job." },
      ],
    },
    projects: {
      title: "Projects",
      intro: "Five products that are different on purpose: each one solved a real problem, on a different platform.",
      open: "Read the case",
      items: [
        {
          id: "nido", repo: "https://github.com/adraw-dev/nido", name: "Nido", platform: "Android app · 2026",
          line: "The home of two, in a single line.",
          body: "A couple organizes chores, habits, finances and vehicles in real time. It reads bank screenshots with AI so expenses don't have to be typed.",
          stack: ["Expo", "React Native", "Supabase", "Claude Haiku"], hue: 268, href: "casos/nido/", image: "/proyectos/nido.webp", imageAlt: IMG.nido,
        },
        {
          id: "shaddai", repo: "https://github.com/adraw-dev/shaddai-web", name: "Shaddai Colombia", platform: "Website · client",
          line: "A catalog that turns into quotes.",
          body: "A fully static site for a coffee supplies distributor in Medellín: 78 products from Strapi and direct quotes over WhatsApp.",
          stack: ["Next.js", "Tailwind", "Strapi 5"], hue: 30, image: "/proyectos/shaddai.webp", imageAlt: IMG.shaddai,
        },
        {
          id: "sunny", repo: "https://github.com/adraw-dev/SunnyCast", name: "SunnyCast", platform: "Desktop app · Windows",
          line: "A cat that types with you.",
          body: "A pet that presses the same key as the user and appears in OBS on a transparent background. Electron with isolated processes and a privacy mode.",
          stack: ["Electron", "Three.js", "uiohook-napi"], hue: 210, image: "/proyectos/sunnycast.webp", imageAlt: IMG.sunnycast,
          note: "The 2D and 3D styles use the KuroCat engine (MIT).",
        },
        {
          id: "prebel", repo: "https://github.com/adraw-dev/prebelia-plus", name: "PrebelIA", platform: "AI assistant · hackathon",
          line: "HR support over WhatsApp and web.",
          body: "An assistant that answers 110 official questions across 14 topics. Built as a team for the Estud-IA hackathon; my part was the frontend and the site.",
          stack: ["Cloudflare Pages", "Supabase", "n8n", "Qdrant"], hue: 160, image: "/proyectos/prebelia.webp", imageAlt: IMG.prebelia, link: "https://prebelia.pages.dev/",
        },
        {
          id: "menelik", repo: "https://github.com/adraw-dev/menelik-porfolio", name: "Menelik Puerta", platform: "Website · photography portfolio",
          line: "From sky blue to night, told through scroll.",
          body: "A bilingual portfolio for a photographer and filmmaker: the background color shifts as you move through the photos, across five collections with their own staging.",
          stack: ["Astro", "GSAP", "sharp"], hue: 205, image: "/proyectos/menelik.webp", imageAlt: IMG.menelik,
        },
      ],
    },
    work: {
      title: "How I work",
      intro: "A simple method I repeat on every project.",
      steps: [
        { n: "01", h: "Product first", t: "Users, success criteria and written decisions before drawing screens." },
        { n: "02", h: "AI as an engineering tool", t: "The spec guides Claude Code and Copilot; I review every change before it reaches the product." },
        { n: "03", h: "Review with judgment", t: "Outputs validated with Zod, keys only on the server and the cheapest model that is enough. Accessible by default." },
      ],
    },
    path: {
      title: "Experience",
      start: "Start · 2016",
      end: "Today",
      items: [
        { time: "2022 — now", org: "Sistecrédito", role: "AI-First Development Solutions Engineer" },
        { time: "2020 — 2022", org: "Quality Code", role: "Frontend Developer · client: Luegopago.com" },
        { time: "2018 — 2019", org: "CEERE", role: "PHP Developer" },
        { time: "2016 — 2017", org: "SENA", role: "Junior Developer" },
      ],
    },
    stack: {
      title: "What I build with",
      groups: [
        { h: "AI", t: "Claude Code, GitHub Copilot, Anthropic SDK, Vercel AI SDK, Gemini, structured outputs" },
        { h: "Web", t: "React, Next.js, TypeScript, Astro, Tailwind, GSAP" },
        { h: "Mobile and desktop", t: "Expo, React Native, Electron, Three.js" },
        { h: "Data and backend", t: "Supabase, NestJS, Strapi, n8n, Qdrant, Zod" },
      ],
    },
    contact: { title: "Shall we build something?", text: "If you have a product, a team or an idea where I can help, write to me. I reply personally.", copy: "Copy email", copied: "Copied" },
    footer: "Medellín, Colombia",
  },
};
