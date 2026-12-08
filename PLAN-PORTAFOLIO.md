# Portafolio Alejandro Vélez — Análisis y planeación (Etapa 1)

> Documento de contexto para trabajar el portafolio con Claude Code.
> Fecha: 8 dic 2026. Estado: Etapa 1 (análisis). **Todavía no se escribe código del portafolio**: el código empieza después de la puerta 3 del roadmap (sección 9).
> Fuente viva: el doc en Claude ("Portafolio Alejandro Vélez — Análisis y planeación (Etapa 1)"). Si cambia allá, actualizar este archivo.

## Reglas para el agente

- No inventar experiencias, proyectos, tecnologías ni resultados. Todo dato nuevo se pregunta.
- Diferenciar siempre **Confirmado** (está en LinkedIn o en el código), **Recomendación** (propuesta) y **Por validar** (falta confirmar).
- **Excluidos del portafolio por decisión de Alejandro**: todo lo trabajado con Sistecrédito (`flux-storybook`, `angular-elements-ssr`), todo lo de HighKey (`highkey-consulting`, `highkey-api`, `highkey-cms`) y `Taskai`. No usar su código, nombres internos, capturas ni descripciones como caso de estudio.
- Sistecrédito aparece solo en la trayectoria y el CV, con lo que Alejandro defina como público (por defecto: empresa, cargo y periodo).
- Trabajar por etapas y validar las decisiones importantes antes de avanzar.

Tu mejor carta para Senior Frontend no es la lista de tecnologías: es que unes **design systems, arquitectura frontend e IA aplicada** con proyectos reales y documentados.

## Fuentes

| Fuente | Estado | Qué aportó |
| --- | --- | --- |
| PDF de LinkedIn (`Profile.pdf`, 3 páginas) | Revisado completo | Titular, extracto, 5 experiencias, educación, certificaciones |
| GitHub `adraw-dev` (15 repos públicos, incluido SunnyCast) | Clonados y revisados: estructura, `package.json`, docs internas, commits y código clave | Proyectos, stack real, forma de trabajar |
| Conversaciones anteriores | Sin contexto disponible | Si algo de ahí debe estar aquí, agregarlo |

## 1. Resumen del perfil profesional

Alejandro Vélez Ortiz es un desarrollador frontend de Medellín con cerca de 8 años de experiencia laboral. Lleva casi 5 años en Sistecrédito (fintech) y viene de e-commerce y software empresarial. **Confirmado** salvo donde se indica.

| Eje | Evidencia en LinkedIn | Evidencia en GitHub |
| --- | --- | --- |
| Design Systems y Design Tokens | Extracto: librerías de componentes, tokens sincronizados con Figma, theming multimarca, Storybook | Ningún repo público utilizable: lo trabajado en Sistecrédito queda fuera. Evidencia a construir: el mini design system del propio portafolio |
| Arquitectura frontend | Extracto: lidera arquitectura frontend y estrategia de microfrontends; migraciones Angular → React | Arquitectura por features en `nido`; docs de arquitectura y decisiones antes del código |
| IA aplicada al desarrollo y al producto | Extracto: agentes personalizados, prompt engineering; cursos de Claude Code y Spec Driven Development | IA en producto (lectura de capturas bancarias en Nido, chatbot RAG en PrebelIA) y en el flujo de trabajo (`CLAUDE.md`, skills, planes por fases) |

**Tecnologías confirmadas** (uso real en repos o en LinkedIn):

- **Frontend**: React 19, Next.js 16 (App Router, export estático), TypeScript, Angular / AngularJS, Astro, Vite, Tailwind CSS v4, shadcn/ui, Radix, HeroUI, GSAP, Framer Motion
- **Mobile**: Expo SDK 58, React Native, Expo Router, Reanimated 4 · Escritorio: Electron, Three.js, uiohook-napi
- **Estado y datos**: TanStack Query, Zustand, react-hook-form, Zod
- **Backend y plataforma**: Node.js, NestJS, Supabase (Postgres, RLS, Realtime, Auth, Storage, Edge Functions), Strapi 5, n8n, Qdrant
- **IA**: Anthropic SDK (Claude), Vercel AI SDK, Gemini (texto y embeddings), OpenAI, salidas estructuradas con Zod
- **Calidad y DX**: Storybook, Vitest, Playwright (configurado), ESLint, Chromatic, node:test, esbuild
- **Despliegue**: Vercel, Cloudflare Pages + Functions, Render
- **E-commerce y legado**: VTEX, WordPress/WooCommerce, PHP, SQL Server, Visual Basic 6
- **Metodología**: Scrum, Git, Spec Driven Development

