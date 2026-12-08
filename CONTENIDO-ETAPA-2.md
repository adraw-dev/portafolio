# Portafolio Alejandro Vélez — Contenido (Etapa 2, borrador)

> Borrador para aprobación. Asume las recomendaciones de la sección 10 del plan: posicionamiento Senior Frontend con especialidad en design systems e IA; casos protagonistas Nido + sistema del portafolio; Sistecrédito solo empresa, cargo y periodo; concepto "El portafolio es un sistema"; ES/EN; Next.js 16 + MDX.
> Etiquetas: **[Confirmado]** viene de LinkedIn o del código · **[Recomendación]** propuesta mía · **[Por validar]** falta tu respuesta. Nada de lo marcado "Por validar" debe publicarse sin confirmarse.
> Excluidos: Sistecrédito (`flux-storybook`, `angular-elements-ssr`), HighKey y Taskai.

---

## 1. Titular y frase de valor

**Titular [Confirmado, de LinkedIn]:** Senior Frontend Engineer | React · TypeScript · Next.js | Design Systems & Design Tokens | AI-Assisted Development

**Frase de valor [Recomendación]**
- ES: Frontend Engineer senior. Design systems, arquitectura y flujos con IA para equipos que necesitan escalar sin perder calidad.
- EN: Senior Frontend Engineer. Design systems, architecture and AI-assisted workflows for teams that need to scale without losing quality.

**Hero [Recomendación]**
- Nombre: Alejandro Vélez Ortiz · Medellín, Colombia
- Tres especialidades: Design Systems y Tokens · Arquitectura frontend · Desarrollo asistido por IA
- CTA primario: Ver casos · CTA secundario: Descargar CV

**Prueba rápida [Por validar]:** no hay métricas de impacto publicables todavía. Solo se pueden afirmar hechos confirmados: "~8 años de experiencia", "casi 5 años en una fintech", "5 proyectos documentados". Cifras como % de reducción o usuarios requieren tus datos.

---

## 2. Casos de estudio

Plantilla: resumen · problema · decisiones · arquitectura · construido · resultado · qué haría distinto · enlaces.

### 2.1 Sistema — el mini design system del portafolio (protagonista)

- **Resumen [Recomendación]:** el propio sitio es un design system público: tokens, componentes y Storybook, con modo inspección y cambio de marca en vivo.
- **Estado:** aún no existe. Este caso se escribe al terminar la Etapa 4; hoy solo se puede describir el plan.
- **Qué demostrará:** tokens multimarca (2–3 temas solo con tokens), componentes documentados, accesibilidad AA, `prefers-reduced-motion`.
- **[Decidido]:** se construye con Storybook público.
- **Por validar:** como Sistecrédito solo aparece con empresa, cargo y periodo, la experiencia en design systems se demuestra con este caso, no con relatos de allá.

### 2.2 Nido (protagonista)

- **Resumen [Confirmado]:** app Android para que una pareja organice tareas, hábitos, finanzas y vehículos en tiempo real. Expo SDK 58, React Native, Supabase, TanStack Query, Claude Haiku. Propia, 17 commits, nov–dic 2026.
- **Problema [Confirmado]:** una pareja coordina la casa con mensajes sueltos. La pantalla "Hoy" tiene forma de mapa de metro: cada persona es una línea de color.
- **Decisiones y arquitectura [Confirmado]:**

| Decisión | Por qué |
| --- | --- |
| `src/features/<dominio>` con la misma forma por módulo | Escalar módulos sin reinventar estructura |
| Supabase con RLS y Realtime | Datos compartidos y seguros entre la pareja |
| TanStack Query con caché persistida, "no es offline-first" | Honestidad sobre el alcance |
| La base guarda solo hechos; rachas y saldos se calculan en el cliente | Una sola fuente de verdad |
| Montos `numeric(14,2)` en COP, zona `America/Bogota`; recurrencias RRULE | Corrección en dinero y fechas |
| Barra inferior en celular, riel lateral desde 600dp | Layout adaptable |

- **IA en producto [Confirmado]:** la Edge Function `leer-captura` lee capturas bancarias con Claude Haiku y salida estructurada validada con Zod. El modelo solo transcribe; la lógica vive en `parse.ts`. Costo por captura documentado; la imagen no se guarda.
- **Diseño [Confirmado]:** identidad propia sobre Material 3; tres direcciones comparadas ("metro", "baldosa", "canon"); Reanimated respeta "quitar animaciones".
- **Qué haría distinto:** **[Por validar]** (tu reflexión real).
- **Capturas:** **[Confirmado]** Alejandro las puede aportar.
- **Estado [Confirmado por Alejandro]:** uso privado (no Play Store); puede preparar una demo web o APK para reclutadores.
- **Resultado:** **[Por validar]** usuarios fuera del hogar. El caso se cuenta como producto personal, sin métricas de adopción.

