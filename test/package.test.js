import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));

async function readPackage() {
  return JSON.parse(await readFile(`${ROOT}package.json`, "utf8"));
}

test("el paquete contiene la metadata esencial de GitHub", async () => {
  const packageJson = await readPackage();

  assert.equal(packageJson.license, "MIT");
  assert.equal(packageJson.private, true);
  assert.equal(packageJson.type, "module");
  assert.equal(packageJson.repository.url, "git+https://github.com/nilvictor99/decor-kit.git");
  assert.equal(packageJson.engines.node, ">=22");
});

test("todos los entrypoints declarados existen", async () => {
  const packageJson = await readPackage();
  const entrypoints = [
    packageJson.exports["."].import,
    packageJson.exports["."].types,
    packageJson.exports["./react"].import,
    packageJson.exports["./react"].types,
    packageJson.exports["./tokens.css"],
    packageJson.exports["./preview.html"],
  ];

  for (const entrypoint of entrypoints) {
    await access(`${ROOT}${entrypoint}`);
  }
});