**Fortalezas que se ven en el código:**

- Piensa en producto: cada repo serio tiene `PRODUCT.md`, usuarios definidos y criterio de éxito antes de las pantallas.
- Documenta decisiones: tablas de "decisiones tomadas", planes por fases, READMEs que explican el porqué.
- Cuida accesibilidad y movimiento: `prefers-reduced-motion`, teclado, contraste.
- Usa IA con criterio de costo y seguridad: claves solo en el servidor, modelo más barato cuando basta, validación con Zod.
- Lleva un proyecto de punta a punta: datos, API, UI, despliegue y hasta el video de lanzamiento.

## 2. Información extraída del PDF de LinkedIn

El extracto vende un perfil Senior de design systems e IA, pero la sección de experiencia todavía describe un perfil fullstack genérico.

**Titular (Confirmado):** Senior Frontend Engineer | React · TypeScript · Next.js | Design Systems & Design Tokens | AI-Assisted Development. Medellín, Antioquia, Colombia. Busca roles Senior/Staff Frontend Engineer, Frontend Architect o Design System Engineer.

**Aptitudes principales:** Design Systems, Scrum, Pre-development. **Certificaciones:** Curso de Spec Driven Development, Curso de Claude Code.

### Experiencia (Confirmado)

| Empresa | Cargo | Periodo | Responsabilidades y stack |
| --- | --- | --- | --- |
| Sistecrédito | Solutions Engineer | mar 2022 – hoy | Microfrontends con React y Next.js; APIs REST con NestJS; plugins de VTEX para pasarelas de pago; aplicaciones empresariales con AngularJS |
| Luegopago.com | Frontend Developer | abr 2020 – mar 2022 | Apps con React y Angular; APIs REST y optimización; plugins WordPress/WooCommerce; liderazgo de equipo con Scrum |
| Quality Code | Frontend Developer | feb 2020 – mar 2022 | React con foco en UX y rendimiento; e-commerce WooCommerce; gestión de equipos y flujos Git |
| CEERE | PHP Developer | oct 2018 – oct 2019 | Facturación electrónica DIAN (PHP / SQL Server); sistemas de salud en Visual Basic 6; soporte y capacitación |
| SENA | Junior Developer | ago 2016 – ene 2017 | Apps web con JS, AngularJS, PHP (CodeIgniter) y Python; visión por computador con OpenCV; SQL Server |

### Educación (tal como aparece)

- SENA — figura como "Master of Technology - MTech, Computer Software Engineering" (2015–2017)
- SENA — Technical Degree in System Analysis and Development (2017)
- Institución Educativa Pedro Estrada — Bachiller técnico en desarrollo de software (2015)

### Inconsistencias (Por validar)

1. Cargo actual *Solutions Engineer* ("Fullstack Technical Profile") vs. titular Senior Frontend Engineer.
2. Design system, tokens, migración Angular → React, Storybook y agentes de IA aparecen solo en el extracto, no en la experiencia.
3. Luegopago y Quality Code se solapan (2020–2022): ¿simultáneos o consultora/cliente?
4. ¿AngularJS (1.x) o Angular moderno en Sistecrédito?
5. "Master of Technology" en el SENA: el SENA otorga técnico y tecnólogo, no maestrías. Corregir.
6. "Más de 7 años": ~7 desde CEERE (oct 2018), ~6,7 como frontend desde 2020.
7. Sin métricas de impacto.
8. Certificaciones sin emisor ni fecha.
9. Errata: "Visual Basic 60" → "Visual Basic 6".

## 3. GitHub y selección de proyectos

De los 15 repos públicos, 4 sostienen un portafolio Senior: **Nido, PrebelIA, Shaddai y SunnyCast**. Por decisión de Alejandro quedan fuera Taskai, todo lo de Sistecrédito y todo lo de HighKey. El perfil de GitHub hoy no ayuda: nombre "Alejandro V", sin bio, sin repos fijados.