### 2.3 PrebelIA

- **Resumen [Confirmado]:** asistente de Gestión Humana de Prebel por WhatsApp y web, para el hackathon Estud-IA. 110 preguntas oficiales en 14 temas.
- **Arquitectura [Confirmado]:** n8n, embeddings de Gemini en Qdrant, Supabase para personas y trámites, un solo sitio en Cloudflare Pages con chat, ingreso, trámites y bandeja de Gestión Humana. Base de conocimiento generada con Python, instrucciones del agente versionadas, video de lanzamiento hecho en código, inventario técnico y de costos.
- **Rol [Confirmado por Alejandro]:** frontend y sitio web (chat, ingreso, trámites y bandeja de Gestión Humana). El texto debe atribuir a Desprotz el resto (automatización, RAG) y no presentarlo como propio.
- **Por validar:** resultado del hackathon y si Prebel lo usa.

### 2.4 Shaddai Colombia

- **Resumen [Confirmado]:** sitio de un distribuidor de insumos de café en Medellín que reemplaza un WordPress. Next.js 16 con export estático, Tailwind v4, Strapi 5. Propio, 21 commits.
- **Decisiones [Confirmado]:** sitio 100 % estático (`output: "export"`) desplegado igual en Vercel y Cloudflare Pages; catálogo de 78 productos desde Strapi 5 en el build; validación de variables de entorno que rompe el build si faltan; `PRODUCT.md` con usuarios (HORECA, vending, maquila, retail) y objetivo de conversión (cotizar por WhatsApp).
- **[Confirmado por Alejandro]:** cliente pago y puede mostrarse.
- **Por validar:** URL publicada y métricas (velocidad, cotizaciones). Si el permiso del cliente es formal, conviene tenerlo por escrito.

### 2.5 SunnyCast

- **Resumen [Confirmado]:** app de escritorio para Windows: un gato que pulsa la misma tecla que el usuario, con la pata correcta, y aparece en OBS con fondo transparente. Electron 45, Three.js, uiohook-napi, esbuild, `node:test`.
- **Arquitectura [Confirmado]:** procesos main/preload/renderer con `contextIsolation` + `sandbox`; entrada global con `uiohook-napi`; servidor HTTP local solo en 127.0.0.1 con Server-Sent Events para OBS; mismo motor compilado con esbuild para app y OBS.
- **Decisiones [Confirmado]:** análisis previo de un proyecto de referencia (Tauri + Rust) y elección de Electron; modo privacidad (`Ctrl+Alt+P`); instalador de doble clic. 4 estilos, 8 gatos, 24 accesorios, teclado RGB, bandeja del sistema, 33 pruebas.
- **Atribución obligatoria [Confirmado]:** los estilos 2D y 3D usan un motor de terceros (KuroCat, MIT) en `vendor/engine`. El caso debe decir claramente qué es propio y qué es de terceros. **Propio [Confirmado por Alejandro]:** app Electron y su seguridad, integración con OBS (SSE), entrada global y modo privacidad, y parte de los estilos y gatos. **Estilos 2D y 3D: del motor KuroCat [Confirmado por Alejandro]**; no presentarlos como propios. **Por validar:** cuáles gatos o accesorios concretos son tuyos; hasta saberlo, no afirmar "8 gatos y 24 accesorios propios".
- **Por validar:** usuarios o descargas, video corto en OBS.

### Laboratorio

- `sdd-chuletilla`: chuleta interactiva de Spec Kit / SDD **[Confirmado]**.
- `menelik-porfolio`: portafolio bilingüe de fotografía con Astro y GSAP **[Confirmado]**.

---

## 3. Cómo trabajo [Recomendación, con base en el código]

Textos cortos, cada uno respaldado por evidencia real de tus repos:

1. **Primero el producto.** Cada repo serio tiene `PRODUCT.md` con usuarios y criterio de éxito antes de las pantallas.
2. **Decisiones por escrito.** Tablas de "decisiones tomadas" y planes por fases antes del código.
3. **IA con criterio.** Claves solo en el servidor, modelo barato cuando basta, salidas validadas con Zod, el modelo transcribe y la lógica vive en código.
4. **Flujo con IA: spec → agente → revisión.** Usas specs, Claude Code y skills, con `CLAUDE.md` y planes por fases; cursos de SDD y Claude Code **[Confirmado por Alejandro]**. Te ahorra tiempo de arranque y retrabajo **[Confirmado por Alejandro]**; no inventar cifras. **Por validar:** qué artefactos reales mostramos (CLAUDE.md, spec o plan de un repo propio).
5. **Accesibilidad y movimiento.** `prefers-reduced-motion`, teclado y contraste.

