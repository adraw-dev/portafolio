export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

export type Planet = {
  id: string;
  name: string;
  kind: string;
  text: string;
  size: number;
  hi: string;
  lo: string;
  angle: number;
  ring: number;
  href?: string;
};

export type Dict = {
  htmlLang: string;
  nav: { projects: string; work: string; path: string; contact: string; inspect: string; themes: string; back: string };
  hero: {
    first: string;
    last: string;
    lede: string;
    cta: string;
    cv: string;
    counter: string;
    pick: string;
    pickHint: string;
    photo: string;
    openCase: string;
  };
  planets: Planet[];
  work: { title: string; steps: { n: string; t: string }[]; note: string };
  path: { title: string; items: { time: string; org: string; role: string }[] };
  stack: { title: string; groups: { h: string; t: string }[] };
  contact: { title: string; text: string; email: string };
  nido: {
    title: string;
    tag: string;
    meta: { k: string; v: string }[];
    problem: { h: string; p: string[] };
    decisions: { h: string; head: [string, string]; rows: [string, string][] };
    arch: { h: string; p: string; alt: string };
    ai: { h: string; p: string[] };
    design: { h: string; p: string };
    built: { h: string; shots: { src: string; cap: string; alt: string }[]; wide: { src: string; cap: string; alt: string }; note: string };
    result: { h: string; p: string };
    redo: { h: string; p: string; pending: string };
    more: { h: string; code: string };
  };
};

const planetsBase = (t: Record<string, { name: string; kind: string; text: string }>): Planet[] => [
  { id: "nido", ...t.nido, size: 72, hi: "#F8C8EE", lo: "#8B5CF6", angle: 0, ring: 1, href: "casos/nido/" },
  { id: "shaddai", ...t.shaddai, size: 58, hi: "#FFE0A3", lo: "#C2410C", angle: 1.256, ring: 1 },
  { id: "sunny", ...t.sunny, size: 62, hi: "#BDEFFF", lo: "#2563EB", angle: 2.513, ring: 0.62 },
  { id: "prebel", ...t.prebel, size: 56, hi: "#C9F5E1", lo: "#0F766E", angle: 3.77, ring: 1 },
  { id: "sistema", ...t.sistema, size: 54, hi: "#EDE9FB", lo: "#7C5CE0", angle: 5.026, ring: 0.62 },
];