| Repo | Qué es | Stack principal | Autoría | ¿Al portafolio? |
| --- | --- | --- | --- | --- |
| `nido` | App Android para que una pareja organice tareas, hábitos, finanzas y vehículos en tiempo real | Expo 58, React Native, Supabase, TanStack Query, Claude Haiku | Propia (17 commits, nov–dic 2026) | **Sí, protagonista** |
| `SunnyCast` | App de escritorio Windows: un gato que teclea y usa el ratón al ritmo del usuario, con fuente transparente para OBS | Electron 45, Three.js, uiohook-napi, esbuild, node:test | Propia; motor de animación de terceros (KuroCat, MIT) | Sí, caso medio |
| `prebelia-plus` | Chatbot de Gestión Humana de Prebel por WhatsApp y web; hackathon Estud-IA | n8n, Qdrant, Gemini embeddings, OpenAI, Supabase, Cloudflare Pages | Compartida (con Desprotz) | Sí (aclarar rol) |
| `shaddai-web` | Sitio de distribuidor de insumos de café en Medellín que reemplaza un WordPress | Next.js 16 export estático, Tailwind v4, Strapi 5 | Propia (21 commits) | Sí, caso cliente |
| `menelik-porfolio` | Portafolio bilingüe de fotografía con narrativa por scroll | Astro, GSAP, sharp | Propia | Laboratorio |
| `sdd-chuletilla` | Chuleta interactiva de Spec Kit / SDD | HTML, CSS | Propia | Laboratorio (sección IA) |
| `Taskai` | Gestor de tareas con IA | Next.js 16, Supabase | Propia | **No** (excluido) |
| `flux-storybook` | Migración de DS Angular → React | React, Vite, Storybook | Sistecrédito | **No** (excluido) |
| `angular-elements-ssr` | Web Components Angular en Next.js | Next.js 16 | Sistecrédito | **No** (excluido) |
| `highkey-*` | Sitio, API y CMS de una consultora | Next.js, Resend, Strapi | Compartida | **No** (excluido) |
| `desencrypt-aes-app`, `aniversary`, plantillas Strapi | Utilidad, regalo personal, plantillas | — | — | No |

### Nido — "La casa de los dos, en una sola línea"

- **Problema**: una pareja coordina la casa con mensajes sueltos. Pantalla "Hoy" con forma de mapa de metro: cada persona es una línea de color.
- **Arquitectura**: Expo Router; `src/features/<dominio>` con la misma forma por módulo; Supabase con RLS y Realtime; TanStack Query con caché persistida ("no es offline-first"); recurrencias RRULE; montos `numeric(14,2)` en COP con zona `America/Bogota`; layout adaptable (barra inferior en celular, riel lateral desde 600dp). La base guarda solo hechos; rachas y saldos se calculan en el cliente.
- **IA en producto**: Edge Function `leer-captura` lee capturas bancarias con Claude Haiku y salida estructurada validada con Zod. El modelo solo transcribe; la lógica vive en `parse.ts`. Costo por captura documentado; la imagen no se guarda.
- **Diseño**: identidad propia sobre Material 3, mocks de dirección visual comparados ("metro", "baldosa", "canon"), Reanimated respetando "quitar animaciones".
- **Demuestra**: producto completo, criterio de arquitectura, IA donde aporta, diseño propio.

### PrebelIA — asistente de Gestión Humana (hackathon Estud-IA)

- 110 preguntas oficiales en 14 temas por WhatsApp y web. n8n, embeddings de Gemini en Qdrant, Supabase para personas y trámites, un solo sitio en Cloudflare Pages con chat, ingreso, trámites y bandeja de Gestión Humana.
- Extras: base de conocimiento generada con Python, instrucciones del agente versionadas, video de lanzamiento hecho en código, inventario técnico y de costos.
- **Por validar**: rol frente a Desprotz, resultado del hackathon, si Prebel lo usa.

### Shaddai Colombia — cliente real

- Sitio 100 % estático (`output: "export"`) desplegado igual en Vercel y Cloudflare Pages; catálogo de 78 productos desde Strapi 5 en el build; validación de variables de entorno que rompe el build; `PRODUCT.md` con usuarios (HORECA, vending, maquila, retail) y objetivo de conversión (cotizar por WhatsApp).

### SunnyCast — "Un gato que escribe contigo"

