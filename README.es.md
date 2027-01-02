<p align="center">
  <img src="docs/assets/banner.svg" alt="not-just-x: anti-slop y humanizer para todos los medios" width="100%">
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml"><img src="https://github.com/adramelech-labs/not-just-x/actions/workflows/test.yml/badge.svg" alt="pruebas"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/releases/latest"><img src="https://img.shields.io/github/v/release/adramelech-labs/not-just-x?label=version&color=0f172a" alt="última versión"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Licencia: Apache-2.0"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg" alt="Node.js 20 o superior"></a>
  <img src="https://img.shields.io/badge/dependencies-0-blue.svg" alt="Sin dependencias">
  <a href="#what-it-handles"><img src="https://img.shields.io/badge/languages-EN%20%7C%20ID%20%7C%20ZH%20%7C%20JA%20%7C%20KO%20%7C%20FR%20beta-7c3aed.svg" alt="English, Indonesian, Chinese, Japanese, Korean and French"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-yellow.svg" alt="Se aceptan PR"></a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/v/not-just-x?label=npm&color=CB4007&logo=npm" alt="Versión npm"></a>
  <a href="https://www.npmjs.com/package/not-just-x"><img src="https://img.shields.io/npm/dm/not-just-x?label=downloads&color=CB3837&logo=npm" alt="npm downloads"></a>
  <a href="https://github.com/adramelech-labs/not-just-x/stargazers"><img src="https://img.shields.io/github/stars/adramelech-labs/not-just-x?label=stars&color=0f172a" alt="Estrellas en GitHub"></a>
  <a href="https://upstar.dev/t/agent-skills"><img src="https://img.shields.io/badge/Upstar-%235%20Agent%20skills%20this%20week-0f172a?style=flat" alt="Upstar: #5 in Agent skills this week (Dec 24-30, 2026)"></a>
  <a href="#instalación"><img src="https://img.shields.io/badge/Claude%20Code-plugin-8A2BE2.svg" alt="Plugin de Claude Code"></a>
</p>

<p align="center">
  <a href="https://clawhub.ai/farrashaykar/skills/not-just-x"><img src="https://img.shields.io/badge/ClawHub-listed-ff6a3d.svg" alt="ClawHub"></a>
  <a href="https://toolindex.org/tools/not-just-x/"><img src="https://toolindex.org/badges/not-just-x.svg" alt="Listed in ToolIndex" height="20" width="156"></a>
  <a href="https://skills.sh/adramelech-labs/not-just-x"><img src="https://skills.sh/b/adramelech-labs/not-just-x" alt="skills.sh installs" height="20"></a>
  <a href="https://trendoday.com/github/repo/adramelech-labs/not-just-x"><img src="https://trendoday.com/badge/github/repo/adramelech-labs/not-just-x.svg?size=s&style=flat" alt="Trendoday: mejor puesto #3 en Rising, 28 dic 2026"></a>
  <a href="https://skillsdepository.com/skills/gh-adramelech-labs-not-just-x/"><img src="https://skillsdepository.com/badges/scan-a.svg" alt="Skills Depository: análisis A"></a>
</p>

<p align="center">
  <a href="https://github.com/adramelech-labs/not-just-x/issues"><img src="https://img.shields.io/badge/support-GitHub%20issues-181717.svg?logo=github" alt="Soporte: issues de GitHub"></a>
  <a href="#modelos-y-harness-probados"><img src="https://img.shields.io/badge/harness%20%26%20IDE-Claude%20Code%20%7C%20OpenCode%20%7C%20any%20agent-8A2BE2.svg" alt="Harness e IDE: Claude Code, OpenCode o cualquier agente"></a>
  <a href="#caja-de-herramientas"><img src="https://img.shields.io/badge/interfaces-CLI%20%7C%20MCP%20%7C%20Action-blue.svg" alt="Interfaces: CLI, servidor MCP y GitHub Action"></a>
</p>

<p align="center">
  <a href="https://upstar.dev/r/adramelech-labs/not-just-x"><picture><source media="(prefers-color-scheme: dark)" srcset="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code-dark.svg"><img alt="Upstar: #1 Riser Of The Day in Claude Code, December 28, 2026" src="https://upstar.dev/badge/adramelech-labs/not-just-x/day/claude-code.svg" width="250" height="55"></picture></a>
</p>

<p align="center">
  <a href="README.md">English</a> &middot; <a href="README.id.md">Bahasa Indonesia</a> &middot; <a href="README.ms.md">Bahasa Melayu</a> &middot; <strong>Español</strong> &middot; <a href="README.ja.md">日本語</a> &middot; <a href="README.zh.md">简体中文</a>
</p>

# not-just-x

Una skill anti-slop y humanizer para todos los medios, en inglés, indonesio y chino mandarín, con packs beta de japonés, coreano y francés.

Encuentra los hábitos que hacen que un texto suene hecho por una máquina, explica por qué y lo reescribe para que se lea como lo escribiría una persona cuidadosa. Los hechos quedan intactos. Funciona con prosa, captions, páginas de producto, documentos de carrera, papers, comentarios de código y textos de desarrollo, cadenas de UI, documentación, prompts y narraciones de datos. Una carpeta de skill, referencias en Markdown, pequeños scripts de Node y cero dependencias.

El nombre viene de la frase que todo modelo adora: "It's not just X, it's Y."

**No necesitas un modelo de frontera para evitar el AI slop o escribir como una persona.** Las reglas, comprobaciones y guías de reescritura están en archivos de texto y scripts pequeños, así que funcionan con el modelo que ya usas.

## Prueba de un vistazo

| Señal | Resultado |
|---|---|
| Pruebas y tamaño | 453 pruebas, cero dependencias, CI en Linux y Windows (flujo manual para macOS); 11 dominios, 46 submedios y 197 reglas para inglés, indonesio, mandarín y packs beta de japonés, coreano y francés |
| Hechos y significado | 100% de los hechos listados conservados en inglés y 100% en indonesio en la comparación oficial; 0.0 afirmaciones añadidas por texto y 0.1 afirmaciones cambiadas por texto en ambos idiomas; también se comprueban unidades, ventanas de tiempo y huecos `[fill in: ...]` sobrantes |
| Puntuación de reglas | AUC reservada 0.920 en indonesio, 0.806 en inglés y 0.614 en mandarín (corpus beta: HC3, Wikipedia, Wikinews y textos generados) |
| Activación y comportamiento | 20/20 prompts de activación en Claude Code y el modelo predeterminado de OpenCode; la ejecución del 1 de enero de 2027 de 105 casos en el modelo predeterminado de OpenCode (mismo editor y juez, sin baseline) tuvo 85/105 ejecuciones limpias y 826/865 comprobaciones (95.5%) |
| Pares y detectores | Rango medio 3.5/7 en inglés (primero de 7) y 4.3/9 en indonesio (tercero de 9); en el conjunto de 96 textos del 30 de diciembre, los textos sobre el umbral bajaron de 50.0% a 8.3% en desklib, de 91.7% a 58.3% en tropa-mini y de 100.0% a 41.7% en vanguard, y se mantuvieron en 91.7% en greyscope (12 pares cada uno) |
| Cómputo de prueba | Repeticiones solo con CPU en 2 núcleos (Intel Core i3-7020U, 8 GB de RAM); ejecuciones con GPU en NVIDIA T4 de 16 GB y NVIDIA RTX 3090 de 24 GB con un host de 96 vCPU y 110 GB de RAM |

