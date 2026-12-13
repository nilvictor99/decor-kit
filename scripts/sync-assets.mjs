#!/usr/bin/env node

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { SHAPES, svgMarkup } from "../index.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const CHECK_ONLY = process.argv.includes("--check");

function escapeHtml(value) {
  const entities = {
    amp: `${String.fromCharCode(38)}amp;`,
    lt: `${String.fromCharCode(60)}lt;`,
    gt: `${String.fromCharCode(62)}gt;`,
    quot: `${String.fromCharCode(34)}quot;`,
    apos: `${String.fromCharCode(39)}#039;`,
  };

  return value
    .replaceAll("&", entities.amp)
    .replaceAll("<", entities.lt)
    .replaceAll(">", entities.gt)
    .replaceAll('"', entities.quot)
    .replaceAll("'", entities.apos);
}

function renderFamily(family, shapes) {
  const figures = Object.entries(shapes)
    .map(
      ([name]) => `        <figure class="catalog-card">
          <div class="catalog-card__art">${svgMarkup(family, name)}</div>
          <figcaption>${escapeHtml(name)}</figcaption>
        </figure>`,
    )
    .join("\n");

  return `      <section class="catalog-section" aria-labelledby="family-${family}">
        <div class="catalog-section__heading">
          <h2 id="family-${family}">${escapeHtml(family)}</h2>
          <span>${Object.keys(shapes).length} figuras</span>
        </div>
        <div class="catalog-grid">
${figures}
        </div>
      </section>`;
}

