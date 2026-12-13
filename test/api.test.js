import assert from "node:assert/strict";
import test from "node:test";
import { CATALOG, DECOR_RULES, getShape, listShapes, SHAPES, svgMarkup } from "../index.js";

const EXPECTED_FAMILIES = ["botanic", "celestial", "flow", "geo", "corner"];
const EXPECTED_SHAPE_COUNT = 29;

test("el catálogo contiene las familias y figuras esperadas", () => {
  assert.deepEqual(Object.keys(CATALOG), EXPECTED_FAMILIES);
  assert.equal(
    Object.values(CATALOG).reduce((total, shapes) => total + shapes.length, 0),
    EXPECTED_SHAPE_COUNT,
  );
  assert.equal(listShapes(), CATALOG);
  assert.deepEqual(listShapes("botanic"), Object.keys(SHAPES.botanic));
  assert.deepEqual(listShapes("unknown"), []);
  assert.deepEqual(listShapes("__proto__"), []);
});

test("getShape resuelve figuras válidas y rechaza accesos inseguros", () => {
  assert.equal(getShape("botanic", "branch-leaf"), SHAPES.botanic["branch-leaf"]);
  assert.equal(getShape("botanic", "unknown"), null);
  assert.equal(getShape("unknown", "branch-leaf"), null);
  assert.equal(getShape("botanic", "__proto__"), null);
});

test("svgMarkup genera SVG decorativo accesible", () => {
  const markup = svgMarkup("geo", "diamond");

  assert.match(markup, /^<svg /);
  assert.match(markup, /viewBox="0 0 100 140"/);
  assert.match(markup, /stroke="currentColor"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /focusable="false"/);
  assert.equal(svgMarkup("geo", "unknown"), "");
});

test("svgMarkup normaliza valores de strokeWidth no confiables", () => {
  assert.match(svgMarkup("geo", "diamond", { strokeWidth: 2.5 }), /stroke-width="2\.5"/);
  assert.match(svgMarkup("geo", "diamond", { strokeWidth: 0 }), /stroke-width="0"/);
  assert.match(
    svgMarkup("geo", "diamond", { strokeWidth: -1 }),
    new RegExp(`stroke-width="${DECOR_RULES.strokeWidth}"`),
  );
  assert.match(
    svgMarkup("geo", "diamond", { strokeWidth: '1" onload="alert(1)' }),
    new RegExp(`stroke-width="${DECOR_RULES.strokeWidth}"`),
  );
  assert.doesNotMatch(
    svgMarkup("geo", "diamond", { strokeWidth: '1" onload="alert(1)' }),
    /onload/,
  );
});

test("las estructuras públicas principales son inmutables", () => {
  assert.equal(Object.isFrozen(DECOR_RULES), true);
  assert.equal(Object.isFrozen(CATALOG), true);
  assert.equal(Object.isFrozen(CATALOG.botanic), true);
});
