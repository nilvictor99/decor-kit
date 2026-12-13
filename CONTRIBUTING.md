# Cómo contribuir

Gracias por querer mejorar **decor-kit**. Las contribuciones pequeñas, enfocadas y verificadas son las más fáciles de revisar.

## Requisitos

- Node.js 22 o superior.
- npm 10 o superior.

## Preparación

```bash
git clone https://github.com/nilvictor99/decor-kit.git
cd decor-kit
npm install
```

Antes de enviar cambios:

```bash
npm run check
```

Este comando ejecuta Biome, verifica que los assets estén sincronizados, corre las pruebas y revisa el contenido del paquete.

## Flujo de trabajo

1. Crea una rama descriptiva desde `main`.
2. Realiza un cambio acotado.
3. Añade o actualiza pruebas cuando cambie el comportamiento.
4. Ejecuta `npm run check`.
5. Abre una pull request explaining the objective, the solution and how it was verified.

```bash
git switch -c feature/new-decoration
```

## Añadir una decoración

1. Añade la geometría a `SHAPES` dentro de `index.js`.
2. Ejecuta `npm run sync` para generar el SVG y actualizar la preview.
3. No edites a mano `svg/` ni `preview.html`; ambos se generan desde el catálogo.
4. Revisa el diseño abriendo `preview.html`.
5. Ejecuta `npm run check`.

## Convenciones

- Mantén el estilo del código cercano y usa Biome como fuente de verdad.
- Prefiere nombres descriptivos y cambios pequeños.
- No añadas dependencias runtime sin una necesidad clara.
- Mantén los SVG sin scripts, recursos externos ni manejadores de eventos.
- Las decoraciones son decorativas: conserva `aria-hidden="true"` y `focusable="false"`.
- Documenta cualquier cambio de API pública en `README.md` y `CHANGELOG.md`.

## Commits y pull requests

- Usa mensajes claros y, cuando sea posible, Conventional Commits.
- Mantén una pull request enfocada en un solo objetivo.
- Completa la plantilla de pull request.
- No incluyas secretos, tokens, datos personales ni archivos generados innecesarios.

## Seguridad

No publiques vulnerabilidades en un issue público. Sigue el proceso descrito en [SECURITY.md](SECURITY.md).
