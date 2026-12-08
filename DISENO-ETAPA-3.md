# Portafolio Alejandro Vélez — Diseño (Etapa 3, borrador)

> Mocks de las 3 direcciones: [diseno/direcciones.html](diseno/direcciones.html). Contenido: [CONTENIDO-ETAPA-2.md](CONTENIDO-ETAPA-2.md). Aún no se escribe código del sitio: esta etapa sale cuando elijas dirección y apruebes las pantallas.

## 1. Direcciones (todas con concepto "El portafolio es un sistema")

| | A · Plano técnico cálido | B · Cuaderno de tokens | C · Línea de metro |
| --- | --- | --- | --- |
| Tipografía | Geist + Geist Mono | Space Grotesk + JetBrains Mono | Schibsted Grotesk + Geist Mono |
| Acento | Terracota `#B4400A` / `#F08A55` | Verde petróleo `#0F766E` / `#4FD1BE` | Azul `#2F4FD8` / `#8DA2FF` |
| Retícula | Visible, sutil | Visible, sutil | Sin retícula; líneas de color |
| Esquinas | 4 px | 2 px | 10 px |
| Carácter | Plano técnico, cálido, sobrio | Documentación viva, más técnico | Más cercano y de producto; enlaza con Nido |
| Riesgo | Terracota es común en portafolios recientes | Más frío, menos memorable | La metáfora de metro puede competir con el caso de Nido |
| Recomendación | **Elegida por defecto** | Alternativa | Alternativa |

Por qué A: es la que mejor cumple el concepto del plan (plano técnico, cálido, un solo acento) y deja a Nido como protagonista visual propio en vez de repetir su identidad en todo el sitio.

### Dirección D · Galaxia (pedida por Alejandro: morado, galaxia, 2.5D)

Mock: [diseno/direccion-d-galaxia.html](diseno/direccion-d-galaxia.html). Es la dirección que encaja con el gusto de Alejandro; sustituye a A como recomendada si la eliges.

- **Mundo:** noche profunda violeta (`#0B0716`), un acento violeta (`#B79CFF`) y un rosa (`#F2A8E0`) reservado solo para foco y modo inspección.
- **Fondo:** pliegues verticales de luz en canvas con brillo concentrado abajo a la derecha, y estrellas en 3 profundidades con paralaje del puntero.
- **2.5D con sentido:** el Hero muestra una vista explosionada del sistema en tres capas (tokens, componentes, páginas) con `perspective` y `translateZ`. Las capas se activan con botones accesibles por teclado.
- **Tipografía:** Unbounded (display), Hanken Grotesk (texto), Martian Mono (solo tokens y etiquetas); evita las fuentes marcadas como sobreusadas.
- **Modo inspección:** botón en la barra; superpone nombres de token, se cierra con `Esc`.
- **Accesibilidad:** `prefers-reduced-motion` deja el fondo estático y sin paralaje; foco visible; objetivos de 44 px.
- **Límites del mock:** las fuentes se cargan de la web (si no hay red, se ven fuentes de respaldo); solo hay versión oscura; el plan advertía contra "dark mode con degradado violeta", así que el morado se usa como atmósfera y un único acento, sin texto degradado.

## 2. Contraste (WCAG 2.x, calculado)

| Combinación | Texto | Acento | Texto secundario |
| --- | --- | --- | --- |
| A claro / oscuro | 15,3 / 15,7 | 5,1 / 7,4 | 5,4 / 6,6 |
| B claro / oscuro | 15,9 / 15,7 | 5,2 / 9,7 | 5,6 / 6,8 |
| C claro / oscuro | 15,0 / 16,0 | 5,8 / 7,7 | 5,6 / 6,8 |

Todo ≥ 4,5. Pendiente: verificar bordes y estados de foco (≥ 3:1) en los componentes reales.

## 3. Tokens (dirección A; las otras cambian solo valores)

Tres niveles, para poder mostrar el cambio de marca en vivo con solo reasignar el nivel semántico.

- **Primitivos:** `sand-50…900`, `terracotta-300/500/700`, escala de espacio 4 px (`space-1…12`), radios, duraciones (`120/200/320 ms`).
- **Semánticos:** `color.bg`, `color.ink`, `color.muted`, `color.line`, `color.accent`, `color.accent-on`, `color.focus`.
- **De componente:** `button.radius`, `card.border`, `chip.font`.

| Token semántico | Claro | Oscuro |
| --- | --- | --- |
| `color.bg` | `#F6F2EA` | `#17140F` |
| `color.ink` | `#1F1B16` | `#F2EDE3` |
| `color.muted` | `#6B6256` | `#A39A8C` |
| `color.line` | `#D9D1C2` | `#383227` |
| `color.accent` | `#B4400A` | `#F08A55` |

Tipografía: Display 40–56 px / 1,1; cuerpo 16–18 px / 1,55; mono 12–13 px para etiquetas. Fuentes autoalojadas, `font-display: swap`.