---

## 4. Trayectoria

| Periodo | Empresa | Cargo | Texto público |
| --- | --- | --- | --- |
| mar 2022 – hoy | Sistecrédito | AI-First Development Solutions Engineer **[Confirmado por Alejandro]** | Solo empresa, cargo y periodo **[Decidido]**. Sin logros ni detalles. Contribuidor, sin personas a cargo **[Confirmado por Alejandro]**: no escribir "lidera equipo" aquí |
| abr 2020 – mar 2022 | Luegopago.com | Frontend Developer | React y Angular, e-commerce, liderazgo de equipo con Scrum |
| feb 2020 – mar 2022 | Quality Code | Frontend Developer | React con foco en UX y rendimiento, WooCommerce |
| oct 2018 – oct 2019 | CEERE | PHP Developer | Facturación electrónica DIAN, sistemas de salud |
| ago 2016 – ene 2017 | SENA | Junior Developer | Apps web, OpenCV |

**Luegopago / Quality Code [Confirmado por Alejandro]:** una era la consultora y la otra el cliente, es decir, el mismo trabajo visto desde dos empresas. **Quality Code fue la consultora (empleador) y Luegopago el cliente [Confirmado por Alejandro]:** en la trayectoria, Quality Code como empleador (feb 2020 – mar 2022) y Luegopago como "cliente" dentro de esa entrada, sin duplicar el periodo. **Por validar:** si el cargo y las fechas de Luegopago (abr 2020) deben fusionarse en una sola línea. **Por validar antes de publicar:** título exacto del SENA (LinkedIn dice "Master of Technology", corregir); certificaciones sin emisor ni fecha.

---

## 5. Stack (agrupado, sin barras de porcentaje)

- **Frontend:** React 19, Next.js 16, TypeScript, Angular, Astro, Tailwind v4, shadcn/ui, Radix, GSAP, Framer Motion
- **Mobile y escritorio:** Expo, React Native, Reanimated, Electron, Three.js
- **Datos y backend:** TanStack Query, Zustand, Zod, Node.js, NestJS, Supabase, Strapi 5, n8n, Qdrant
- **IA:** Anthropic SDK, Vercel AI SDK, Gemini, OpenAI, salidas estructuradas
- **Calidad:** Storybook, Vitest, Playwright, ESLint, node:test
- **Despliegue:** Vercel, Cloudflare Pages, Render

---

## 6. LinkedIn y CV: correcciones [Recomendación]

1. Alinear el cargo del titular con la experiencia, o explicar el puente en la descripción.
2. Trasladar design system, tokens, Storybook y migración Angular → React del extracto a la experiencia, **solo con lo que definas como público**.
3. Corregir "Master of Technology" (SENA) y "Visual Basic 60" → "Visual Basic 6".
4. Ajustar "más de 7 años" a una cifra defendible.
5. Agregar emisor y fecha a las certificaciones.
6. Añadir métricas cuando las tengas.

## 7. Limpieza de repos [Recomendación]

- Pasar a privados `flux-storybook` y `angular-elements-ssr` (código y correo corporativo de Sistecrédito) antes de difundir el GitHub.
- Quitar `dist/` y `storybook-static/` del control de versiones, mejorar READMEs de plantilla y añadir descripciones.
- Completar el perfil: nombre completo, bio y repos fijados (Nido, PrebelIA, Shaddai, SunnyCast).
- No publicar el celular del PDF sin tu decisión explícita.

---

## 8. Lo que necesito de ti para cerrar la Etapa 2

**Alta prioridad (bloquea textos):**
1. SunnyCast: qué gatos o accesorios concretos son tuyos.
2. Luegopago/Quality Code: confirmar fusión en una sola línea de trayectoria.

Ya resuelto: artefacto a mostrar en "Cómo trabajo" = el `CLAUDE.md` de Nido (revisar que no contenga secretos antes de publicar).

Ya resueltas: Sistecrédito solo con empresa, cargo y periodo; mini design system público con Storybook.

**Media:** resultado del hackathon de PrebelIA; URL y métricas de Shaddai; SunnyCast (partes propias, usuarios, video); Luegopago/Quality Code; título SENA y certificaciones.

**Baja:** foto, idiomas, contacto público, dominio, disponibilidad.
