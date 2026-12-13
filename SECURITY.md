# Seguridad

## Reportar una vulnerabilidad

No abras un issue público para reportar un problema de seguridad. Usa el reporte privado de GitHub:

**https://github.com/nilvictor99/decor-kit/security/advisories/new**

Incluye, cuando sea posible:

- Descripción del problema y alcance.
- Pasos para reproducirlo.
- Versión o commit afectado.
- Impacto esperado.
- Una propuesta de mitigación, si conoces una.

La respuesta habitual es un acuse de recibo en pocos días. La vulnerabilidad se confirmará, priorizará y resolverá antes de cualquier publicación de detalle técnico.

## Alcance

Este proyecto procesa únicamente SVG incluidos en el repositorio. Los ejemplos prioritarios son:

- Inyección de markup o atributos en la API `svgMarkup()`.
- Ejecución de scripts dentro de los SVG.
- Bypass de las restricciones de `strokeWidth`.
- Archivos generados que no coinciden con el catálogo.
- Dependencias de desarrollo con vulnerabilidades conocidas.

## Uso seguro

- Trata `svgMarkup()` como una API para datos propios del kit, no para HTML arbitrario.
- No introduzcas SVG descargados de terceros sin revisarlos.
- Mantén las actualizaciones de Node.js, npm y las dependencias de desarrollo al día.