## 4. Componentes base

Button (primario, secundario, texto) · Chip · Tag de inspección · Card de caso (grande y medio) · Tabla de decisiones · Línea de tiempo · Bloque de diagrama · Navegación + selector de tema/idioma · Paleta de comandos. Cada uno con estados: reposo, hover, foco visible, activo, deshabilitado, y variante `reduced-motion`.

## 5. Pantallas a diseñar tras elegir dirección

1. **Home** (7 secciones del plan): Hero, prueba rápida, casos, cómo trabajo, trayectoria, stack, contacto.
2. **Caso de estudio** (plantilla de 8 bloques), usando Nido como modelo.
3. **Modo inspección:** botón fijo; al activarlo se superponen etiquetas mono con el nombre del componente y del token en cada bloque (como el `Hero · text.display` del mock). Se cierra con `Esc`.
4. **Cambio de marca en vivo:** 2–3 temas solo reasignando tokens semánticos (A, B, C pueden ser esos temas).

## 6. Movimiento y accesibilidad

- Entradas de 120–320 ms, solo `opacity` y `transform`; nada que retrase el contenido.
- `prefers-reduced-motion`: sin desplazamientos, solo cambios de opacidad o ninguno.
- Foco visible 2 px con `color.focus`; navegación completa por teclado; modo inspección operable con teclado y anunciado a lectores de pantalla.
- Metas: Lighthouse ≥ 95, LCP < 2,5 s, WCAG 2.2 AA.

## 6.1 Decisiones que necesito de ti

1. **Dirección visual:** A (recomendada), B o C.
2. **Temas en vivo:** ¿usar las tres direcciones como temas del cambio de marca, o definir temas aparte?
3. **Tipografía:** ¿Geist o prefieres otra de las propuestas?
4. **Idioma:** ES/EN confirmado en el plan; ¿el selector va en la barra superior?
5. Siguiente paso tras tu elección: mocks completos de Home, caso Nido y modo inspección.

## 7. Actualización: Hero orbital (v2)

Alejandro no quiere que el Hero lo encasille en una sola etiqueta. [diseno/direccion-d-galaxia-v2.html](diseno/direccion-d-galaxia-v2.html) reemplaza el Hero anterior:

- Su nombre es el titular, con entrada enmascarada por líneas.
- Los proyectos son planetas en órbita 2.5D (Nido, Shaddai, SunnyCast, PrebelIA y este sitio), cada uno de otra plataforma. Al elegir uno se lee de qué va; la órbita se detiene.
- El centro reserva el espacio de su foto.
- Animaciones: nombre con máscara, anillo que se dibuja, planetas que salen del centro, órbita lenta, paralaje del puntero y fondo de luz. Con `prefers-reduced-motion` todo queda estático.
- Verificado en el navegador integrado: sin errores de consola; modo inspección y selección de planeta funcionan. Corregí un fallo donde la inspección movía los planetas.

## 8. Estado para aprobación (puerta 3)

**Aprobado:** dirección D · Galaxia, Hero orbital, home con scroll narrativo, plantilla del caso Nido, ES/EN con selector en la barra, temas en vivo (Galaxia + 2 variantes).

**Abierto:**
1. **Tipografía.** Propuestas para probar, todas distintas de las marcadas como sobreusadas:
   - Display *Unbounded* o *Syne* + texto *Hanken Grotesk* + mono *Martian Mono*
   - Display *Familjen Grotesk* + texto *Onest* + mono *Spline Sans Mono*
   - O la tuya: dime una referencia.
2. Variante clara y tercera variante de tema (propuesta: "Aurora" verde-rosa y "Amanecer" claro lila).
3. Tus capturas de Nido y tu foto.
4. Modo inspección en el caso de estudio y mocks de los otros 4 casos con la misma plantilla.

La puerta 3 se cierra cuando la tipografía quede elegida y las variantes de tema definidas; después empieza la Etapa 4 (código).

## 9. Temas en vivo (definidos)

| Token | Galaxia | Aurora | Amanecer |
| --- | --- | --- | --- |
| `color.bg` | `#0B0716` | `#07130F` | `#F6F1FB` |
| `color.ink` | `#EDE9FB` | `#E6F5EE` | `#1E1433` |
| `color.muted` | `#A79FC9` | `#9CBBAD` | `#5A5074` |
| `color.accent` | `#B79CFF` | `#5EEAB4` | `#6D3FD6` |
| `color.accent-on` | `#0B0716` | `#07130F` | `#FFFFFF` |
| `color.focus` | `#F2A8E0` | `#F9A8D4` | `#B4137F` |

Cambian también el fondo de luz y las estrellas (en Amanecer, pliegues pastel sobre fondo claro). Los planetas conservan su color propio en los tres temas. Selector accesible en la barra; en móvil se oculta el menú de secciones para que quepa.