export const dict: Record<Lang, Dict> = {
  es: {
    htmlLang: "es",
    nav: { projects: "Proyectos", work: "Cómo trabajo", path: "Trayectoria", contact: "Contacto", inspect: "Inspección", themes: "Tema de color", back: "← Todos los proyectos" },
    hero: {
      first: "Alejandro",
      last: "Vélez",
      lede: "De Medellín. Hago apps, sitios, herramientas de escritorio y cosas con IA, y me gusta que todo tenga un sistema detrás.",
      cta: "Ver proyectos",
      cv: "Descargar CV",
      counter: "5 proyectos · 4 plataformas",
      pick: "Elige un mundo",
      pickHint: "Cada uno es distinto a propósito. Toca uno para ver de qué va.",
      photo: "tu foto va aquí",
      openCase: "Leer el caso",
    },
    planets: planetsBase({
      nido: { name: "Nido", kind: "Android", text: "Una pareja organiza tareas, hábitos, finanzas y vehículos en tiempo real. Con lectura de capturas bancarias por IA." },
      shaddai: { name: "Shaddai", kind: "Web", text: "Sitio estático de un distribuidor de insumos de café en Medellín, con catálogo desde Strapi." },
      sunny: { name: "SunnyCast", kind: "Escritorio", text: "Un gato que escribe contigo y aparece en OBS con fondo transparente." },
      prebel: { name: "PrebelIA", kind: "IA", text: "Asistente de Gestión Humana por WhatsApp y web, hecho en equipo para un hackathon. Aquí: el frontend y el sitio." },
      sistema: { name: "Este sitio", kind: "Design system", text: "El portafolio como mini sistema de diseño: tokens, componentes y Storybook. En construcción." },
    }),
    work: {
      title: "Cómo trabajo",
      steps: [
        { n: "Spec", t: "Primero el producto: usuarios, criterio de éxito y decisiones por escrito, antes de las pantallas." },
        { n: "Agente", t: "Claude Code con skills y un CLAUDE.md que le da el contexto del proyecto. Ahorra tiempo de arranque y retrabajo." },
        { n: "Revisión", t: "Salidas validadas con Zod, claves solo en el servidor y el modelo barato cuando basta. Yo decido; el agente ejecuta." },
      ],
      note: "Todo con accesibilidad por defecto: teclado, contraste y prefers-reduced-motion.",
    },
    path: {
      title: "De dónde vengo",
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
        { h: "Web", t: "React, Next.js, TypeScript, Astro, Tailwind, GSAP" },
        { h: "Mobile y escritorio", t: "Expo, React Native, Electron, Three.js" },
        { h: "Datos y backend", t: "Supabase, NestJS, Strapi, n8n, Qdrant, Zod" },
        { h: "IA", t: "Anthropic SDK, Vercel AI SDK, Gemini, salidas estructuradas" },
        { h: "Calidad", t: "Storybook, Vitest, Playwright, ESLint" },
      ],
    },
    contact: { title: "Hablemos", text: "Si algo de aquí te sirve para tu equipo o tu proyecto, escríbeme.", email: "tu correo aquí" },
    nido: {
      title: "Nido",
      tag: "La casa de los dos, en una sola línea.",
      meta: [
        { k: "Qué es", v: "App Android para organizar la casa en pareja" },
        { k: "Rol", v: "Diseño y desarrollo, proyecto propio" },
        { k: "Periodo", v: "Nov – dic 2026" },
        { k: "Estado", v: "Uso privado" },
        { k: "Stack", v: "Expo 58, React Native, Supabase, TanStack Query, Claude Haiku" },
      ],
      problem: {
        h: "El problema",
        p: [
          "Una pareja coordina la casa con mensajes sueltos: quién hace qué, cuánto se gastó, cuándo toca el seguro del carro. Todo vive en el chat y se pierde.",
          "Nido junta tareas, hábitos, finanzas y vehículos en tiempo real. La pantalla Hoy tiene forma de mapa de metro: cada persona es una línea de color y lo pendiente son las estaciones.",
        ],
      },
      decisions: {
        h: "Decisiones",
        head: ["Decisión", "Por qué"],
        rows: [
          ["Carpeta por dominio, src/features/<dominio>, con la misma forma en cada módulo", "Sumar módulos sin reinventar la estructura"],
          ["Supabase con RLS y Realtime", "Datos compartidos y seguros entre los dos"],
          ['TanStack Query con caché persistida; "no es offline-first"', "Ser honesto sobre el alcance"],
          ["La base guarda solo hechos; rachas y saldos se calculan en el cliente", "Una sola fuente de verdad"],
          ["Montos numeric(14,2) en COP, zona America/Bogota, recurrencias RRULE", "Corrección en dinero y fechas"],
          ["Barra inferior en celular, riel lateral desde 600 dp", "Layout adaptable sin duplicar pantallas"],
        ],
      },
      arch: {
        h: "Arquitectura",
        p: "Dos caminos: el de los datos de la casa y el de la lectura de capturas con IA.",
        alt: "Diagrama: la app Expo usa TanStack Query con caché persistida y habla con Supabase (Postgres con RLS, Realtime). La captura bancaria va a una Edge Function que llama a Claude Haiku, valida con Zod y parse.ts.",
      },
      ai: {
        h: "IA donde aporta",
        p: [
          "Registrar un gasto a mano es lo que la gente deja de hacer. La Edge Function leer-captura recibe la captura de un banco y Claude Haiku la transcribe con salida estructurada.",
          "El modelo solo transcribe; la lógica vive en parse.ts y todo se valida con Zod. La imagen no se guarda y el costo por captura está documentado. Se usó el modelo más barato que alcanza.",
        ],
      },
      design: {
        h: "Diseño",
        p: "Identidad propia sobre Material 3. Comparé tres direcciones visuales con mocks: metro, baldosa y canon. La pantalla Hoy sigue la idea del metro. Las animaciones usan Reanimated y respetan «quitar animaciones» del sistema.",
      },
      built: { h: "Lo construido", shots: [
        { src: "/proyectos/nido/hoy.webp", cap: "Hoy: las tareas de cada uno como líneas de metro que se juntan en lo compartido.", alt: "Pantalla Hoy de Nido con las tareas de Alejo, de Sol y compartidas como líneas de metro." },
        { src: "/proyectos/nido/dinero.webp", cap: "Dinero: libre del período, hogar y personal por separado.", alt: "Pantalla Dinero de Nido con ingresos, gastos, ahorro y movimientos por día." },
        { src: "/proyectos/nido/importar.webp", cap: "Importar del banco: la captura se lee con IA y no se guarda.", alt: "Pantalla Importar del banco de Nido con el botón Elegir capturas." },
        { src: "/proyectos/nido/garaje.webp", cap: "Garaje: kilometraje, gasto del año y próximo mantenimiento.", alt: "Pantalla Garaje de Nido con una moto y un carro." },
        { src: "/proyectos/nido/hoy-oscuro.webp", cap: "Tema oscuro, con los mismos colores por persona.", alt: "Pantalla Hoy de Nido en tema oscuro." },
        { src: "/proyectos/nido/habitos.webp", cap: "Hábitos con meta diaria o semanal y racha.", alt: "Pantalla Hábitos de Nido con anillos de progreso." },
      ], wide: { src: "/proyectos/nido/tablet.webp", cap: "En tablet y web la barra de abajo pasa a un riel lateral.", alt: "Nido en tablet con riel lateral de navegación y la pantalla Hoy." }, note: "Capturas con datos de demostración." },
      result: {
        h: "Resultado",
        p: "Producto personal en uso privado, sin métricas de adopción. Lo que sí queda es un producto completo de punta a punta: modelo de datos, API, UI, IA y documentación, hecho en poco más de un mes con 17 commits.",
      },
      redo: { h: "Qué haría distinto", p: "Aquí va tu reflexión real: qué cambiarías si lo empezaras hoy.", pending: "pendiente: lo escribe Alejandro" },
      more: { h: "Más", code: "Código en GitHub" },
    },
  },
  en: {
    htmlLang: "en",
    nav: { projects: "Projects", work: "How I work", path: "Path", contact: "Contact", inspect: "Inspect", themes: "Color theme", back: "← All projects" },
    hero: {
      first: "Alejandro",
      last: "Vélez",
      lede: "From Medellín, Colombia. I make apps, websites, desktop tools and AI things, and I like everything to have a system behind it.",
      cta: "See projects",
      cv: "Download CV",
      counter: "5 projects · 4 platforms",
      pick: "Pick a world",
      pickHint: "Each one is different on purpose. Tap one to see what it is.",
      photo: "your photo goes here",
      openCase: "Read the case",
    },
    planets: planetsBase({
      nido: { name: "Nido", kind: "Android", text: "A couple organizes chores, habits, finances and vehicles in real time. It reads bank screenshots with AI." },
      shaddai: { name: "Shaddai", kind: "Web", text: "Static site for a coffee supplies distributor in Medellín, with a catalog served from Strapi." },
      sunny: { name: "SunnyCast", kind: "Desktop", text: "A cat that types with you and shows up in OBS on a transparent background." },
      prebel: { name: "PrebelIA", kind: "AI", text: "An HR assistant over WhatsApp and web, built as a team for a hackathon. My part: the frontend and the site." },
      sistema: { name: "This site", kind: "Design system", text: "The portfolio as a mini design system: tokens, components and Storybook. Work in progress." },
    }),
    work: {
      title: "How I work",
      steps: [
        { n: "Spec", t: "Product first: users, success criteria and written decisions before screens." },
        { n: "Agent", t: "Claude Code with skills and a CLAUDE.md that gives it the project context. It saves startup time and rework." },
        { n: "Review", t: "Outputs validated with Zod, keys only on the server, and the cheaper model when it is enough. I decide; the agent executes." },
      ],
      note: "Accessibility by default: keyboard, contrast and prefers-reduced-motion.",
    },
    path: {
      title: "Where I come from",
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
        { h: "Web", t: "React, Next.js, TypeScript, Astro, Tailwind, GSAP" },
        { h: "Mobile and desktop", t: "Expo, React Native, Electron, Three.js" },
        { h: "Data and backend", t: "Supabase, NestJS, Strapi, n8n, Qdrant, Zod" },
        { h: "AI", t: "Anthropic SDK, Vercel AI SDK, Gemini, structured outputs" },
        { h: "Quality", t: "Storybook, Vitest, Playwright, ESLint" },
      ],
    },
    contact: { title: "Let's talk", text: "If anything here is useful for your team or project, write to me.", email: "your email here" },
    nido: {
      title: "Nido",
      tag: "The home of two, in a single line.",
      meta: [
        { k: "What it is", v: "Android app for running a home as a couple" },
        { k: "Role", v: "Design and development, own project" },
        { k: "Period", v: "Nov – Dec 2026" },
        { k: "Status", v: "Private use" },
        { k: "Stack", v: "Expo 58, React Native, Supabase, TanStack Query, Claude Haiku" },
      ],
      problem: {
        h: "The problem",
        p: [
          "A couple coordinates the house through scattered messages: who does what, how much was spent, when the car insurance is due. Everything lives in the chat and gets lost.",
          "Nido brings chores, habits, finances and vehicles together in real time. The Today screen looks like a metro map: each person is a colored line and what is pending are the stations.",
        ],
      },
      decisions: {
        h: "Decisions",
        head: ["Decision", "Why"],
        rows: [
          ["Folder per domain, src/features/<domain>, same shape in every module", "Add modules without reinventing the structure"],
          ["Supabase with RLS and Realtime", "Shared, secure data between the two"],
          ['TanStack Query with persisted cache; "not offline-first"', "Be honest about the scope"],
          ["The database stores facts only; streaks and balances are computed on the client", "A single source of truth"],
          ["Amounts as numeric(14,2) in COP, America/Bogota zone, RRULE recurrences", "Correct money and dates"],
          ["Bottom bar on phones, side rail from 600 dp", "Adaptive layout without duplicating screens"],
        ],
      },
      arch: {
        h: "Architecture",
        p: "Two paths: the household data path and the AI screenshot-reading path.",
        alt: "Diagram: the Expo app uses TanStack Query with persisted cache and talks to Supabase (Postgres with RLS, Realtime). The bank screenshot goes to an Edge Function that calls Claude Haiku and validates with Zod and parse.ts.",
      },
      ai: {
        h: "AI where it helps",
        p: [
          "Typing an expense by hand is what people stop doing. The leer-captura Edge Function receives a bank screenshot and Claude Haiku transcribes it with structured output.",
          "The model only transcribes; the logic lives in parse.ts and everything is validated with Zod. The image is not stored and the cost per screenshot is documented. The cheapest model that is enough was used.",
        ],
      },
      design: {
        h: "Design",
        p: "Own identity on top of Material 3. I compared three visual directions with mocks: metro, tile and canon. The Today screen follows the metro idea. Animations use Reanimated and respect the system's reduce-motion setting.",
      },
      built: { h: "What was built", shots: [
        { src: "/proyectos/nido/hoy.webp", cap: "Today: each person's tasks as metro lines that merge into what's shared.", alt: "Nido's Today screen with Alejo's, Sol's and shared tasks as metro lines." },
        { src: "/proyectos/nido/dinero.webp", cap: "Money: free this period, household and personal kept apart.", alt: "Nido's Money screen with income, spending, savings and transactions by day." },
        { src: "/proyectos/nido/importar.webp", cap: "Bank import: the screenshot is read with AI and never stored.", alt: "Nido's bank import screen with the Choose screenshots button." },
        { src: "/proyectos/nido/garaje.webp", cap: "Garage: mileage, yearly spend and next service.", alt: "Nido's Garage screen with a motorbike and a car." },
        { src: "/proyectos/nido/hoy-oscuro.webp", cap: "Dark theme, keeping each person's color.", alt: "Nido's Today screen in dark theme." },
        { src: "/proyectos/nido/habitos.webp", cap: "Habits with a daily or weekly goal and a streak.", alt: "Nido's Habits screen with progress rings." },
      ], wide: { src: "/proyectos/nido/tablet.webp", cap: "On tablet and web the bottom bar becomes a side rail.", alt: "Nido on a tablet with a side navigation rail and the Today screen." }, note: "Screenshots use demo data." },
      result: {
        h: "Result",
        p: "A personal product in private use, with no adoption metrics. What remains is a complete end-to-end product: data model, API, UI, AI and documentation, built in a bit over a month with 17 commits.",
      },
      redo: { h: "What I would do differently", p: "Your real reflection goes here: what you would change if you started today.", pending: "pending: Alejandro writes this" },
      more: { h: "More", code: "Code on GitHub" },
    },
  },
};
