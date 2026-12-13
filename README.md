<div align="center">
  <h1>decor-kit</h1>
  <p><strong>29 decoraciones SVG line-art</strong> para landing pages, componentes y diseños web.</p>
  <p>
    <a href="https://nilvictor99.github.io/decor-kit/"><strong>Ver catálogo</strong></a>
    ·
    <a href="#instalación"><strong>Instalación</strong></a>
    ·
    <a href="#uso-rápido"><strong>Uso rápido</strong></a>
    ·
    <a href="#api-javascript"><strong>API</strong></a>
  </p>
  <p>
    <a href="https://github.com/nilvictor99/decor-kit/actions/workflows/ci.yml"><img src="https://github.com/nilvictor99/decor-kit/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/Licencia-MIT-10b981.svg" alt="Licencia MIT" /></a>
    <img src="https://img.shields.io/badge/Node-%3E%3D22-5fa04e.svg" alt="Node.js 22 o superior" />
    <img src="https://img.shields.io/badge/React-18%2B-61dafb.svg" alt="React 18 o superior" />
  </p>
</div>

---

**decor-kit** es un kit pequeño y reutilizable de adornos vectoriales. Todo el artwork usa `currentColor`, por lo que las figuras se adaptan automáticamente a temas claros, oscuros, estacionales o de marca sin recompilar los SVG.

|                   |                                        |
| ----------------- | -------------------------------------- |
| **Figuras**       | 29 SVG line-art                        |
| **Familias**      | Botanic, celestial, flow, geo y corner |
| **Runtime**       | JavaScript ESM, sin dependencias       |
| **Integraciones** | JavaScript, React, HTML y CSS          |
| **Tipos**         | TypeScript declarations included       |
| **Licencia**      | MIT                                    |

> **Estado:** v0.1.0 beta. El núcleo, los assets, la preview, los tipos, las pruebas y CI están listos. El paquete todavía se distribuye desde GitHub y no desde npm.

## Índice

