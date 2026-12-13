import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { CATALOG, svgMarkup } from "../index.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

async function listSvgFiles(directory = `${ROOT}svg`) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      files.push(...(await listSvgFiles(path)));
    } else if (entry.isFile() && entry.name.endsWith(".svg")) {
      files.push(path);
    }
  }

  return files;
}

test("cada figura del catálogo tiene un SVG sincronizado", async () => {
  for (const [family, names] of Object.entries(CATALOG)) {
    for (const name of names) {
      const path = `${ROOT}svg/${family}/${name}.svg`;
      const actual = await readFile(path, "utf8");
      assert.equal(actual, `${svgMarkup(family, name)}\n`, `SVG desactualizado: ${path}`);
    }
  }
});

test("el directorio SVG contiene exactamente las figuras del catálogo", async () => {
  const files = await listSvgFiles();
  const expectedCount = Object.values(CATALOG).reduce((total, names) => total + names.length, 0);

  assert.equal(files.length, expectedCount);
});

test("la preview incluye todas las figuras y las oculta de assistive technology", async () => {
  const preview = await readFile(`${ROOT}preview.html`, "utf8");
  const captions = [...preview.matchAll(/<figcaption>([^<]+)<\/figcaption>/g)].map(
    (match) => match[1],
  );
  const expectedNames = Object.values(CATALOG).flat();

  assert.deepEqual(new Set(captions), new Set(expectedNames));
  assert.equal(captions.length, expectedNames.length);
  assert.equal((preview.match(/aria-hidden="true"/g) || []).length, expectedNames.length);
});

test("los SVG no contienen scripts ni manejadores de eventos", async () => {
  const files = await listSvgFiles();

  for (const path of files) {
    const svg = await readFile(path, "utf8");
    assert.doesNotMatch(svg, /<script\b/i, `Script encontrado: ${path}`);
    assert.doesNotMatch(svg, /\son[a-z]+\s*=/i, `Evento encontrado: ${path}`);
    assert.doesNotMatch(svg, /\b(?:href|xlink:href)\s*=\s*["']\s*javascript:/i);
  }
});
