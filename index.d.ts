export type DecorFamily = "botanic" | "celestial" | "flow" | "geo" | "corner";

export interface DecorCircle {
  cx: number;
  cy: number;
  r: number;
}

export interface DecorEllipse {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  transform?: string;
}

export interface DecorShape {
  viewBox: string;
  paths?: string[];
  circles?: DecorCircle[];
  ellipses?: DecorEllipse[];
  dots?: DecorCircle[];
}

export interface DecorRules {
  readonly stroke: "currentColor";
  readonly fill: "none";
  readonly strokeWidth: number;
  readonly strokeLinecap: "round";
  readonly strokeLinejoin: "round";
}

export interface SvgMarkupOptions {
  strokeWidth?: number;
}

export declare const DECOR_RULES: Readonly<DecorRules>;
export declare const SHAPES: Readonly<
  Record<DecorFamily, Readonly<Record<string, Readonly<DecorShape>>>>
>;
export declare const CATALOG: Readonly<Record<DecorFamily, readonly string[]>>;

export declare function getShape(family: DecorFamily | string, name: string): DecorShape | null;

export declare function listShapes(): Readonly<Record<DecorFamily, readonly string[]>>;
export declare function listShapes(family: DecorFamily | string): readonly string[];

export declare function svgMarkup(
  family: DecorFamily | string,
  name: string,
  opts?: SvgMarkupOptions,
): string;
