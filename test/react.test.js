import assert from "node:assert/strict";
import test from "node:test";
import { Decor } from "../react/Decor.js";

test("Decor crea un SVG con clases y estilos normalizados", () => {
  const element = Decor({
    family: "botanic",
    name: "branch-leaf",
    side: "right",
    size: "lg",
    position: "top",
    strokeWidth: 2,
    color: "#123456",
    opacity: 0.4,
  });

  assert.equal(element.type, "svg");
  assert.equal(element.props.viewBox, "0 0 220 640");
  assert.match(element.props.className, /\bdecor\b/);
  assert.match(element.props.className, /\bdecor--lg\b/);
  assert.match(element.props.className, /\bdecor--right\b/);
  assert.match(element.props.className, /\bdecor--top\b/);
  assert.equal(element.props["aria-hidden"], "true");
  assert.equal(element.props.focusable, "false");
  assert.equal(element.props.style.color, "#123456");
  assert.equal(element.props.style.opacity, 0.4);
  assert.equal(element.props.style["--decor-stroke-width"], 2);
});

test("Decor usa valores seguros para props inválidos", () => {
  const element = Decor({
    family: "unknown",
    name: "unknown",
    side: "invalid",
    size: "invalid",
    position: "invalid",
    strokeWidth: Number.NaN,
  });

  assert.equal(element, null);

  const fallback = Decor({});
  assert.match(fallback.props.className, /\bdecor--left\b/);
  assert.match(fallback.props.className, /\bdecor--md\b/);
  assert.doesNotMatch(fallback.props.className, /invalid/);
});
