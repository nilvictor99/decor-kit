import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("../scripts/generate.mjs", import.meta.url));

function runGenerator(args) {
  return spawnSync(process.execPath, [SCRIPT, ...args], {
    encoding: "utf8",
  });
}

test("el generador produce salida reproducible con --seed", () => {
  const first = runGenerator(["botanic", "3", "--seed", "42"]);
  const second = runGenerator(["botanic", "3", "--seed", "42"]);

  assert.equal(first.status, 0);
  assert.equal(second.status, 0);
  assert.equal(first.stdout, second.stdout);
  assert.match(first.stdout, /stroke-linejoin="round"/);
});

test("el generador valida la cantidad y muestra ayuda", () => {
  const invalid = runGenerator(["botanic", "0"]);
  const help = runGenerator(["--help"]);

  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /entre 1 y 20/);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /Familias:/);
});