- **Problema**: streamers quieren una mascota que reaccione a lo que hacen. Pulsa la misma tecla que el usuario, con la pata correcta, y aparece en OBS con fondo transparente.
- **Arquitectura**: Electron con procesos separados (main, preload, renderer) y `contextIsolation` + `sandbox`; teclado y ratón globales con `uiohook-napi`; servidor HTTP local solo en 127.0.0.1 con Server-Sent Events para OBS; mismo motor compilado con esbuild para app y OBS.
- **Decisiones documentadas**: análisis previo de un proyecto de referencia (Tauri + Rust) y elección de Electron; modo privacidad (`Ctrl+Alt+P`); instalador de doble clic.
- **Producto**: 4 estilos, 8 gatos, 24 accesorios, teclado RGB, bandeja del sistema, 33 pruebas con `node:test`.
- **Por validar al contarlo**: los estilos 2D y 3D usan un motor de terceros (KuroCat, MIT) en `vendor/engine`. El caso debe decir con claridad qué es propio.

### Riesgos antes de publicar

- `flux-storybook` y `angular-elements-ssr` son públicos y tienen código y nombres internos de Sistecrédito, con commits desde el correo corporativo. Decidir si pasan a privados antes de difundir el GitHub.
- Higiene: `dist/` y `storybook-static/` versionados, READMEs de plantilla, repos sin descripción.
- El PDF incluye el celular: no publicarlo sin decisión explícita.

## 4. Perfil y propuesta de valor (Recomendación)

Posicionamiento: **el frontend senior que construye la base sobre la que trabajan otros equipos**: design systems, arquitectura y flujos con IA.

- **Tipo de desarrollador**: de plataforma y producto a la vez.
- **Especialidades, en orden**: 1) Design Systems y Design Tokens; 2) Arquitectura frontend; 3) Desarrollo asistido por IA y features de IA en producto.
- **Qué aporta**: reduce trabajo repetido entre equipos, deja decisiones escritas y documentación viva, adopta IA con control de costo y seguridad, conversa con diseño y negocio.
- **Diferenciadores**: puente diseño–ingeniería real; IA como práctica de ingeniería (SDD, archivos de contexto, salidas validadas); rango web + mobile + escritorio + CMS + edge; contexto colombiano de fintech y e-commerce.
- **Frase de valor (borrador)**: A) "Construyo los sistemas que hacen que equipos de producto entreguen interfaces consistentes más rápido." B) "Frontend Engineer senior. Design systems, arquitectura y flujos con IA para equipos que necesitan escalar sin perder calidad."
- **Para Senior**: liderar con Nido y con el design system del propio portafolio; criterio antes que volumen; una historia de liderazgo técnico; LinkedIn, CV y portafolio alineados.

## 5. Información faltante

**Prioridad alta**

- [ ] Cargo real hoy, tamaño del equipo, si lidera personas o solo arquitectura.
- [ ] Qué se puede decir de Sistecrédito en trayectoria y CV (sin código ni nombres internos).
- [ ] ¿Construimos un mini design system público para el portafolio (tokens, componentes, Storybook)?
- [ ] Flujos de IA en proyectos propios (Claude Code, specs, skills): qué usa y qué le ahorra.
- [ ] Nido: capturas, y si se puede una demo web o APK.

**Prioridad media**

- [ ] Luegopago y Quality Code: ¿simultáneos? ¿Qué equipo lideró?
- [ ] Título exacto del SENA. Emisor y fecha de certificaciones.
- [ ] PrebelIA: rol frente a Desprotz, resultado del hackathon, uso real.
- [ ] Shaddai y portafolio de fotografía: ¿clientes pagos o freelance? URLs publicadas.
- [ ] Nido: ¿Play Store o uso privado? ¿Usuarios fuera del hogar?
- [ ] SunnyCast: qué partes son propias frente a KuroCat, usuarios o descargas, video corto en OBS.

**Prioridad baja**

- [ ] Foto o ilustración; idiomas (¿ES/EN?); datos de contacto públicos; dominio propio; disponibilidad (remoto, híbrido, relocalización).

## 6. Arquitectura de información (Recomendación)

Una home que cuenta la historia en 2 minutos y cinco casos de estudio profundos. Nido y el sistema del propio portafolio son los protagonistas.

```
Dominio propio (por definir)
├── Inicio: hero y propuesta · casos destacados · cómo trabajo · trayectoria · contacto
├── Casos (5) + Laboratorio
│   ├── Sistema — mini design system propio   [protagonista]
│   ├── Nido — app mobile + IA                [protagonista]
│   ├── PrebelIA — RAG y agentes
│   ├── Shaddai — cliente real
│   └── SunnyCast — escritorio + OBS
├── Cómo trabajo: IA y SDD · design tokens · principios
├── Trayectoria: línea de tiempo · CV descargable
└── Contacto: correo · LinkedIn, GitHub
```

