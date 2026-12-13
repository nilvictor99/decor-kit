# Changelog

Todas las novedades relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es/1.1.0/) y el proyecto usa [Semantic Versioning](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Configuración completa de Git para GitHub.
- CI para Node.js 22 y 24.
- Pruebas de API, React, CLI, metadata y assets.
- Tipos TypeScript para el API principal y el componente React.
- Preview generada y sincronizada desde el catálogo.
- Workflow de publicación para GitHub Pages.

### Changed

- README reescrito con instalación, API, theming, accesibilidad y desarrollo.
- Componente React distributable sin depender de una transformación JSX externa.
- CSS responsive con propiedades lógicas y sin perder los tamaños en móvil.
- Generador CLI con validación, ayuda y semillas reproducibles.

### Fixed

- `svgMarkup()` ya no permite inyectar atributos mediante `strokeWidth`.
- La consulta de figuras ignora propiedades heredadas del prototype.
- `decor--center` centra correctamente en ambos ejes.
- La opacidad móvil ya no sobrescribe los tamaños `sm`, `md` y `lg`.

## [0.1.0] - 2026-12-13

### Added

- Catálogo inicial de 29 decoraciones SVG.
- API JavaScript ESM.
- Componente React.
- Tokens CSS y preview estática.
- Generador de variantes.