function renderPreview() {
  const total = Object.values(SHAPES).reduce(
    (count, shapes) => count + Object.keys(shapes).length,
    0,
  );
  const families = Object.entries(SHAPES)
    .map(([family, shapes]) => renderFamily(family, shapes))
    .join("\n");

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta
      name="description"
      content="Catálogo visual de ${total} decoraciones SVG de decor-kit."
    />
    <meta name="theme-color" content="#f5f2ea" />
    <title>decor-kit · Catálogo de decoraciones SVG</title>
    <style>
      :root {
        color-scheme: light dark;
        --page: #f5f2ea;
        --surface: #fffdf8;
        --surface-muted: #ece7dc;
        --text: #20231f;
        --text-muted: #686d64;
        --line: #d8d2c4;
        --accent: #526b4f;
        --accent-soft: #dfe8da;
        --shadow: 0 18px 45px rgb(45 50 40 / 10%);
        font-family:
          Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
          sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      body {
        min-block-size: 100dvh;
        margin: 0;
        background:
          radial-gradient(circle at 10% 0%, var(--accent-soft), transparent 32rem),
          var(--page);
        color: var(--text);
      }

      a {
        color: inherit;
      }

      .hero,
      .catalog,
      .footer {
        inline-size: min(100% - 2rem, 76rem);
        margin-inline: auto;
      }

      .hero {
        padding-block: clamp(3rem, 8vw, 7rem) clamp(2rem, 5vw, 4rem);
      }

      .eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        margin: 0 0 1rem;
        padding: 0.4rem 0.75rem;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--surface);
        background: color-mix(in srgb, var(--surface) 82%, transparent);
        color: var(--text-muted);
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }

      .eyebrow::before {
        inline-size: 0.5rem;
        block-size: 0.5rem;
        border-radius: 50%;
        background: var(--accent);
        content: "";
      }

      h1 {
        max-inline-size: 12ch;
        margin: 0;
        font-size: clamp(3rem, 9vw, 7rem);
        font-weight: 750;
        letter-spacing: -0.065em;
        line-height: 0.92;
      }

      .hero__lead {
        max-inline-size: 42rem;
        margin-block: 1.5rem 0;
        color: var(--text-muted);
        font-size: clamp(1rem, 2.2vw, 1.3rem);
        line-height: 1.6;
      }

      .hero__stats {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin: 2rem 0 0;
        padding: 0;
        list-style: none;
      }

      .hero__stats li {
        padding: 0.65rem 0.9rem;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--surface);
        color: var(--text-muted);
        font-size: 0.875rem;
      }

      .hero__stats strong {
        color: var(--text);
      }

      .catalog {
        display: grid;
        gap: 1.25rem;
        padding-block: 1rem 4rem;
      }

      .catalog-section {
        padding: clamp(1rem, 3vw, 2rem);
        border: 1px solid var(--line);
        border-radius: 1.25rem;
        background: var(--surface);
        box-shadow: var(--shadow);
      }

      .catalog-section__heading {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        margin-block-end: 1.25rem;
      }

      .catalog-section h2 {
        margin: 0;
        font-size: 1rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      .catalog-section__heading span {
        color: var(--text-muted);
        font-size: 0.8rem;
      }

      .catalog-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
        gap: 0.75rem;
      }

      .catalog-card {
        display: grid;
        min-block-size: 11rem;
        margin: 0;
        padding: 1rem;
        place-items: center;
        gap: 0.75rem;
        border: 1px solid transparent;
        border-radius: 0.9rem;
        background: var(--surface-muted);
        transition:
          border-color 160ms ease,
          transform 160ms ease;
      }

      .catalog-card:hover {
        border-color: var(--accent);
        transform: translateY(-2px);
      }

      .catalog-card__art {
        display: grid;
        inline-size: 100%;
        min-block-size: 7rem;
        place-items: center;
        color: var(--accent);
      }

      .catalog-card__art svg {
        display: block;
        inline-size: min(100%, 7.5rem);
        block-size: auto;
        max-block-size: 9rem;
      }

      .catalog-card figcaption {
        color: var(--text-muted);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.72rem;
        text-align: center;
        overflow-wrap: anywhere;
      }

      .footer {
        padding-block: 0 3rem;
        color: var(--text-muted);
        font-size: 0.875rem;
      }

      .footer a {
        text-underline-offset: 0.2em;
      }

      @media (prefers-color-scheme: dark) {
        :root {
          --page: #151714;
          --surface: #1d201c;
          --surface-muted: #252a24;
          --text: #f2f2ec;
          --text-muted: #aeb5aa;
          --line: #343a33;
          --accent: #a8c69d;
          --accent-soft: #283426;
          --shadow: 0 18px 45px rgb(0 0 0 / 24%);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .catalog-card {
          transition: none;
        }
      }
    </style>
  </head>
  <body>
    <header class="hero">
      <p class="eyebrow">SVG line-art library</p>
      <h1>decor-kit</h1>
      <p class="hero__lead">
        ${total} decoraciones vectoriales listas para landing pages y componentes
        web. Trazadas con <code>currentColor</code> para adaptarse a cualquier tema.
      </p>
      <ul class="hero__stats" aria-label="Resumen del catálogo">
        <li><strong>${total}</strong> figuras</li>
        <li><strong>${Object.keys(SHAPES).length}</strong> familias</li>
        <li><strong>0</strong> dependencias runtime</li>
      </ul>
    </header>
    <main class="catalog">
${families}
    </main>
    <footer class="footer">
      <p>
        Código y recursos disponibles bajo licencia MIT.
        <a href="https://github.com/nilvictor99/decor-kit">Ver decor-kit en GitHub</a>.
      </p>
    </footer>
  </body>
</html>
`;
}

async function listSvgFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listSvgFiles(path)));
    } else if (entry.isFile() && entry.name.endsWith(".svg")) {
      files.push(path);
    }
  }

  return files;
}

const expectedFiles = new Map();

for (const [family, shapes] of Object.entries(SHAPES)) {
  for (const name of Object.keys(shapes)) {
    expectedFiles.set(join(ROOT, "svg", family, `${name}.svg`), `${svgMarkup(family, name)}\n`);
  }
}

const previewPath = join(ROOT, "preview.html");
const expectedPreview = renderPreview();
const changes = [];

for (const [path, expected] of expectedFiles) {
  let actual = "";
  try {
    actual = await readFile(path, "utf8");
  } catch {
    actual = "";
  }

  if (actual !== expected) changes.push(relative(ROOT, path));
}

const actualPreview = await readFile(previewPath, "utf8").catch(() => "");
if (actualPreview !== expectedPreview) changes.push("preview.html");

const existingSvgFiles = await listSvgFiles(join(ROOT, "svg"));
for (const path of existingSvgFiles) {
  if (!expectedFiles.has(path)) changes.push(relative(ROOT, path));
}

if (CHECK_ONLY) {
  if (changes.length > 0) {
    console.error("Los assets generados están desactualizados:");
    for (const change of changes) console.error(`- ${change}`);
    console.error("Ejecuta `npm run sync` para actualizarlos.");
    process.exit(1);
  }

  console.log(`Assets sincronizados: ${expectedFiles.size} SVG y preview.html.`);
} else {
  for (const [path, content] of expectedFiles) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  await writeFile(previewPath, expectedPreview);
  console.log(`Assets sincronizados: ${expectedFiles.size} SVG y preview.html.`);
}