### Home, en orden de scroll

| # | Sección | Qué responde | Contenido |
| --- | --- | --- | --- |
| 1 | Hero | ¿Quién es y por qué me importa? | Nombre, frase de valor, 3 especialidades, CTA a casos y CV |
| 2 | Prueba rápida | ¿Es senior de verdad? | 3–4 cifras de impacto que se puedan publicar y logos de empresas |
| 3 | Casos destacados | ¿Qué ha construido? | Nido y el sistema grandes; PrebelIA, Shaddai y SunnyCast en formato medio |
| 4 | Cómo trabajo | ¿Cómo piensa? | Flujo spec → agente → revisión, design tokens, principios |
| 5 | Trayectoria | ¿De dónde viene? | Línea de tiempo 2016 → hoy como evolución |
| 6 | Stack | ¿Qué maneja? | Agrupado por especialidad y nivel; sin barras de porcentaje |
| 7 | Contacto | ¿Cómo lo contacto? | Correo, LinkedIn, GitHub, CV, disponibilidad |

### Plantilla de caso de estudio

1. Resumen en una línea + rol + periodo + stack
2. Problema y contexto
3. Restricciones y decisiones (tabla)
4. Arquitectura (diagrama)
5. Lo construido (capturas, demo, video corto)
6. Resultado (métricas o qué cambió)
7. Qué haría distinto
8. Enlaces

**Laboratorio**: `sdd-chuletilla` y el portafolio de fotografía. **Fuera**: Sistecrédito, HighKey, Taskai, `aniversary`, `desencrypt-aes-app`, plantillas de Strapi.

## 7. Identidad visual y UX (Recomendación)

Concepto: **"El portafolio es un sistema"**. El sitio está hecho con su propio mini design system y deja ver por dentro cómo está construido.

- **Estética de plano técnico, cálida**: retícula visible, etiquetas en monoespaciada que nombran tokens y componentes, mucho espacio en blanco, un solo acento. Evitar "dark mode con degradado violeta".
- **Tipografía** (a validar): Geist + Geist Mono, o Space Grotesk + JetBrains Mono; Schibsted Grotesk (ya usada en Nido) como posible firma.
- **Color**: base neutra cálida, acento propio con contraste AA en claro y oscuro. Sin degradados ni glassmorphism.
- **Movimiento**: corto y con propósito, siempre con `prefers-reduced-motion`.

| Experiencia interactiva | Qué demuestra | Prioridad |
| --- | --- | --- |
| Modo inspección: superpone nombres de componentes y tokens | Pensamiento en sistemas; la firma del sitio | Alta |
| Cambio de marca en vivo: 2–3 temas solo con tokens | Theming multimarca | Alta |
| Diagramas de arquitectura navegables por caso | Criterio de arquitectura | Alta |
| Flujo de trabajo con IA paso a paso con artefactos reales | IA como práctica de ingeniería | Media |
| Paleta de comandos (⌘K) | Detalle de producto | Media |
| Chat "pregúntale a mi CV" | Arriesgado (costo, invenciones) | Baja, opcional |

Evitar: barras de porcentaje, máquina de escribir, nubes de logos sin contexto, 3D decorativo, animación que retrasa el contenido.

**UX**: dos rutas (reclutador en 30 s, tech lead en los casos); CV en PDF siempre visible; ES/EN si apunta a remoto internacional; metas: Lighthouse ≥ 95, LCP < 2,5 s, WCAG 2.2 AA, teclado completo.

**Stack sugerido Etapa 2** (a decidir): Next.js 16 con export estático + MDX. Alternativa: Astro con islas de React. Componentes del sitio documentados en Storybook público.

## 8. Referencias