- [Características](#características)
- [Instalación](#instalación)
- [Uso rápido](#uso-rápido)
- [Catálogo](#catálogo)
- [API JavaScript](#api-javascript)
- [Componente React](#componente-react)
- [CSS y theming](#css-y-theming)
- [Accesibilidad](#accesibilidad)
- [Generador de variantes](#generador-de-variantes)
- [Desarrollo](#desarrollo)
- [Estructura](#estructura)
- [GitHub y CI](#github-y-ci)
- [Contribución y seguridad](#contribución-y-seguridad)
- [Licencia](#licencia)

## Características

- **29 decoraciones listas para usar** en cinco familias visuales.
- **Sin dependencias runtime** para el núcleo JavaScript.
- **React opcional** con componente distributable y tipos incluidos.
- **Tema por CSS** mediante `currentColor` y custom properties.
- **SVG responsivos** con `viewBox`, sin scripts ni recursos externos.
- **Accesibles por defecto** como decoración: `aria-hidden="true"` y `focusable="false"`.
- **Catálogo generado** desde `index.js`; CI detecta cualquier asset desactualizado.
- **Tooling integrado** con Biome, pruebas nativas de Node.js y GitHub Actions.

## Instalación

### Desde GitHub

```bash
npm install github:nilvictor99/decor-kit
```

El nombre de importación es `decor-kit`:

```js
import { CATALOG, svgMarkup } from "decor-kit";
import { Decor } from "decor-kit/react";
import "decor-kit/tokens.css";
```

> Este repositorio se distribuye mediante GitHub. El campo `private` evita publicar accidentalmente el paquete en npm.

### Durante desarrollo local

```bash
git clone https://github.com/nilvictor99/decor-kit.git
cd decor-kit
npm install
```

Para enlazarlo con otro proyecto local:

```bash
# En decor-kit
npm link

# En el proyecto consumidor
npm link decor-kit
```

También puede instalarse directamente desde una ruta:

```bash
npm install /ruta/al/decor-kit
```

## Uso rápido

### React

Instala los tokens una vez en la entrada de tu aplicación:

```jsx
import { Decor } from "decor-kit/react";
import "decor-kit/tokens.css";

export function Hero() {
  return (
    <section className="section--decor">
      <div className="content">
        <h1>Una landing page con carácter</h1>
      </div>

      <Decor family="botanic" name="branch-leaf" side="left" size="lg" position="bottom" />
      <Decor family="celestial" name="sparkle-4" side="right" size="sm" position="top" />
    </section>
  );
}
```

### HTML

Copia un SVG desde `svg/<familia>/<nombre>.svg` e insértalo inline:

```html
<section class="section--decor">
  <div class="content">
    <h1>Contenido principal</h1>
  </div>

  <svg
    aria-hidden="true"
    focusable="false"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 220"
    fill="none"
    stroke="currentColor"
    stroke-width="1.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M60 210C60 170 58 130 60 70C62 40 66 24 74 8" />
  </svg>
</section>
```

Para usar un archivo como imagen decorativa:

```html
<img
  src="/decor-kit/svg/botanic/leaf-simple.svg"
  alt=""
  width="120"
  height="220"
/>
```

**Importante:** `currentColor` se hereda cuando el SVG está inline. Un SVG cargado con `<img>` es un documento separado y no hereda el `color` del HTML padre.

### JavaScript

```js
import { CATALOG, getShape, listShapes, svgMarkup } from "decor-kit";

console.log(CATALOG.botanic);
console.log(listShapes("geo"));

const markup = svgMarkup("celestial", "moon-crescent", {
  strokeWidth: 1.5,
});

container.innerHTML = markup;
```

## Catálogo

| Familia     | Cantidad | Figuras                                                                                                           |
| ----------- | -------: | ----------------------------------------------------------------------------------------------------------------- |
| `botanic`   |        8 | `branch-leaf`, `branch-leaf-right`, `fern`, `vine-tendril`, `grass`, `leaf-simple`, `olive-branch`, `flower-stem` |
| `celestial` |        8 | `sparkle-4`, `sparkle-6`, `moon-crescent`, `sun-arc`, `sun-burst`, `snowflake`, `star-5`, `orbit`                 |
| `flow`      |        5 | `wave-lines`, `topo-rings`, `squiggle`, `wind`, `ripple`                                                          |
| `geo`       |        5 | `arc-set`, `cross-spark`, `concentric-circles`, `dot-grid`, `diamond`                                             |
| `corner`    |        3 | `corner-leaf`, `corner-sparkle`, `corner-dots`                                                                    |

La [preview visual](preview.html) se regenera automáticamente con `npm run sync`.

## API JavaScript

El entrypoint principal no tiene dependencias y funciona en navegadores y Node.js con ESM.

| Export                           | Tipo       | Descripción                                                |
| -------------------------------- | ---------- | ---------------------------------------------------------- |
| `DECOR_RULES`                    | `object`   | Reglas base de trazo, relleno y joins. Es inmutable.       |
| `SHAPES`                         | `object`   | Geometría completa agrupada por familia.                   |
| `CATALOG`                        | `object`   | Familias y nombres disponibles. Sus arrays son inmutables. |
| `getShape(family, name)`         | `function` | Devuelve la geometría de una figura o `null`.              |
| `listShapes()`                   | `function` | Devuelve el catálogo completo.                             |
| `listShapes(family)`             | `function` | Devuelve los nombres de una familia o `[]`.                |
| `svgMarkup(family, name, opts?)` | `function` | Devuelve un SVG inline como string o `""`.                 |

### `getShape(family, name)`

```js
import { getShape } from "decor-kit";

const shape = getShape("geo", "diamond");
// { viewBox: "0 0 100 140", paths: [...] }

getShape("geo", "missing"); // null
```

### `listShapes(family?)`

```js
import { listShapes } from "decor-kit";

listShapes(); // { botanic: [...], celestial: [...], ... }
listShapes("flow"); // ["wave-lines", "topo-rings", "squiggle", "wind", "ripple"]
listShapes("unknown"); // []
```

### `svgMarkup(family, name, opts?)`

```js
import { svgMarkup } from "decor-kit";

svgMarkup("botanic", "fern");
svgMarkup("botanic", "fern", { strokeWidth: 2 });
```

- `strokeWidth` acepta números finitos no negativos.
- Los valores inválidos vuelven al valor seguro predeterminado (`1.2`).
- El resultado incluye `aria-hidden="true"` y `focusable="false"`.
- Una familia o figura inexistente devuelve `""`.

## Componente React

```jsx
import { Decor } from "decor-kit/react";
```

| Prop          | Tipo                                            | Default         | Descripción                  |
| ------------- | ----------------------------------------------- | --------------- | ---------------------------- |
| `family`      | `botanic \| celestial \| flow \| geo \| corner` | `"botanic"`     | Familia de la figura.        |
| `name`        | `string`                                        | `"branch-leaf"` | Nombre dentro de la familia. |
| `side`        | `"left" \| "right"`                             | `"left"`        | Lado desde el que se coloca. |
| `size`        | `"sm" \| "md" \| "lg"`                          | `"md"`          | Tamaño responsive.           |
| `position`    | `"top" \| "bottom" \| "center"`                 | —               | Posición vertical.           |
| `strokeWidth` | `number`                                        | token CSS       | Grosor del trazo.            |
| `color`       | `string`                                        | `currentColor`  | Color local del SVG.         |
| `opacity`     | `number \| string`                              | token CSS       | Opacidad local.              |
| `className`   | `string`                                        | `""`            | Clases adicionales.          |
| `style`       | `object`                                        | —               | Estilos inline adicionales.  |

El componente acepta atributos SVG adicionales mediante `...rest`. Una familia o figura inválida devuelve `null`; un `side`, `size` o `position` no reconocido vuelve a un valor seguro.

## CSS y theming

Importa los tokens una vez:

```js
import "decor-kit/tokens.css";
```

### Tokens

| Token                          | Default                     | Uso                           |
| ------------------------------ | --------------------------- | ----------------------------- |
| `--decor-color`                | `currentColor`              | Color principal.              |
| `--decor-opacity`              | `0.18`                      | Opacidad normal.              |
| `--decor-opacity-accent`       | `0.45`                      | Opacidad de `.decor--accent`. |
| `--decor-stroke`               | `1.2`                       | Grosor base.                  |
| `--decor-size-sm`              | `clamp(72px, 9vw, 130px)`   | Tamaño pequeño.               |
| `--decor-size-md`              | `clamp(110px, 14vw, 220px)` | Tamaño medio.                 |
| `--decor-size-lg`              | `clamp(160px, 22vw, 340px)` | Tamaño grande.                |
| `--decor-offset-inline`        | `-1.25rem`                  | Separación lateral.           |
| `--decor-offset-inline-mobile` | `-1.75rem`                  | Separación lateral móvil.     |

### Clases

| Clase                                             | Efecto                                             |
| ------------------------------------------------- | -------------------------------------------------- |
| `.decor`                                          | Posiciona y estila el SVG decorativo.              |
| `.decor--sm`, `.decor--md`, `.decor--lg`          | Definen el tamaño.                                 |
| `.decor--left`, `.decor--right`                   | Definen el lado.                                   |
| `.decor--top`, `.decor--bottom`, `.decor--center` | Definen la posición vertical.                      |
| `.decor--accent`                                  | Increase la opacidad.                              |
| `.section--decor`                                 | Prepara un contenedor relativo y recorta overflow. |

Ejemplo de tema:

```css
:root {
  --decor-color: #526b4f;
  --decor-opacity: 0.14;
}

[data-theme="dark"] {
  --decor-color: #a8c69d;
  --decor-opacity: 0.2;
}
```

> Las clases son globales. Si tu proyecto ya usa `.decor` o `.section--decor`, renómbralas o encapsula la hoja de estilos.

## Accesibilidad

El kit está diseñado para **decoración visual**:

- El componente React y `svgMarkup()` incluyen `aria-hidden="true"` y `focusable="false"`.
- Los SVG estáticos incluyen los mismos atributos.
- La preview oculta todas las figuras decorativas de assistive technology.
- Un SVG usado con `<img>` debe llevar `alt=""` cuando sea decorativo.

Si una figura transmite información que debe anunciarse, no la mantengas como decorativa: incrústala inline, elimina `aria-hidden`, añade `role="img"` y un nombre accesible con `<title>` o `aria-label`.

## Generador de variantes

El generador crea propuestas aleatorias en stdout. No modifica el catálogo ni escribe archivos.

```bash
npm run generate -- botanic 5
npm run generate -- flow 5
npm run generate -- celestial 5
npm run generate -- snow 3
```

Para generar resultados reproducibles:

```bash
npm run generate -- botanic 5 --seed 42
```

Opciones:

| Opción            | Descripción                                   |
| ----------------- | --------------------------------------------- |
| `--seed <número>` | Produce la misma salida con la misma semilla. |
| `--help`, `-h`    | Muestra la ayuda.                             |

La cantidad debe ser un entero entre `1` y `20`.

## Desarrollo

### Requisitos

- Node.js `22` o superior.
- npm `10` o superior.

### Comandos

| Comando                      | Descripción                                         |
| ---------------------------- | --------------------------------------------------- |
| `npm install`                | Instala dependencias de desarrollo.                 |
| `npm run lint`               | Comprueba formato y lint con Biome.                 |
| `npm run format`             | Aplica formato automáticamente.                     |
| `npm run typecheck`          | Valida las declaraciones TypeScript.                |
| `npm test`                   | Ejecuta las pruebas nativas de Node.js.             |
| `npm run check:assets`       | Verifica catálogo, SVG y preview.                   |
| `npm run check:sync`         | Detecta assets generados desactualizados.           |
| `npm run sync`               | Regenera los SVG y `preview.html` desde `index.js`. |
| `npm run check`              | Ejecuta todas las validaciones y revisa el paquete. |
| `npm run generate -- --help` | Muestra las opciones del generador.                 |

### Añadir una figura

1. Añade la geometría a `SHAPES` en `index.js`.
2. Ejecuta `npm run sync` para crear el SVG y actualizar la preview.
3. Ejecuta `npm run check`.
4. Abre `preview.html` para revisar el resultado.

`index.js` es la fuente canónica del catálogo. El script de sincronización conserva la paridad entre API, archivos SVG y preview.

## Estructura

```text
decor-kit/
├── index.js                 # Catálogo y API JavaScript
├── index.d.ts               # Tipos del entrypoint principal
├── react/
│   ├── Decor.js             # Componente React distributable
│   ├── Decor.jsx            # Alias compatible
│   └── Decor.d.ts           # Tipos del componente
├── scripts/
│   ├── generate.mjs         # Generador de variantes
│   └── sync-assets.mjs      # Sincroniza SVG y preview
├── svg/                     # 29 assets SVG
├── test/                    # Pruebas de API, React, assets y CLI
├── test-d/                  # Pruebas de tipos TypeScript
├── tokens.css               # Tokens y utilidades de posicionamiento
├── preview.html             # Catálogo generado
├── package.json
└── README.md
```

## GitHub y CI

El repositorio incluye:

- `.gitignore`, `.gitattributes` y `.editorconfig`.
- Licencia MIT.
- GitHub Actions para Node.js 22 y 24.
- Tests de API, React, CLI, metadata y paridad de assets.
- Workflow de GitHub Pages para publicar la preview.
- Issue templates y plantilla de pull request.

Para activar GitHub Pages:

1. Crea el repositorio en GitHub.
2. En **Settings → Pages**, selecciona **GitHub Actions** como source.
3. Sube `main`; el workflow publicará la preview automáticamente.

## Contribución y seguridad

- Consulta [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir una pull request.
- Reporta vulnerabilidades de forma privada mediante [Security Advisories](https://github.com/nilvictor99/decor-kit/security/advisories/new).
- Usa issues para propuestas y correcciones no sensibles.

## Licencia

[MIT](LICENSE) · Copyright © 2026 Victor

La licencia MIT cubre el código, los estilos, la documentación y los recursos SVG de este repositorio.
