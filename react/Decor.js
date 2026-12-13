import { createElement } from "react";
import { DECOR_RULES, getShape } from "../index.js";

const SIDES = new Set(["left", "right"]);
const SIZES = new Set(["sm", "md", "lg"]);
const POSITIONS = new Set(["top", "bottom", "center"]);

export function Decor({
  family = "botanic",
  name = "branch-leaf",
  side = "left",
  size = "md",
  position,
  className = "",
  style,
  strokeWidth,
  color,
  opacity,
  ...rest
}) {
  const shape = getShape(family, name);
  if (!shape) return null;

  const resolvedSide = SIDES.has(side) ? side : "left";
  const resolvedSize = SIZES.has(size) ? size : "md";
  const resolvedPosition = POSITIONS.has(position) ? position : undefined;
  const classes = [
    "decor",
    `decor--${resolvedSize}`,
    `decor--${resolvedSide}`,
    resolvedPosition ? `decor--${resolvedPosition}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle = {
    strokeWidth: `var(--decor-stroke-width, var(--decor-stroke, ${DECOR_RULES.strokeWidth}))`,
    ...(color ? { color } : {}),
    ...(opacity != null ? { opacity } : {}),
    ...(Number.isFinite(strokeWidth) && strokeWidth >= 0
      ? { "--decor-stroke-width": strokeWidth }
      : {}),
    ...style,
  };

  const children = [
    ...(shape.paths || []).map((path, index) =>
      createElement("path", { key: `path-${index}`, d: path }),
    ),
    ...(shape.circles || []).map((circle, index) =>
      createElement("circle", {
        key: `circle-${index}`,
        cx: circle.cx,
        cy: circle.cy,
        r: circle.r,
      }),
    ),
    ...(shape.ellipses || []).map((ellipse, index) =>
      createElement("ellipse", {
        key: `ellipse-${index}`,
        cx: ellipse.cx,
        cy: ellipse.cy,
        rx: ellipse.rx,
        ry: ellipse.ry,
        transform: ellipse.transform,
      }),
    ),
    ...(shape.dots || []).map((dot, index) =>
      createElement("circle", {
        key: `dot-${index}`,
        cx: dot.cx,
        cy: dot.cy,
        r: dot.r,
        fill: "currentColor",
        stroke: "none",
      }),
    ),
  ];

  return createElement(
    "svg",
    {
      ...rest,
      className: classes,
      viewBox: shape.viewBox,
      style: mergedStyle,
      fill: DECOR_RULES.fill,
      stroke: DECOR_RULES.stroke,
      strokeWidth: DECOR_RULES.strokeWidth,
      strokeLinecap: DECOR_RULES.strokeLinecap,
      strokeLinejoin: DECOR_RULES.strokeLinejoin,
      "aria-hidden": "true",
      focusable: "false",
    },
    children,
  );
}

export default Decor;
