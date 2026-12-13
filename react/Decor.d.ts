import type { CSSProperties, ReactElement, SVGProps } from "react";
import type { DecorFamily } from "../index.js";

export type DecorSide = "left" | "right";
export type DecorSize = "sm" | "md" | "lg";
export type DecorPosition = "top" | "bottom" | "center";

export interface DecorProps extends Omit<SVGProps<SVGSVGElement>, "color" | "strokeWidth"> {
  family?: DecorFamily;
  name?: string;
  side?: DecorSide;
  size?: DecorSize;
  position?: DecorPosition;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  color?: string;
  opacity?: CSSProperties["opacity"];
}

export declare function Decor(props: DecorProps): ReactElement | null;
export default Decor;
