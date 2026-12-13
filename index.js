/**
 * decor-kit — standard de decoraciones SVG (line art) para landing pages.
 * Framework-agnostic: exporta el catálogo y helpers.
 */
export const DECOR_RULES = Object.freeze({
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

export const SHAPES = {
  botanic: {
    "branch-leaf": {
      viewBox: "0 0 220 640",
      paths: [
        "M110 640C110 480 96 380 62 300 40 246 30 200 34 150",
        "M64 314c22-16 40-42 46-74M64 314c-24 6-44-4-54-26",
        "M50 236c22-12 40-36 46-66M50 236c-24 4-42-8-50-30",
        "M44 168c20-10 36-32 40-60M44 168c-22 2-38-12-44-32",
        "M40 120c14-8 26-24 30-46",
      ],
    },
    "branch-leaf-right": {
      viewBox: "0 0 200 560",
      paths: [
        "M96 560C96 420 110 330 148 262 172 218 182 176 178 138",
        "M146 268c-20-16-34-42-38-72M146 268c22 8 40-2 48-24",
        "M160 208c-20-10-34-32-38-60M160 208c22 4 38-8 44-28",
        "M170 152c-16-8-28-22-32-42",
      ],
    },
    fern: {
      viewBox: "0 0 220 520",
      paths: [
        "M110 520C110 400 108 300 110 120 112 70 118 40 130 10",
        "M110 420c-24-10-44-28-58-52M110 420c24-10 44-28 58-52",
        "M110 350c-26-8-48-24-64-48M110 350c26-8 48-24 64-48",
        "M110 280c-26-8-46-24-62-46M110 280c26-8 46-24 62-46",
        "M110 210c-24-8-42-22-56-42M110 210c24-8 42-22 56-42",
        "M110 145c-20-6-36-18-48-36M110 145c20-6 36-18 48-36",
        "M112 88c-14-6-24-16-32-30M112 88c14-6 24-16 32-30",
      ],
    },
    "vine-tendril": {
      viewBox: "0 0 160 420",
      paths: [
        "M80 420C60 360 40 320 50 260C60 200 100 170 90 120C82 78 60 60 70 30",
        "M90 120c14-10 28-8 34 4c6 12-2 24-14 24c-8 0-14-6-12-14",
        "M52 280c-18-6-32-18-36-38M52 280c10-18 24-28 44-32",
        "M86 190c20-4 36-14 44-32M86 190c-10-16-24-26-42-30",
        "M70 340c-16-4-30-14-38-30M70 340c14-14 24-26 30-44",
      ],
    },
    grass: {
      viewBox: "0 0 260 300",
      paths: [
        "M30 300C50 240 70 180 90 90",
        "M70 300C80 230 95 170 130 70",
        "M110 300C115 240 125 180 150 100",
        "M150 300C155 245 170 190 200 110",
        "M190 300C195 250 210 200 235 140",
        "M90 90c-10 10-22 16-36 18M130 70c-10 12-24 18-40 20M150 100c10 10 22 14 36 16",
      ],
    },
    "leaf-simple": {
      viewBox: "0 0 120 220",
      paths: [
        "M60 210C60 170 58 130 60 70C62 40 66 24 74 8",
        "M60 160c-18-8-32-22-40-40M60 160c18-8 32-22 40-40",
        "M60 110c-16-6-28-18-36-34M60 110c16-6 28-18 36-34",
        "M62 64c-10-6-18-14-24-26M62 64c10-6 18-14 24-26",
      ],
    },
    "olive-branch": {
      viewBox: "0 0 200 420",
      paths: [
        "M100 420C100 320 98 240 100 120C102 70 110 40 126 10",
        "M100 360c-20-6-36-18-46-36M100 360c20-6 36-18 46-36",
        "M100 300c-22-6-38-18-50-36M100 300c22-6 38-18 50-36",
        "M100 240c-22-6-38-18-50-36M100 240c22-6 38-18 50-36",
        "M100 180c-20-6-34-16-44-32M100 180c20-6 34-16 44-32",
        "M100 120c-16-6-28-14-36-28M100 120c16-6 28-14 36-28",
        "M104 70c-10-4-18-12-24-22M104 70c10-4 18-12 24-22",
      ],
    },
    "flower-stem": {
      viewBox: "0 0 180 420",
      paths: [
        "M90 420C90 320 88 240 90 140",
        "M90 170c-20-10-34-26-40-48M90 170c20-10 34-26 40-48",
        "M90 260c-18-8-30-20-38-38M90 260c18-8 30-20 38-38",
        "M90 140c0-20-10-34-24-44c14-10 24-24 24-44c0 20 10 34 24 44c-14 10-24 24-24 44Z",
      ],
    },
  },
  celestial: {
    "sparkle-4": {
      viewBox: "0 0 100 100",
      paths: [
        "M50 10 L50 90 M10 50 L90 50",
        "M50 10 C54 34 66 46 90 50 C66 54 54 66 50 90 C46 66 34 54 10 50 C34 46 46 34 50 10Z",
      ],
    },
    "sparkle-6": {
      viewBox: "0 0 100 100",
      paths: ["M50 8 V92 M14 29 L86 71 M86 29 L14 71"],
      circles: [{ cx: 50, cy: 50, r: 6 }],
    },
    "moon-crescent": {
      viewBox: "0 0 100 100",
      paths: ["M62 18A34 34 0 1 0 62 82A26 26 0 1 1 62 18Z"],
    },
    "sun-arc": {
      viewBox: "0 0 120 100",
      paths: [
        "M28 76a32 32 0 0 1 64 0",
        "M60 28V14 M32 42l-10-10 M88 42l10-10 M14 74H2 M118 74h-12 M22 58l-8-4 M98 58l8-4",
      ],
    },
    "sun-burst": {
      viewBox: "0 0 120 120",
      paths: [
        "M60 60m-18 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0",
        "M60 10V24 M60 96V110 M10 60H24 M96 60H110 M24 24L34 34 M86 86L96 96 M96 24L86 34 M34 86L24 96",
      ],
    },
    snowflake: {
      viewBox: "0 0 100 100",
      paths: [
        "M50 8V92 M12 50H88 M23 23L77 77 M77 23L23 77",
        "M50 24L42 16M50 24L58 16M50 76L42 84M50 76L58 84",
        "M24 50L16 42M24 50L16 58M76 50L84 42M76 50L84 58",
        "M34 34L26 30M34 34L30 26M66 66L74 70M66 66L70 74",
        "M66 34L74 30M66 34L70 26M34 66L26 70M34 66L30 74",
      ],
    },
    "star-5": {
      viewBox: "0 0 120 120",
      paths: ["M60 14L71 44H103L77 62L87 94L60 74L33 94L43 62L17 44H49Z"],
    },
    orbit: {
      viewBox: "0 0 120 120",
      circles: [{ cx: 60, cy: 60, r: 10 }],
      ellipses: [
        { cx: 60, cy: 60, rx: 46, ry: 18, transform: "rotate(-20 60 60)" },
        { cx: 60, cy: 60, rx: 46, ry: 18, transform: "rotate(35 60 60)" },
      ],
      dots: [{ cx: 100, cy: 42, r: 2.5 }],
    },
  },
  flow: {
    "wave-lines": {
      viewBox: "0 0 300 120",
      paths: [
        "M10 30C50 10 80 50 120 30S190 10 230 30s50 20 60 10",
        "M10 60C50 40 80 80 120 60S190 40 230 60s50 20 60 10",
        "M10 90C50 70 80 110 120 90S190 70 230 90s50 20 60 10",
      ],
    },
    "topo-rings": {
      viewBox: "0 0 200 200",
      paths: [
        "M100 40c30 0 55 20 60 48c6 34-18 64-52 70c-38 6-72-20-76-58c-4-32 20-56 50-60",
        "M100 58c20 0 38 14 42 34c4 24-12 45-36 49c-27 4-50-14-53-40c-3-22 14-39 35-43",
        "M100 78c12 0 22 8 24 20c2 14-7 26-20 28c-15 2-29-8-30-23c-2-12 8-22 20-25",
        "M100 96c5 0 10 4 10 10c0 7-5 12-12 12c-7 0-12-5-12-12c0-6 5-10 11-10",
      ],
    },
    squiggle: {
      viewBox: "0 0 260 80",
      paths: ["M10 40C30 10 50 70 70 40S110 10 130 40s40 30 60 0s40-30 60 0"],
    },
    wind: {
      viewBox: "0 0 220 120",
      paths: [
        "M20 45H150c14 0 24-10 24-22S164 4 152 8",
        "M10 65H175c16 0 28 10 28 24s-12 24-28 24c-10 0-18-4-22-10",
        "M35 85H120",
      ],
    },
    ripple: {
      viewBox: "0 0 200 200",
      paths: [
        "M30 150c20-10 35-25 45-45c10-20 25-35 45-45",
        "M55 165c18-10 30-24 40-42c10-18 24-30 42-40",
        "M80 180c14-8 24-18 32-32c8-14 18-24 32-32",
      ],
    },
  },
  geo: {
    "arc-set": {
      viewBox: "0 0 160 160",
      paths: [
        "M30 120A60 60 0 0 1 130 120",
        "M46 120A44 44 0 0 1 114 120",
        "M62 120A28 28 0 0 1 98 120",
      ],
    },
    "cross-spark": { viewBox: "0 0 80 80", paths: ["M40 12V68 M12 40H68"] },
    "concentric-circles": {
      viewBox: "0 0 140 140",
      circles: [
        { cx: 70, cy: 70, r: 18 },
        { cx: 70, cy: 70, r: 34 },
        { cx: 70, cy: 70, r: 50 },
        { cx: 70, cy: 70, r: 64 },
      ],
    },
    "dot-grid": {
      viewBox: "0 0 120 120",
      dots: [
        { cx: 15, cy: 15, r: 1.8 },
        { cx: 45, cy: 15, r: 1.8 },
        { cx: 75, cy: 15, r: 1.8 },
        { cx: 105, cy: 15, r: 1.8 },
        { cx: 15, cy: 45, r: 1.8 },
        { cx: 45, cy: 45, r: 1.8 },
        { cx: 75, cy: 45, r: 1.8 },
        { cx: 105, cy: 45, r: 1.8 },
        { cx: 15, cy: 75, r: 1.8 },
        { cx: 45, cy: 75, r: 1.8 },
        { cx: 75, cy: 75, r: 1.8 },
        { cx: 105, cy: 75, r: 1.8 },
        { cx: 15, cy: 105, r: 1.8 },
        { cx: 45, cy: 105, r: 1.8 },
        { cx: 75, cy: 105, r: 1.8 },
        { cx: 105, cy: 105, r: 1.8 },
      ],
    },
    diamond: {
      viewBox: "0 0 100 140",
      paths: ["M50 10L90 70L50 130L10 70Z", "M10 70H90", "M50 10L30 70L50 130L70 70Z"],
    },
  },
  corner: {
    "corner-leaf": {
      viewBox: "0 0 120 120",
      paths: [
        "M10 110C10 60 30 30 90 10",
        "M24 84c14-6 26-18 34-36M24 84c-2-16 4-30 16-42",
        "M44 58c12-6 22-16 28-30M44 58c-2-14 2-26 12-36",
        "M66 36c8-4 14-10 20-20",
      ],
    },
    "corner-sparkle": {
      viewBox: "0 0 120 120",
      paths: ["M10 110H70 M10 110V50", "M40 40L40 58M31 49H49", "M72 72L72 84M66 78H78"],
    },
    "corner-dots": {
      viewBox: "0 0 120 120",
      paths: ["M10 110H80 M10 110V40"],
      dots: [
        { cx: 28, cy: 92, r: 2 },
        { cx: 46, cy: 92, r: 2 },
        { cx: 64, cy: 92, r: 2 },
        { cx: 28, cy: 74, r: 2 },
        { cx: 46, cy: 74, r: 2 },
        { cx: 28, cy: 56, r: 2 },
      ],
    },
  },
};

export const CATALOG = Object.freeze(
  Object.fromEntries(
    Object.entries(SHAPES).map(([family, shapes]) => [family, Object.freeze(Object.keys(shapes))]),
  ),
);

export function getShape(family, name) {
  const familyShapes = SHAPES[family];
  if (!familyShapes || !Object.hasOwn(familyShapes, name)) return null;
  return familyShapes[name];
}

export function listShapes(family) {
  if (family) {
    return Object.hasOwn(CATALOG, family) ? CATALOG[family] : [];
  }
  return CATALOG;
}

function normalizeStrokeWidth(value) {
  const strokeWidth = Number(value);
  return Number.isFinite(strokeWidth) && strokeWidth >= 0 ? strokeWidth : DECOR_RULES.strokeWidth;
}

export function svgMarkup(family, name, opts = {}) {
  const shape = getShape(family, name);
  if (!shape) return "";

  const strokeWidth = normalizeStrokeWidth(opts.strokeWidth ?? DECOR_RULES.strokeWidth);
  const attrs = [
    'aria-hidden="true"',
    'focusable="false"',
    'xmlns="http://www.w3.org/2000/svg"',
    `viewBox="${shape.viewBox}"`,
    `fill="${DECOR_RULES.fill}"`,
    `stroke="${DECOR_RULES.stroke}"`,
    `stroke-width="${strokeWidth}"`,
    `stroke-linecap="${DECOR_RULES.strokeLinecap}"`,
    `stroke-linejoin="${DECOR_RULES.strokeLinejoin}"`,
  ].join(" ");
  const body = [
    ...(shape.paths || []).map((path) => `<path d="${path}"/>`),
    ...(shape.circles || []).map(
      (circle) => `<circle cx="${circle.cx}" cy="${circle.cy}" r="${circle.r}"/>`,
    ),
    ...(shape.ellipses || []).map(
      (ellipse) =>
        `<ellipse cx="${ellipse.cx}" cy="${ellipse.cy}" rx="${ellipse.rx}" ry="${ellipse.ry}"${
          ellipse.transform ? ` transform="${ellipse.transform}"` : ""
        }/>`,
    ),
    ...(shape.dots || []).map(
      (dot) =>
        `<circle cx="${dot.cx}" cy="${dot.cy}" r="${dot.r}" fill="currentColor" stroke="none"/>`,
    ),
  ].join("");

  return `<svg ${attrs}>${body}</svg>`;
}