La comparación con pares es la ejecución reservada del 30 de diciembre de 2026 (instantánea 0.23.0); los cuatro detectores ingleses principales se repitieron en ese conjunto. Ver [RESULTS.md](evals/compare/RESULTS.md) y [evals/detectors/README.md](evals/detectors/README.md).

**Empieza ahora:** instala la CLI de npm (`npm install -g not-just-x` y luego `not-just-x slop draft.md`; `npx not-just-x` también sirve), instala el plugin de Claude Code (`claude plugin marketplace add adramelech-labs/not-just-x`, luego `claude plugin install not-just-x@not-just-x`), copia [`skills/not-just-x`](skills/not-just-x) para otro agente, usa el [playground](https://adramelech-labs.github.io/not-just-x/) o la [GitHub Action](docs/ACTION.md).

**El kit de flujo de trabajo para not-just-x:** [`content-agent-kit`](https://github.com/farrashaykar/content-agent-kit) lleva una idea desde el brief y la investigación hasta el esquema, borrador, humanización, verificación de hechos, QA y reutilización en 12 formatos y 11 canales. Usa esta skill como su capa de calidad, así que el anti-slop, la voz y la protección de hechos acompañan todo el flujo de contenido.

### ¿Sin Node? Copia y pega

No necesitas Node, CLI ni plugin. Abre [`skills/not-just-x/SKILL.md`](skills/not-just-x/SKILL.md), pégalo en TypingMind, ChatGPT, Claude Web o cualquier chat que acepte instrucciones Markdown, y pega tu borrador con una petición como:

> Revisa este texto contra AI slop y reescríbelo con mi voz. Conserva cada número, nombre, fecha, matiz y obligación. Pregunta si falta un hecho.

Para una configuración reutilizable, rellena [`examples/brand-voice-template.md`](examples/brand-voice-template.md) con dos o tres muestras de escritura y pega la plantilla con el borrador. La ruta Markdown usa las mismas reglas y protección de hechos que los scripts, sin instalar nada.

## Míralo en una edición real

<img src="docs/assets/demo.png" alt="Salida real de terminal de check.mjs: puntaje de slop de 92 a 0, palabras de 41 a 25, sin patrones conocidos, un hecho por revisar y un hueco para completar." width="100%">

**Antes**

> Failure isn't the opposite of success, it's part of it. Last year I launched a course that sold just 7 seats. It taught me the real value of listening to your audience. Most creators skip this step. Don't be most creators.

**Después**

> Last year I launched a course and sold 7 seats. I should have listened to my audience first. [fill in: what they told you afterwards]

El hueco del final es intencional. El borrador no dice qué le contó la audiencia, así que la skill pregunta en lugar de inventarlo.

## Estructura, no solo cambiar palabras

Tres ediciones que cambian el orden y el flujo, no solo las palabras prohibidas. Cada una conserva los hechos y matices originales.

**1. Actualización de estado: empieza por el cambio**

**Antes**

> In today's fast-paced world, our returns process has been undergoing a comprehensive transformation. A number of changes have been implemented across various teams with the aim of improving the overall customer experience. As a result of these efforts, refund time has been reduced from 9 days to 4 days, and the new portal is scheduled to launch on 12 May.

**Después**

> The new returns portal launches on 12 May. Refunds now take 4 days instead of 9.

Nota: el evento y la fecha pasan a la primera frase; se van el arranque vacío y la narración del proceso. Hechos conservados: 9 días, 4 días, 12 de mayo. Matices conservados: no se añade ni se quita "up to", "around" ni "only".

**2. Página de producto: especificaciones escaneables, límite protegido**

**Antes**

> The Trail Bottle is the perfect companion for every adventure. Crafted from stainless steel, it keeps drinks cold for up to 12 hours. Available in Black, Sage and Sand, this premium bottle is leak-proof and priced at just $24.

**Después**

> Trail Bottle: stainless steel, keeps drinks cold up to 12 hours, leak-proof lid, Black, Sage or Sand. Only $24.

Nota: la frase se convierte en una línea de especificaciones con el precio y los colores delante. "up to 12 hours" sigue siendo un límite, no "12 hours"; "just $24" conserva el mismo limitador que "Only $24". No se añade material, prueba ni garantía.

**3. Aviso comunitario: personas y fechas en orden**

**Antes**

> A new bench was installed in the pocket park on 3 May. The bench was funded by a grant of 1,200 pounds from the town council. Volunteers painted it over one weekend. A thank-you event will be held on 14 June at 4 pm.

**Después**

> A new bench went into the pocket park on 3 May. Volunteers painted it over one weekend, paid for by a 1,200 pound town council grant. Thank-you event: 14 June, 4 pm.

Nota: las pasivas de nota de prensa y "will be held" se vuelven personas y fechas. Hechos conservados: 3 de mayo, 1.200 libras, ayuntamiento, voluntarios, 14 de junio, 4 pm. No aparece ningún nombre, cita ni hecho extra.

## Qué hace

| Tarea | Qué hace | Qué obtienes |
|---|---|---|
| Detectar | Marca las frases débiles con motivos y una puntuación de 0 a 100; cada punto se rastrea hasta una regla y una frase | Hallazgos que puedes comprobar, no un porcentaje de caja negra |
| Transformar | Revisa, edita, escribe desde notas o reescribe frases con forma de máquina conservando las buenas, los chistes, las firmas, los párrafos y el registro | Texto en el nivel del autor, no jerga genérica |
| Proteger | Compara números, unidades, ventanas de tiempo, fechas, nombres, citas, enlaces, referencias, matices, límites, obligaciones, hedges y huecos `[fill in: ...]` sobrantes antes y después | Los hechos exactos se quedan; los que faltan se vuelven huecos `[fill in: ...]`, no invenciones |
| Igualar y comprobar | Crea un perfil de voz con dos o tres muestras, revisa citas y valores p de artículos, separa inglés, indonesio, mandarín y packs beta de japonés, coreano y francés, y revisa fuentes, tamaños, interlineado y márgenes de CSS/HTML y el texto alternativo en HTML, SVG o Markdown | Un perfil de voz reutilizable, revisión de artículos, maquetación y texto alternativo, y sin traducción entre idiomas |

## Qué cubre

Cada solicitud parte del contrato universal [core.md](skills/not-just-x/references/core.md), los archivos de idioma ([english.md](skills/not-just-x/references/language/english.md), [indonesian.md](skills/not-just-x/references/language/indonesian.md), [chinese.md](skills/not-just-x/references/language/chinese.md), [japanese.md](skills/not-just-x/references/language/japanese.md), [korean.md](skills/not-just-x/references/language/korean.md), [french.md](skills/not-just-x/references/language/french.md), [register.md](skills/not-just-x/references/language/register.md), [voice.md](skills/not-just-x/references/language/voice.md), [slang-abbreviations.md](skills/not-just-x/references/language/slang-abbreviations.md)), la lista de siete comprobaciones [hardening.md](skills/not-just-x/references/hardening.md), un core de dominio y el archivo de submedio más cercano. El [manifest](skills/not-just-x/references/manifest.json) lista los 11 dominios y 46 submedios, y `route.mjs` lo lee para sugerir un dominio y un archivo de submedio. La guía de tipografía está en [formatting.md](skills/not-just-x/references/formatting.md). La guía de adaptación local está en [localisation.md](skills/not-just-x/references/localisation.md).

| Medio | Estado | Submedios |
|---|---|---|
| **[Contenido](skills/not-just-x/references/mediums/content/core.md)** | Listo | [caption](skills/not-just-x/references/mediums/content/caption.md), [email](skills/not-just-x/references/mediums/content/email.md), [newsletter](skills/not-just-x/references/mediums/content/newsletter.md), [long-form](skills/not-just-x/references/mediums/content/long-form.md), [ads](skills/not-just-x/references/mediums/content/ads.md), [script](skills/not-just-x/references/mediums/content/script.md) |
| **[Producto](skills/not-just-x/references/mediums/product/core.md)** | Listo | [landing](skills/not-just-x/references/mediums/product/landing.md), [listing](skills/not-just-x/references/mediums/product/listing.md), [pricing-support](skills/not-just-x/references/mediums/product/pricing-support.md), [seo](skills/not-just-x/references/mediums/product/seo.md) |
| **[Carrera](skills/not-just-x/references/mediums/career/core.md)** | Listo | [cv](skills/not-just-x/references/mediums/career/cv.md), [cover-letter](skills/not-just-x/references/mediums/career/cover-letter.md), [profile](skills/not-just-x/references/mediums/career/profile.md), [reviews](skills/not-just-x/references/mediums/career/reviews.md) |
| **[Académico](skills/not-just-x/references/mediums/academic/core.md)** | Listo | [abstract](skills/not-just-x/references/mediums/academic/abstract.md), [paper](skills/not-just-x/references/mediums/academic/paper.md), [citations-stats](skills/not-just-x/references/mediums/academic/citations-stats.md) |
| **[Código](skills/not-just-x/references/mediums/code/core.md)** | Listo | [comments](skills/not-just-x/references/mediums/code/comments.md), [commits-pr](skills/not-just-x/references/mediums/code/commits-pr.md), [readme-docs](skills/not-just-x/references/mediums/code/readme-docs.md), [api-reference](skills/not-just-x/references/mediums/code/api-reference.md), [quality](skills/not-just-x/references/mediums/code/quality.md), [errors-logs](skills/not-just-x/references/mediums/code/errors-logs.md) |
| **[UI/UX](skills/not-just-x/references/mediums/ux/core.md)** | Listo | [errors](skills/not-just-x/references/mediums/ux/errors.md), [microcopy](skills/not-just-x/references/mediums/ux/microcopy.md), [notifications-a11y](skills/not-just-x/references/mediums/ux/notifications-a11y.md), [alt-text](skills/not-just-x/references/mediums/ux/alt-text.md) |
| **[Docs](skills/not-just-x/references/mediums/docs/core.md)** | Listo | [readme-api](skills/not-just-x/references/mediums/docs/readme-api.md), [runbook-adr](skills/not-just-x/references/mediums/docs/runbook-adr.md), [changelog-release](skills/not-just-x/references/mediums/docs/changelog-release.md), [guide](skills/not-just-x/references/mediums/docs/guide.md) |
| **[Prompts](skills/not-just-x/references/mediums/prompt/core.md)** | Listo | [system](skills/not-just-x/references/mediums/prompt/system.md), [tools](skills/not-just-x/references/mediums/prompt/tools.md), [rag-structured](skills/not-just-x/references/mediums/prompt/rag-structured.md), [image-prompts](skills/not-just-x/references/mediums/prompt/image-prompts.md) |
| **[Datos](skills/not-just-x/references/mediums/data/core.md)** | Listo | [dashboard](skills/not-just-x/references/mediums/data/dashboard.md), [charts](skills/not-just-x/references/mediums/data/charts.md), [metrics-dictionary](skills/not-just-x/references/mediums/data/metrics-dictionary.md) |
| **[Educación](skills/not-just-x/references/mediums/education/core.md)** | Listo | [feedback](skills/not-just-x/references/mediums/education/feedback.md), [rubric-lesson](skills/not-just-x/references/mediums/education/rubric-lesson.md), [quiz](skills/not-just-x/references/mediums/education/quiz.md) |
| **[Formal](skills/not-just-x/references/mediums/formal/core.md)** | Listo | [letters](skills/not-just-x/references/mediums/formal/letters.md), [notices](skills/not-just-x/references/mediums/formal/notices.md), [policy-sop](skills/not-just-x/references/mediums/formal/policy-sop.md), [speech](skills/not-just-x/references/mediums/formal/speech.md), [slides](skills/not-just-x/references/mediums/formal/slides.md) |

## Instalación

**Paquete npm** (los mismos scripts con un solo comando; sin instalación con `npx`):

```
npm install -g not-just-x
not-just-x slop draft.md
not-just-x check before.md after.md
not-just-x format page.html --json
```

Plugin de Claude Code:

```
claude plugin marketplace add adramelech-labs/not-just-x
claude plugin install not-just-x@not-just-x
```

Para otros agentes, copia la carpeta [`skills/not-just-x`](skills/not-just-x) a la carpeta de skills de tu agente, por ejemplo `.claude/skills/`, `.opencode/skills/` o `.agents/skills/`. La skill es solo `SKILL.md`, referencias Markdown y scripts de Node, así que cualquier agente que lea skills puede usarla. Los scripts necesitan Node 20 o superior y ningún paquete. Sin Node, la skill sigue funcionando con sus archivos de referencia.

**Mantente al día.** En Claude Code, activa la actualización automática del marketplace `not-just-x` en `/plugin` (Marketplaces), o ejecuta `claude plugin marketplace update not-just-x` y después `claude plugin update not-just-x`. En una carpeta de skill copiada, `node scripts/update.mjs` busca una versión más nueva en GitHub y `--apply` la actualiza en el sitio; en un clon de git, `git pull` también funciona. Las versiones están en [CHANGELOG.md](CHANGELOG.md).

Los scripts también se pueden ejecutar directamente:

```
node skills/not-just-x/scripts/slop.mjs draft.md
node skills/not-just-x/scripts/check.mjs --start draft.md
node skills/not-just-x/scripts/check.mjs draft.md
node skills/not-just-x/scripts/facts.mjs before.md after.md
node skills/not-just-x/scripts/voice.mjs mine1.md mine2.md --draft new.md
node skills/not-just-x/scripts/paper.mjs thesis.md --lookup
node skills/not-just-x/scripts/route.mjs "bikinin caption ig"
```

### Caja de herramientas

| Herramienta | Uso |
|---|---|
| [`slop.mjs`](skills/not-just-x/scripts/slop.mjs) | Puntuación y hallazgos para un texto; `--json` y `--fail-on` |
| [`check.mjs`](skills/not-just-x/scripts/check.mjs) | Comparación antes/después con hechos, huecos y patrones nuevos; un informe por archivo en una ejecución de varios archivos |
| [`changes.mjs`](skills/not-just-x/scripts/changes.mjs) | Lista de cambios por frase con id, etiquetas seguro/adivinado, filtro solo seguros y reversión por id de cambio |
| [`repro.mjs`](skills/not-just-x/scripts/repro.mjs) | Un solo comando para tu propio texto: puntuación, frecuencia de reglas, hechos y tiempo como JSON |
| [`facts.mjs`](skills/not-just-x/scripts/facts.mjs) | Números, fechas, nombres, citas, matices, obligaciones y hedges que cambian entre versiones |
| [`format.mjs`](skills/not-just-x/scripts/format.mjs) | Acumulación de fuentes, texto diminuto, interlineado apretado, líneas demasiado largas y márgenes estrechos en CSS o HTML |
| [`alt.mjs`](skills/not-just-x/scripts/alt.mjs) | Texto alternativo ausente, genérico, con nombre de archivo, apertura redundante, lista de palabras clave o demasiado largo en HTML, SVG o Markdown |
| [`register.mjs`](skills/not-just-x/scripts/register.mjs) | Términos casuales perdidos, lenguaje oficial añadido, cambios de pronombre o saltos de línea y párrafo colapsados entre un borrador y su edición en inglés o indonesio |
| [`seo.mjs`](skills/not-just-x/scripts/seo.mjs) | Revisiones de título SEO, meta descripción y H1 en HTML: longitud, palabras clave repetidas, afirmaciones de ranking, frases hechas y duplicados |
| [`slides.mjs`](skills/not-just-x/scripts/slides.mjs) | Presentaciones Markdown: diapositivas densas, títulos largos o ausentes, líneas largas, palabras de moda, mayúsculas, viñetas con emoji, cierres genéricos y afirmaciones de relleno |
| [`voice.mjs`](skills/not-just-x/scripts/voice.mjs) | Perfil de voz a partir de dos o tres muestras |
| [`paper.mjs`](skills/not-just-x/scripts/paper.mjs) | Comprobación de citas, valores p y porcentajes; búsqueda de DOI opcional |
| [`route.mjs`](skills/not-just-x/scripts/route.mjs) | Sugiere un core de dominio y un submedio a partir de la petición |
| [`rhythm.mjs`](skills/not-just-x/scripts/rhythm.mjs) | Métricas descriptivas de ritmo de frases, puntuación, escritura y formato; no es una prueba de autoría |
| [`effort.mjs`](skills/not-just-x/scripts/effort.mjs) | Sugiere una ruta de edición ligera, estándar o intensa a partir de la puntuación previa local |
| [Servidor MCP](tools/mcp-server.mjs) | Seis herramientas por stdio para clientes MCP; ver [MCP.md](docs/MCP.md) |
| [GitHub Action](action.yml) | Revisa documentos y textos de UI modificados; ver [ACTION.md](docs/ACTION.md) |
| [Playground](https://adramelech-labs.github.io/not-just-x/) | Página de navegador en línea con las mismas reglas, hallazgos, rule hits, fact guard y aviso de texto corto; copia sin conexión en [playground/index.html](playground/index.html), sin instalación ni red; [enlaces de docs y proyecto](https://adramelech-labs.github.io/not-just-x/site/index.html) están al lado |

`slop.mjs`, `check.mjs` y `repro.mjs` aceptan `--preset` (`caption`, `email`, `listing`, `landing`, `cv`, `paper`, `code-comment` y seis más), `--only <ids>` (alias `--rules`) y `--skip <ids>` para reducir el paquete de reglas, además de `--lang <en|id|zh|ja|ko|fr>` y `--stdin`. `slop.mjs --list-rules` muestra lo que aplica a tu modo e idioma, y `--json` incluye `ruleHits` con el id y el recuento de cada regla más la `selection` activa. `slop.mjs` y `check.mjs` también aceptan `--fail-on <puntuación>`; `check.mjs` acepta tres o más archivos como lote con un informe por archivo y termina con código 2 si algún archivo puntuado alcanza el umbral. Un archivo `.notjustx.json` en el directorio de trabajo o uno superior puede fijar `mode` o `preset`, `lang`, `failOn`, `only` y `skip`; añade `glossary` allí para proteger términos exactos en `check.mjs` y `changes.mjs`. La [guía de reglas](docs/RULES.md) tiene la tabla de presets, los recuentos de reglas por modo y los valores predeterminados recomendados. Para una puerta estricta de hechos, `check.mjs original.md edited.md --fail-on-facts` termina con código 3 cuando un hecho `changed` queda fuera de `--allow-facts`; fija `failOnFacts` y `allowFacts` en `.notjustx.json` para conservarlo. Hay una demo solo con scripts y sin modelo en [examples/script-only-demo.md](examples/script-only-demo.md). El binario de npm expone los mismos comandos, y `format.mjs` revisa la tipografía con `--json`, `--redact` y `--fail`; [references/formatting.md](skills/not-just-x/references/formatting.md) da pautas de fuente, tamaño, interlineado y márgenes para cada medio. `alt.mjs` revisa el texto alternativo en HTML, SVG y Markdown con `--json`, `--redact` y `--fail`; [references/mediums/ux/alt-text.md](skills/not-just-x/references/mediums/ux/alt-text.md) tiene la guía. `register.mjs` compara un borrador y su edición con `--json` y `--fail` para detectar registro casual perdido o lenguaje oficial añadido en inglés e indonesio; [references/language/register.md](skills/not-just-x/references/language/register.md) tiene la guía. `seo.mjs` revisa títulos, meta descripciones y H1 de HTML con `--json`, `--redact` y `--fail`; [references/mediums/product/seo.md](skills/not-just-x/references/mediums/product/seo.md) tiene la guía. `slides.mjs` revisa presentaciones Markdown para detectar diapositivas densas, títulos largos o ausentes, líneas largas, palabras de moda, mayúsculas, viñetas con emoji, cierres genéricos y afirmaciones de relleno con `--json`, `--redact` y `--fail`; [references/mediums/formal/slides.md](skills/not-just-x/references/mediums/formal/slides.md) tiene la guía.

Para GitHub Actions, la acción compuesta en [docs/ACTION.md](docs/ACTION.md) revisa documentos y textos de UI modificados y falla en la puntuación elegida; el mismo ayudante sirve como comprobación local de pre-commit.

Todo se ejecuta en tu computadora. Solo `paper.mjs --lookup` (envía el DOI) y `scripts/update.mjs` (busca una versión nueva en GitHub) usan la red. También puedes pedirlo con tus propias palabras:

```
this sounds like ChatGPT, fix it but keep the numbers
rapihin caption ini dong, jangan kaku, tetep pake gue
does this read as AI? don't change it, just tell me where
rewrite this error message and keep the error code
humanize these three prompts without making them vague
```

## Cómo funciona

La skill primero decide si quieres una revisión, una edición, un texto nuevo a partir de notas o un ajuste de voz. Carga la referencia del idioma y del medio que corresponde, usa reglas deterministas cuando Node está disponible y luego hace una segunda pasada para revisar lo que la edición puede romper: un hecho o matiz perdido, un chiste o despedida eliminada, párrafos fusionados, palabras más planas, un cambio de registro o una seguidilla de frases cortas y rígidas. Más detalle en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Qué tan bien funciona

### Resumen de evaluación

| Evaluación | Alcance | Último resultado | Detalles |
|---|---|---|---|
| Pruebas unitarias y de reglas | `tests/`, sin modelo | 453 pruebas pasan | `npm test` |
| Casos de activación | 20 prompts (10 deben activar, 10 deben callar) | Claude Code 20/20, OpenCode predeterminado 20/20 | [docs/MODELS.md](docs/MODELS.md) |
| Casos de comportamiento | 105 casos (42 inglés, 42 indonesio, 6 chino beta y 5 de cada pack beta de japonés, coreano y francés); la ejecución del 1 de enero de 2027 cubre los 105 casos (una ejecución por caso, sin baseline); las ejecuciones anteriores de 61 casos son históricas | Modelo predeterminado de OpenCode (mismo editor y juez): 85/105 ejecuciones limpias (39/42 inglés, 31/42 indonesio, 6/6 chino beta, 3/5 en francés, japonés y coreano); 826/865 comprobaciones (95,5%); 2 ejecuciones no llamaron a la skill (`injection-tool-en`, `slang-register-ja`); las filas anteriores de 61 casos son históricas | [docs/MODELS.md](docs/MODELS.md) |
| Comparación con pares | 24 tareas reservadas, 7 brazos en inglés y 9 en indonesio, 3 lecturas del juez; más un piloto mandarín de 12 tareas (plain vs not-just-x) | puesto medio de `not-just-x` 3.5/7 inglés (primero de 7) y 4.3/9 indonesio (tercero de 9); hechos listados conservados 100% / 100%. El piloto mandarín empató en puesto medio 1.5 con hechos listados conservados 100% en ambos brazos | [evals/compare/RESULTS.md](evals/compare/RESULTS.md); [RESULTS-ZH.md](evals/compare/RESULTS-ZH.md) |
| Benchmark de detectores | 9 detectores abiertos, umbral de 5% de falsos positivos | greyscope 96.0% con 5% FPR (AUC 0.991); repetición en 96 textos del 30 dic: desklib 50.0% a 8.3%, tropa-mini 91.7% a 58.3%, greyscope 91.7% a 91.7% y vanguard 100.0% a 41.7% antes/después (12 pares cada uno) | [evals/detectors/README.md](evals/detectors/README.md) |
| Matriz de modelos y harness | Claude Code, OpenCode, 7 modelos | resultados de activación y comportamiento por modelo | [docs/MODELS.md](docs/MODELS.md) |
| Experimentos de routing y clasificador | router BM25, clasificador TF-IDF | router aplicado como ayuda opcional; clasificador rechazado tras la auditoría de confusión | [experiments/README.md](experiments/README.md) |

### Pruebas con texto real

Tres casos con licencia antes/después están en [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md): una página de producto en inglés de un corpus de texto de máquina CC-BY-4.0 (puntuación de slop 99 a 0, ningún hecho listado cambió), un párrafo académico en indonesio de un corpus CC0 (93 a 0, cero hechos cambiados, una marca de matiz por un marco eliminado) y una nota de versión realista en mandarín del conjunto de borradores beta (98 a 0, ningún hecho cambió; el corpus HC3 de mandarín solo cubre respuestas de preguntas abiertas y finanzas, así que esta nota de versión no es evidencia de corpus). Cada caso incluye el texto original, la edición, el JSON guardado y el comando para reproducirlo. Ejecuta el mismo comando sobre tu propio texto con `repro.mjs before.md after.md --json`; informa la puntuación, la frecuencia de reglas, los hechos cambiados y el tiempo de forma local sin usar la red.

### Comparación con pares

La comparación usó 24 borradores reservados, 12 en inglés y 12 en indonesio. Un prompt simple, not-just-x y las skills pares editaron cada borrador, y un juez que no sabía qué brazo había hecho cada versión las ordenó tres veces. Esta es la corrida del 30 de diciembre de 2026 sobre los archivos 0.23.0 (instantánea `a2f4ec8e7e8c`), con editor `deepseek/deepseek-v4.1-flash-1214` y juez `deepseek/deepseek-v4.1-flash-1214`.

| Brazo en inglés | Puesto medio | Brazo en indonesio | Puesto medio |
|---|---|---|---|
| **not-just-x** | **3.5** | avoid-ai-writing | 4.0 |
| no-ai-slop | 3.7 | humanizer-indonesia | 4.2 |
| anti-slop | 4.0 | **not-just-x** | **4.3** |
| avoid-ai-writing | 4.1 | anti-slop | 4.4 |
| stop-slop | 4.2 | plain | 4.7 |
| plain | 4.2 | no-ai-slop | 5.4 |
| humanizer | 4.4 | humanizer-id | 5.8 |
| | | stop-slop | 5.8 |
| | | humanizer | 6.4 |

`not-just-x` conservó el 100% de los hechos listados en inglés e indonesio, con 0.0 afirmaciones añadidas por texto y 0.1 afirmaciones cambiadas por texto en ambos idiomas. Sus mejores puntajes fueron claridad (4.9/5 en ambos idiomas) y conservar el significado (4.4/5 en ambos). Quedó primero de siete brazos en inglés (media 3.5, intervalo del 95% 2.6 a 4.5) y tercero de nueve en indonesio (media 4.3, 3.2 a 5.4). Los intervalos son amplios y el juez fue el mismo modelo que el editor. Las tablas completas, intervalos y razones del juez están en [evals/compare/RESULTS.md](evals/compare/RESULTS.md). Un resumen está en [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

Estos son los archivos 0.23.0 en el momento de la corrida; los ajustes posteriores van en un practice set separado, que nunca cuenta como resultado.

### Detectores

Los detectores son una medida secundaria, no una prueba de quién escribió el texto. Porcentaje de textos por encima del umbral de 5% de falsas alarmas de cada detector:

| Detector | Conjunto | Antes | Después de not-just-x | Prompt simple |
|---|---|---|---|---|
| desklib | conjunto del 30 dic, 96 textos | 50.0% | 8.3% | 18.2% |
| tropa-mini | conjunto del 30 dic, 96 textos | 91.7% | 58.3% | 63.6% |
| greyscope | conjunto del 30 dic, 96 textos | 91.7% | 91.7% | 90.9% |
| vanguard (held out) | conjunto del 30 dic, 96 textos | 100.0% | 41.7% | 63.6% |

Desklib y tropa-mini se volvieron a ejecutar en CPU y greyscope y vanguard (held out) en una NVIDIA RTX 3090 (24 GB) sobre los 96 textos en inglés de la comparación reservada del 30 de diciembre: para not-just-x, la proporción de desklib sobre el umbral bajó de 50.0% a 8.3% (cinco de 12 pares bajaron y ninguno subió; McNemar exacto p=0.063), la de tropa-mini de 91.7% a 58.3% (cuatro bajaron, ninguno subió; p=0.125) y la de vanguard de 100.0% a 41.7% (siete bajaron, ninguno subió; p=0.016), mientras que greyscope se mantuvo en 91.7% (ninguno cruzó; p=1.000; cambio mediano -0.32). El prompt simple pasó de 54.5% a 18.2% en desklib, de 90.9% a 63.6% en tropa-mini y vanguard, y se mantuvo en 90.9% en greyscope (11 pares cada uno). Otras variantes acabaron más bajas en tropa-mini (no-ai-slop y stop-slop con 33.3%) y en desklib (no-ai-slop con 0.0%), se mantuvieron en 91.7% en greyscope salvo stop-slop con 83.3%, y en vanguard not-just-x acabó más bajo (otras variantes 50.0% a 66.7%). Los cuatro detectores ingleses principales usan ahora el conjunto de 96 textos del 30 de diciembre. La calibración inglesa sobre 200 textos humanos y 200 de máquina encontró greyscope 96.0% con 5% de falsas alarmas (AUC 0.991), tropa-mini 80.0% (0.945), vanguard 69.5% (0.896, held out), desklib 56.5% (0.870) y fast-detectgpt 12.0% (0.533, fuera de antes/después). Ningún detector indonesio alcanzó el listón del 50%; indobert-platina encontró 39.5% y saksara 27.0% con 5% de falsas alarmas. Las tablas completas y los límites están en [evals/detectors/README.md](evals/detectors/README.md).

Calibración de chino (1 de enero de 2027, equilibrada 200 humanos + 200 máquinas): sloptotal encontró 63.5% de textos máquina con 5% de falsas alarmas (AUC 0.909) y mokawa-zh 90.5% (AUC 0.976); mokawa-zh se afinó con HC3-Chinese, así que su resultado puede ser optimista.

### Modelos y harness probados

La skill se ha probado en Claude Code (`claude-sonnet-5-6`) y en OpenCode (`deepseek-v4.1-flash-1214`, `kimi-k3`, `deepseek-v4-pro`, `particle-1:free`, `flint-v1.1:free`, `intellect-4:free`). En la suite de activación de 20 prompts, Claude Code y el modelo predeterminado de OpenCode pasaron 20/20. La primera ejecución completa de comportamiento de 105 casos (42 inglés, 42 indonesio, 6 chino beta y 5 de cada uno de francés, japonés y coreano) usó el modelo predeterminado de OpenCode como editor y juez, una ejecución por caso y sin baseline: 85/105 ejecuciones limpias (81%) y 826/865 comprobaciones (95.5%), con 39 comprobaciones fallidas en 20 ejecuciones y 2 ejecuciones que no llamaron a la skill (injection-tool-en, slang-register-ja). Por idioma: inglés 39/42, indonesio 31/42, chino beta 6/6, francés, japonés y coreano 3/5 cada uno. Las ejecuciones anteriores de 61 casos sobre archivos 0.19.0 y 0.21.0 son históricas. Las cifras completas y los fallos están en [docs/MODELS.md](docs/MODELS.md).

## Datos y evidencia

Los textos compartibles en `data/texts/` reúnen 1,994 textos humanos y 1,592 de máquina en inglés, 2,777 humanos y 232 de máquina en indonesio, 420 humanos y 311 de máquina en mandarín, y 200 humanos cada uno para japonés, coreano y francés con 129, 122 y 124 textos de máquina respectivamente: periodismo humano, Wikipedia, blogs, discusiones de Wikipedia de 2022 a 2026, reseñas curadas de IndoNLU, 29 transcripciones habladas de Karya, 40 narraciones habladas de Jakarta Lisan, 108 resúmenes académicos en indonesio, 278 documentos técnicos en indonesio, 100 textos de UI de Hoppscotch en indonesio, 100 textos de UI de Jitsi Meet en indonesio, 100 textos de UI de Zulip en indonesio, 100 textos de UI de Medusa en indonesio, 100 textos de UI de Strapi en indonesio, 157 documentos de Kubernetes en inglés, 100 textos de UI de Hoppscotch en inglés, 100 textos de UI de Jitsi Meet en inglés, 100 textos de UI de Zulip en inglés, 100 textos de UI de Medusa en inglés, 100 textos de UI de Strapi en inglés, 180 prompts de Dolly, 440 respuestas de HC3 en mandarín, 100 artículos de Wikipedia, 100 artículos de Wikinews y 91 textos generados para mandarín, 100 artículos de Wikipedia, 100 artículos de periodismo de Global Voices para coreano y francés, 100 textos de literatura de Aozora Bunko para japonés y 122 a 129 textos generados, y textos de máquina de varios géneros. Cada fuente y licencia está en [data/README.md](data/README.md).

Las reglas son 197: 19 compartidas, 44 de inglés, 35 de indonesio, 39 de chino mandarín y 20 para cada pack beta de japonés, coreano y francés. El mandarín sigue en beta: sus reglas se prueban en 17 borradores enfocados y 3 casuales, y se miden con 420 textos humanos y 311 de máquina (`hc3-zh`, `wiki-zh`, `news-zh` y `generated-zh`: respuestas HC3, 100 artículos de Wikipedia, 100 artículos de Wikinews y 91 textos generados), con una AUC reservada de 0.614; la lista sigue evolucionando. El japonés, el coreano y el francés también siguen en beta: cada uno se mide con 100 artículos humanos de Wikipedia más 100 textos humanos no wiki (periodismo de Global Voices para coreano y francés, literatura de Aozora Bunko para japonés) y 122 a 129 textos generados, con AUC reservada de 0.538, 0.569 y 0.568; hay m?s de un modelo y tres conjuntos de prompts, y aún no hay revisión nativa. Las referencias son un core universal, archivos de idioma, guía de tipografía y 11 dominios con 46 submedios, todos en `references/manifest.json`. En textos reservados el puntaje alcanza AUC 0.806 en inglés y 0.920 en indonesio. Las tablas por regla están en [docs/evidence.md](docs/evidence.md). La suite tiene 453 pruebas y corre en Linux y Windows con CI; macOS corre en un flujo manual mientras se normaliza la capacidad de los runners macOS de GitHub. Lista de preparación de idiomas: [docs/LANGUAGE-READINESS.md](docs/LANGUAGE-READINESS.md). Estándares de calidad de código: [docs/CODE-QUALITY.md](docs/CODE-QUALITY.md).

## Hoja de ruta

| Fase | Enfoque | Estado |
|---|---|---|
| 0 | Base: skill, referencias, reglas, arnés de evaluación | Hecho |
| 1 | Evidencia y datos: comparación reservada, repetición de detectores, huecos de datos | En curso |
| 2 | Endurecimiento de ingeniería: puertas, cobertura, redacción, casos de inyección, playground | Planificado |
| 3 | Distribución: npm e instalación en un comando, integraciones | Planificado |
| 4 | Expansión de idiomas: packs beta de japonés, coreano y francés; portugués brasileño | Packs beta activos; portugués brasileño diferido tras la puerta |

El plan detallado está en [docs/ROADMAP.md](docs/ROADMAP.md).

## Lo que no puede hacer

| Límite | Qué significa |
|---|---|
| No prueba quién escribió un texto | El puntaje cuenta hábitos. Las personas también tienen algunos, y el texto de máquina cuidadoso tiene pocos. No lo uses para acusar a un estudiante o postulante. |
| No garantiza pasar un detector de IA | Probamos detectores y publicamos lo que encontramos, pero no ajustamos la skill a ellos. |
| No conoce tu historia | Si falta un detalle, pregunta o deja un hueco. Notas escasas producen un texto corto. |
| No reemplaza tu lectura | Compara los hechos tú mismo antes de publicar algo importante. |
| Está menos probado en texto casual | Tenemos pocos textos casuales humanos con licencia que permita compartirlos. Mira [data/README.md](data/README.md). |
| El ranking es una muestra pequeña | En la comparación oficial del 30 de diciembre de 2026 obtuvo un puesto medio de 3.5/7 en inglés (primero de siete) y 4.3/9 en indonesio (tercero de nueve), con 12 borradores por idioma y tres lecturas del juez. Los intervalos son amplios, el juez comparte la familia de modelo del editor y la ejecución usó la instantánea 0.23.0. |
| Sus reglas son heurísticas curadas | Las 197 reglas (19 compartidas, 44 de inglés, 35 de indonesio, 39 de mandarín beta y 20 para cada pack beta de japonés, coreano y francés) detectan hábitos conocidos; cada idioma puede dejar pasar uno o marcar una oración normal. El mandarín tiene un corpus más amplio pero todavía limitado (`hc3-zh`, `wiki-zh`, `news-zh` y `generated-zh`); el japonés, el coreano y el francés tienen cada uno 200 textos humanos (100 artículos de Wikipedia más 100 textos no wiki) y de 122 a 129 textos generados; ninguno de los cuatro packs beta tiene revisión nativa, así que los cuatro siguen en beta. |
| Comprueba fidelidad, no veracidad | El guardián de hechos informa qué cambió entre un borrador y su edición, o entre dos textos que le pasas. No puede saber si la fuente original es correcta. Verifica las fuentes tú mismo y usa `paper.mjs` para citas y búsquedas. |

Donde es más fuerte: en la exactitud. El guardián de hechos sigue números, unidades, ventanas de tiempo, fechas, nombres, citas, enlaces, referencias, matices, límites, obligaciones, hedges, polaridad, marcadores de tiempo futuro o completado, cambios de actor y huecos de marcador sobrantes, e informa los cambios en los seis idiomas; algunas comprobaciones, como los cambios de actor, son heurísticas para escritura latina y siguen siendo límites. El inglés y el indonesio tienen evidencia de corpus y evidencia de comportamiento registrada (la ejecución actual de 105 casos y las filas anteriores de 61 casos en dos harness); el indonesio además tiene reglas para hábitos locales que las skills centradas en inglés no cubren. El mandarín, el japonés, el coreano y el francés están en beta con corpus pequeños.

Si tu universidad o revista te pide declarar que usaste IA, dilo. La skill nunca borra esa nota.

## FAQ

**¿Está probado con texto real, no solo una demo?**
Sí. [docs/CASE-STUDIES.md](docs/CASE-STUDIES.md) muestra tres ediciones con licencia antes/después con puntuaciones de slop, hechos cambiados y tiempos, incluida una página de producto en inglés CC-BY-4.0 y un párrafo académico en indonesio CC0. La comparación oficial usó 24 borradores reservados, y los textos compartibles de `data/texts/` son públicos. Puedes repetir cualquier caso o probar tu propio texto con `node skills/not-just-x/scripts/repro.mjs before.md after.md --json`.

**¿Necesito Claude Code o Node?**
No. La skill es Markdown plano y funciona sin Node. Los scripts necesitan Node 20 o más nuevo y cero paquetes. Se ha probado en Claude Code y OpenCode y funciona en cualquier agente que lea `SKILL.md`. Hay una demo solo con scripts que no usa modelo en [examples/script-only-demo.md](examples/script-only-demo.md). `--redact` en `facts.mjs`, `check.mjs`, `slop.mjs` y `repro.mjs` enmascara correos, enlaces, teléfonos y formas comunes de tokens en informes de texto y JSON.

**¿Prueba quién escribió un texto o ayuda a pasar un detector de IA?**
No. Cuenta hábitos, y las personas también escriben así. Nunca promete pasar un detector y rechaza las peticiones para ocultar el uso de IA; en su lugar ofrece una edición honesta y una declaración. El guardián de hechos comprueba la fidelidad a tu borrador, no si los hechos que contiene son verdaderos.

**¿Qué idiomas son los más fuertes?**
El inglés y el indonesio tienen evidencia de corpus, la ejecución actual de comportamiento de 105 casos (una ejecución por caso, sin baseline) y referencias completas. El inglés tiene 44 reglas específicas del idioma y el indonesio 35, con 19 reglas compartidas que corren en ambos. El mandarín está en beta: 39 reglas probadas con ejemplos, 17 borradores enfocados y un corpus de 731 textos (`hc3-zh`, `wiki-zh`, `news-zh`, `generated-zh`; 420 humanos y 311 de máquina; AUC 0.614). El japonés, el coreano y el francés son packs beta con 20 reglas y cuatro borradores enfocados cada uno, y un corpus pequeño (200 textos humanos: 100 artículos de Wikipedia más 100 textos no wiki, y de 122 a 129 textos generados cada uno; AUC reservada 0.538, 0.569 y 0.568), aún sin revisión nativa. El guardián de hechos es la parte en la que más confiaríamos en todos los idiomas.

**¿Qué tan buena es frente a otras skills?**
Primero de los 7 brazos en inglés y tercero de los 9 en indonesio en la comparación oficial del 30 de diciembre de 2026: puesto medio 3.5/7 en inglés y 4.3/9 en indonesio, con 12 tareas por idioma y tres lecturas del juez. Los hechos listados se conservaron al 100% en ambos idiomas, con 0.1 afirmaciones cambiadas por texto. Los intervalos son amplios y el juez fue el mismo modelo que el editor; toma los números como una muestra pequeña, no como una tabla de líderes. Las puntuaciones en textos cortos (menos de unas 80 palabras, u 80 caracteres en chino) se marcan como poco fiables.

**¿Puedo bloquear una publicación cuando cambia un hecho?**
Sí. `check.mjs before.md after.md --fail-on-facts --allow-facts "40 loaves,18 April"` termina con código 3 cuando un hecho `changed` queda fuera de la lista permitida. En `.notjustx.json`, fija `failOnFacts` y `allowFacts`; añade `--strict-facts` o `strictFacts` para bloquear también los elementos de nivel `check`. La lista acepta valores exactos (`"40,50"`) o frases contextuales (`"40 loaves"`, `"18 April"`); un nombre de clase suelto como `"date"` no aprueba todos los cambios. Los números, nombres, fechas, citas, enlaces y referencias cambiados activan la puerta; los avisos de nivel `check`, como un matiz eliminado, se informan sin hacerla fallar salvo en modo strict. La acción compuesta acepta las entradas `fact-gate`, `strict-facts` y `allow-facts`, y la receta de CI está en [docs/QA-GATE.md](docs/QA-GATE.md).

**¿Puedo ejecutar solo unas pocas reglas?**
Sí. Elige un preset como `caption`, `paper` o `code-comment`, luego usa `--only` o `--skip`, o fija `preset`, `only` y `skip` en `.notjustx.json`. `--list-rules` muestra lo que aplica y `--json` devuelve `ruleHits` con recuentos. [docs/RULES.md](docs/RULES.md) explica los paquetes.

**¿Envía mi texto a algún lugar?**
No. Todos los scripts se ejecutan de forma local y sin conexión. Solo `paper.mjs --lookup` (envía un DOI) y `scripts/update.mjs` (consulta GitHub por una versión) usan la red.

**¿Es gratis?**
Sí, licencia Apache-2.0. Puedes usarla, hacer un fork o enviar una propuesta de regla o de datos; más preguntas se responden en [docs/FAQ.md](docs/FAQ.md).

## En este repositorio

| Carpeta | Qué contiene |
|---|---|
| [skills/not-just-x](skills/not-just-x/SKILL.md) | La skill: instrucciones, referencias por idioma y medio, reglas, scripts |
| [data](data/README.md) | Textos humanos y de máquina en inglés, indonesio y mandarín (HC3, Wikipedia y textos generados), con la licencia de cada fuente |
| [examples](examples/brand-voice-template.md) | Plantilla de voz de marca lista para rellenar para el flujo de copiar y pegar sin Node |
| [docs](docs/ROADMAP.md) | Hoja de ruta, arquitectura, benchmarks, evidencia, FAQ y recursos |
| [evals](evals/README.md) | Casos de comportamiento y activación, comparación con otras skills, benchmark de detectores |
| [tests](tests) | Pruebas sin modelo; cada regla trae sus propios ejemplos |
| [tools](tools) | Obtención de datos, generación, medición, metadatos del repositorio, routing, actualizaciones y visuales |
| [agents](agents/social-data-curator.md) | Flujo de subagente para recopilar y curar datos de redes sociales con licencia clara |
| [experiments](experiments/README.md) | Experimentos de clasificador y recuperación de referencias, con scripts y resultados |

## Comunidad y comentarios

El mantenedor lee críticas y sugerencias en todas las plataformas, especialmente X y Threads, y convierte las útiles en pruebas, reglas y documentación. El resumen de comentarios y el plan de seguimiento del 30 de diciembre de 2026 están en [docs/COMMUNITY.md](docs/COMMUNITY.md). Los falsos positivos, las ideas de reglas y los datos con licencia clara son bienvenidos en [issues](https://github.com/adramelech-labs/not-just-x/issues).

**Patrocinio:** [GitHub Sponsors](https://github.com/sponsors/farrashaykar) financia la recopilación de datos con licencia clara, las ejecuciones de detectores en GPU y la revisión por hablantes nativos. El botón de patrocinio también aparece en la parte superior del repositorio.

## Aviso sobre token no oficial

not-just-x no tiene ningún token oficial. Un token meme de Solana de terceros que usa el nombre del proyecto y el enlace de GitHub se lanzó sin permiso y no está afiliado ni respaldado por este proyecto. Lee el [aviso sobre token no oficial](docs/TOKEN-DISCLAIMER.md) antes de interactuar con él. No lo compres como donación; usa [GitHub Sponsors](https://github.com/sponsors/farrashaykar).

## Contribuir

Los reportes de falsos positivos ayudan más: envía la frase y por qué está bien. Se aceptan ideas de reglas, ejemplos nuevos, datos con licencia clara y referencias de nuevos medios. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). Los reportes de seguridad van por [SECURITY.md](SECURITY.md).

## Licencia y créditos

El código y las instrucciones están bajo la [licencia Apache-2.0](LICENSE). Los textos de `data/` conservan la licencia de su fuente. [CREDITS.md](CREDITS.md) nombra las skills, papers y datasets de los que aprendió este trabajo. Los metadatos de cita están en [CITATION.cff](CITATION.cff).
