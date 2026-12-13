import { CATALOG, type DecorFamily, svgMarkup } from "../index.js";
import Decor, { type DecorProps } from "../react/Decor.js";

const family: DecorFamily = "botanic";
const props: DecorProps = {
  family,
  name: "branch-leaf",
  side: "right",
  size: "lg",
  position: "top",
  strokeWidth: 1.5,
  color: "#526b4f",
  opacity: 0.4,
};

const element = Decor(props);
const markup: string = svgMarkup(family, "fern", { strokeWidth: 2 });
const names: readonly string[] = CATALOG.botanic;

void [element, markup, names];