| Referencia | Qué tomar | Qué no tomar |
| --- | --- | --- |
| [Rauno Freiberg](https://rauno.me) | Detalle de interacción y metáfora de interfaz fuerte | La metáfora literal de escritorio |
| [Brittany Chiang](https://brittanychiang.com) | Claridad y escaneabilidad, accesibilidad | Su plantilla v4, hoy genérica |
| [Josh W. Comeau](https://www.joshwcomeau.com) | Explicaciones interactivas con React dentro de MDX | Volumen de blog |
| [Geist (Vercel)](https://vercel.com/geist) | Rigor de tokens, retícula, sans + mono | Monocromo absoluto |
| [Storybook Showcase](https://storybook.js.org/showcase/projects) | Cómo se presentan design systems públicos | — |
| [Brad Frost: Atomic Design y Storybook](https://bradfrost.com/blog/post/atomic-design-and-storybook/) | Lenguaje para contar el DS del portafolio | — |

## 9. Roadmap (Recomendación)

El contenido va antes que el diseño. No se escribe código del portafolio hasta pasar la puerta 3.

```
1 Análisis ──◆ Decisiones validadas ──> 2 Contenido ──◆ Textos aprobados ──> 3 Diseño ──◆ Diseño aprobado ──> 4 Código ──◆ Lighthouse ≥ 95 y WCAG 2.2 AA ──> 5 Lanzar
```

| Etapa | Entregables | Sale cuando |
| --- | --- | --- |
| 1 · Análisis (en curso) | Este documento; respuestas a la sección 5; decisiones de la sección 10 | Se validan las 6 decisiones |
| 2 · Contenido | Titular y frase de valor; textos de los 5 casos; LinkedIn corregido; CV alineado; repos limpios y fijados | Se aprueban los textos |
| 3 · Diseño | 2–3 direcciones visuales; tokens y componentes base; home, caso de estudio y modo inspección | Se elige dirección y se aprueban pantallas |
| 4 · Código | Home, casos en MDX, modo inspección, temas en vivo, ES/EN si aplica; Storybook | Cumple las metas de calidad |
| 5 · Lanzar | Dominio, SEO y Open Graph, analítica respetuosa, README de perfil en GitHub, publicación en LinkedIn | Publicado |

## 10. Decisiones a validar antes de la Etapa 2

| # | Decisión | Opciones | Recomendación |
| --- | --- | --- | --- |
| 1 | Posicionamiento | Senior Frontend generalista · Design System Engineer · Frontend Architect | Senior Frontend con especialidad en design systems e IA |
| 2 | Casos protagonistas | Nido + sistema del portafolio · Nido + PrebelIA | Nido + sistema del portafolio |
| 3 | Cómo aparece Sistecrédito | Solo empresa, cargo y periodo · logros narrados sin código ni nombres internos | Lo que Alejandro defina como público; por defecto, solo empresa, cargo y periodo |
| 4 | Concepto visual | "El portafolio es un sistema" · otro | "El portafolio es un sistema" |
| 5 | Idioma | Solo ES · ES/EN | ES/EN si busca remoto internacional |
| 6 | Stack Etapa 2 | Next.js 16 + MDX · Astro + islas React | Next.js 16 + MDX |

## 11. Preferencias de Alejandro para el diseño (dic 2026) — **Confirmado**

Estas decisiones prevalecen sobre las recomendaciones de la sección 7 y se aplican en las Etapas 3 y 4.

- **Color y mundo:** morado / galaxia (su color favorito). Sustituye al "plano técnico cálido" como dirección recomendada. Mock: `diseno/direccion-d-galaxia-v2.html`.
- **2.5D:** profundidad por capas (perspectiva, paralaje, órbitas), no 3D decorativo.
- **No encasillarlo:** el Hero **no** lleva un título único tipo "Senior Frontend Engineer". Se presenta a la persona y la variedad de lo que hace (apps, web, escritorio, IA, sistemas). El titular de LinkedIn queda en LinkedIn y el CV.
- **Original:** evitar fórmulas de portafolio habituales; la identidad debe sentirse propia.
- **Animaciones buenas:** entradas con máscara, órbita viva, paralaje del puntero, fondo atmosférico. Siempre con `prefers-reduced-motion` y sin retrasar el contenido.
- **Foto:** la aportará después; el Hero ya reserva el espacio ("slot.foto").
- **Skills de diseño** a usar en cada etapa: impeccable, no-ai-design-slop, make-interfaces-feel-better, atmosphere-background y, en código, las de animación y WebGL según haga falta (GSAP, Lenis, Three.js, shaders).
- **Animaciones con scroll que van mostrando la información (como `menelik-porfolio`) — Confirmado:** el sitio cuenta su historia al hacer scroll: cada sección (cómo trabajo, trayectoria, stack, casos) aparece por capítulos, con textos que se revelan palabra a palabra o por máscara, fondo y órbita que cambian de estado según el avance, y el scroll como único control. Pila prevista para la Etapa 4: GSAP + ScrollTrigger con Lenis (el mismo enfoque de `menelik-porfolio`, en Astro o Next.js). Skills a usar: `cinematic-scroll-storytelling`, `cinematic-gsap-lenis-motion-system`, `masked-reveal`, `scroll-scrubbed-word-reveal` y, si encaja, `horizontal-scroll-scenes`. Reglas: contenido legible sin JS, `prefers-reduced-motion` desactiva el scrub, nada que bloquee el acceso por teclado ni el CV visible.

## 12. Decisiones de la Etapa 3 — aprobadas por Alejandro (8 dic 2026)

| Decisión | Resultado |
| --- | --- |
| Dirección visual | **D · Galaxia** con Hero orbital (nombre como titular, proyectos como planetas, espacio para foto). A, B y C se archivan |
| Temas en vivo | Galaxia violeta + 2 variantes (una clara y una tercera por definir); solo cambian tokens semánticos |
| Idioma | ES/EN con selector en la barra superior |
| Tipografía | **Unbounded** (display) + **Hanken Grotesk** (texto) + **Martian Mono** (tokens y etiquetas) |
| Animación | Scroll narrativo con GSAP + ScrollTrigger + Lenis (sección 11) |

Mocks aprobados como base: `diseno/direccion-d-galaxia-v2.html` (home) y `diseno/caso-nido.html` (caso de estudio). Pendientes antes de la puerta 3: tipografía final, las dos variantes de tema, capturas de Nido y foto, y el modo inspección en el caso de estudio.

**Temas definidos (Alejandro, 8 dic 2026):** *Galaxia* (violeta oscuro, base), *Aurora* (verde menta y rosa sobre verde-negro) y *Amanecer* (lila claro). Solo cambian tokens semánticos; el selector va en la barra superior. Contrastes calculados (texto / secundario / acento): Aurora 16,8 / 9,1 / 12,5; Amanecer 15,7 / 6,7 / 5,7. Implementados en `diseno/direccion-d-galaxia-v2.html`.

## 13. Etapa 4 — Código (inicio, 8 dic 2026)

Puerta 3 aprobada por Alejandro con huecos conocidos (capturas, foto, otros 4 casos). Proyecto en `sitio/`: Next.js 16 con export estático, TypeScript, GSAP + ScrollTrigger + Lenis, ES/EN (`/es/`, `/en/`), 3 temas, modo inspección, Hero orbital y caso Nido. El texto vive en `sitio/lib/content.ts` (en lugar de MDX, por simplicidad; migrable). `npm run build` pasa. Pendiente: Storybook público, casos Shaddai/SunnyCast/PrebelIA, Lighthouse ≥ 95 y auditoría WCAG 2.2 AA, dominio, SEO/Open Graph.

## 14. Rediseño a landing sobria (8 dic 2026) — **Confirmado por Alejandro**

Alejandro no quedó conforme con el concepto galaxia/órbita ni con sus animaciones. Pidió algo **más sobrio, tipo landing page**, con su foto. Esto reemplaza las secciones 11–12 en lo visual (el violeta queda como único acento; se retiran órbita, nebulosa, temas en vivo y modo inspección).

- **Estructura:** barra fija (nombre, secciones, ES/EN, "Escríbeme") → Hero con nombre, una línea de valor, 2 CTA y foto → franja de 3 hechos → Proyectos (Nido destacado + Shaddai, SunnyCast, PrebelIA) → Cómo trabajo (3 pasos) → Trayectoria → Stack → Contacto (correo, copiar, LinkedIn, GitHub) → pie.
- **Visual:** fondo casi negro que se funde con la foto, tipografía Unbounded 500 + Hanken Grotesk + Martian Mono, acento violeta `#B69CFF`, iconos Solar (Iconify).
- **Movimiento (GSAP + ScrollTrigger + Lenis, un solo motor):** intro del hero (la foto se descubre de abajo arriba y el nombre sube por máscara), títulos palabra a palabra, bloques escalonados, paralaje sutil de la foto y del nombre de cada proyecto. Sin JS el contenido se ve completo; con `prefers-reduced-motion` no se anima nada.
- **Datos públicos autorizados por Alejandro:** correo `alejandrovelez74@gmail.com` y LinkedIn `linkedin.com/in/alejandro-velez-ortiz`.
- **Foto:** `sitio/public/alejandro.webp`, recortada para quitar la marca de agua de Gemini de la esquina.
- Sin CV descargable hasta que exista el archivo.

## 15. Ajuste: más morado, hero animado y proyectos con capturas (2026-12-08)

- **Color:** neutros con tinte violeta, botón primario violeta `#6D3FE8` con texto blanco (contraste 5.95:1), apellido del hero y nombres de proyecto en violeta claro, foco de luz violeta detrás de la foto.
- **Hero animado:** nombre que entra letra a letra, foto que se descubre de abajo arriba, palabras que rotan ("Construyo apps móviles / sitios web / herramientas con IA / design systems / apps de escritorio"), foco violeta y leve inclinación de la foto que siguen al ratón, botones magnéticos y cinta con proyectos y stack. Todo se desactiva con `prefers-reduced-motion` y en pantallas táctiles no hay efectos de puntero.
- **Proyectos con capturas reales** en `sitio/public/proyectos/`: Nido (landing), Shaddai, SunnyCast (snapshot que genera la propia app), PrebelIA (deploy público) y **Menelik** (añadido; repo clonado en `D:/Alejo Proyects/menelik-porfolio`).
- **Por validar:** si Menelik fue clienta y si autoriza mostrar sus fotos; el texto de "uso privado" de Nido frente a los botones "Descargar para Android / Usar en el navegador" de su landing; la marca de agua de Gemini en la foto original (ya recortada).
- **Galerías por proyecto (2026-12-08):** cada tarjeta tiene captura grande + miniaturas para cambiarla (`components/Gallery.tsx`, datos en `SHOTS` de `lib/home.ts`, imágenes en `public/proyectos/<proyecto>/`). El caso Nido ya muestra pantallas reales (Hoy, Dinero, Importar, Garaje, tema oscuro, Hábitos y tablet) tomadas con **datos de demostración ficticios** (Supabase simulado en local, sin tocar producción; script en el scratchpad `shots/nido-demo.mjs`). En Menelik se evitaron fotos con personas (bebés, familias).
- **IA al frente (2026-12-08):** nueva sección «IA en todo el proceso» (antes de Proyectos, con enlace «IA» en la barra): rol actual, herramientas (Claude Code, GitHub Copilot, skills, CLAUDE.md, Anthropic SDK, Vercel AI SDK, Gemini) y cuatro tarjetas (specs, Claude Code con contexto, Copilot en el editor, IA dentro del producto). El hero arranca con «herramientas con IA» y la cinta muestra solo tecnologías, con las de IA en violeta. Copilot se añadió por indicación del usuario.
- **Foto sin fondo:** `public/alejandro-recorte.webp`, recortada en local con el modelo u2net (onnxruntime-node). La foto original sigue en `public/alejandro.webp` para la imagen al compartir en redes.
- **Quién soy + IA (2026-12-08):** nueva sección «Quién soy» (`#sobre-mi`) después de Proyectos, escrita solo con datos confirmados (titular de LinkedIn, trayectoria, cursos de Spec Driven Development y Claude Code). La sección de IA pasó justo debajo, como parte del perfil. Barra: Proyectos · Sobre mí · IA · Cómo trabajo · Trayectoria · Contacto.
- **Orden y cielo de fondo (2026-12-08):** «Quién soy» va antes de Proyectos; IA queda después de Proyectos. Las estrellas por sección se reemplazaron por `components/Sky.tsx`: un cielo fijo detrás de toda la página con tres capas de estrellas en paralaje al bajar, nebulosas violeta/azul que se desplazan con el avance del scroll y estrellas fugaces. Quieto con movimiento reducido.

## 16. Concepto «De las estrellas a la montaña» (rama `concepto-montana`, 2026-12-08)

- `main` guarda la versión anterior (cielo nocturno). Esta rama prueba el nuevo concepto.
- **Descenso:** `components/Sky.tsx` controla el cielo con el avance del scroll: noche con estrellas en paralaje → hora azul → amanecer. Las estrellas y nebulosas se apagan, sale el sol y al final suben cuatro capas de montañas (crestas generadas con ruido, paralaje entre capas, bruma). Subir deshace el descenso.
- **Trayectoria:** `components/RoadTimeline.tsx`, una carretera en curvas de 2016 («Salida») a «Hoy». Al bajar se dibuja la línea de avance, un punto luminoso la recorre y cada parada se enciende al pasar. Sin JS es una lista normal; con movimiento reducido aparece completa.
- El contacto deja espacio abajo para que la escena final de montaña y amanecer se vea completa.
