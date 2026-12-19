# Qué estilo es este

Lo que muestras es **organic line art / botanical line illustration**: ilustración vectorial de trazo fino (stroke), sin relleno, monocromo sobre un fondo oscuro, con composición decorativa en los márgenes. Es la evolución web del "continuous line drawing" y tiene raíz en el diseño orgánico tipo Art Nouveau [[4]][[7]]. Un detalle: tu imagen ya mezcla **dos familias** — la rama botánica central y los pequeños copos/estrellas de las esquinas, que serían una familia "celestial". Esa es justo la clave para armar tu librería: no una sola categoría, sino varias familias que combinen entre sí.

# Familias de formas para tu librería

Piensa en "tokens visuales" organizados por familia. Cada una da decenas de variantes con la misma técnica (path fino, `fill:none`, `stroke-linecap:round`):

**1. Botanic** (la que ya tienes)
- Tallo con hojas alternas (tu ejemplo), helecho, rama con hojas simples
- Enredadera con zarcillos en espiral, hierba/grama, espigas
- Semillas tipo diente de león, palmera, hojas grandes en contorno (monstera, eucalipto)
- Raíces, brotes, ramas secas con nudos

**2. Celestial / cósmico** (los copos de tu imagen pertenecen aquí)
- Sparkles de 4 puntas, estrellas de 6/8 radios, soles con rayos discontinuos
- Lunas en cuarto, órbitas concéntricas, constelaciones (puntos unidos con líneas)
- Copos de nieve, cometas con estela

**3. Flow / topográfico** (orgánico abstracto)
- Curvas de nivel tipo mapa topográfico, ondas paralelas, rizos (squiggles)
- Corrientes de aire, agua, hilos que se entrelazan
- Se generan facilísimo con Haikei (waves, blobs, layered waves) [[8]][[11]] y con generadores de contornos topográficos [[23]][[27]]

**4. Geometric minimal**
- Arcos sueltos, círculos concéntricos, retículas de puntos, cruces/plus
- Medias lunas apiladas, espirales áureas, líneas radiales

**5. Hand-drawn / sketch**
- Las mismas formas de arriba pero con trazo tembloroso (librería rough.js) para dar calidez
- Garabatos, subrayados a mano, doodles de estrellas

**6. Corner & frame decorations**
- Versiones pequeñas de las familias 1–4 pensadas para esquinas, separadores de sección, marcas de agua y divisores (hr decorativos)

# Cómo estructurar la librería

```
/decor
  /botanic     stem-fern, branch-leaf, vine-tendril, grass-blade, seed-head, palm-frond
  /celestial   sparkle-4, star-6, sun-arc, moon-crescent, orbit-rings, snowflake
  /flow        wave-line, topo-rings, squiggle, ripple, wind
  /geo         arc-set, dot-grid, plus, concentric-circles
  /sketch      doodle-star, squiggle-rough
```

Reglas comunes para que todo "combine" (esto es lo que hace que se vea profesional):
- `fill="none" stroke="currentColor"` → hereda el color del tema y funciona en dark/light
- `stroke-width` entre 1 y 1.5, `stroke-linecap="round"`, `stroke-linejoin="round"`
- Opacidad por rol: fondo decorativo 8–15%, acento 40–60%
- Variables CSS para color y grosor: `--decor-stroke`, `--decor-opacity`
- Variantes por tamaño: `sm` (esquina), `md` (sección), `lg` (hero)

# Semillas de código para empezar

**Rama botánica (tu estilo):**
```svg
<svg viewBox="0 0 200 400" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">
  <path d="M110 0 C125 90 85 190 105 400"/>
  <path d="M112 70 C75 78 52 105 50 140"/>
  <path d="M104 140 C145 150 165 185 162 225"/>
  <path d="M100 220 C60 232 42 268 45 305"/>
  <path d="M103 290 C140 300 158 335 155 372"/>
</svg>
```

**Enredadera con zarcillo:**
```svg
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
  <path d="M10 90 C40 82 30 45 60 35 C88 26 80 62 92 70"/>
  <path d="M60 35 c9 -12 24 -7 19 5 c-4 10 -18 7 -15 -3"/>
  <path d="M38 60 c-12 -6 -10 -20 2 -18 c10 2 9 14 -1 13"/>
</svg>
```

**Sparkle / estrella de 6 radios (familia celestial):**
```svg
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
  <path d="M50 8 V92 M14 29 L86 71 M86 29 L14 71"/>
  <path d="M50 30 l-7 7 M50 30 l7 7 M50 70 l-7 -7 M50 70 l7 -7"/>
</svg>
```

**Sol de líneas (celestial/geo):**
```svg
<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
  <path d="M30 70 a22 22 0 0 1 40 0"/>
  <path d="M50 34 v-10 M28 46 l-7 -7 M72 46 l7 -7 M18 66 h-10 M92 66 h10"/>
</svg>
```

# Herramientas para producir formas en masa

- **Haikei** [[8]] y **Blobmaker** [[14]]: generan waves, blobs y escamas orgánicas en SVG listo para copiar.
- **Generadores topográficos** [[23]][[27]]: curvas de nivel reales o procedurales, perfectas para la familia flow.
- **Tabler / Lucide / Phosphor** [[17]][[18]][[22]]: ya tienen hojas, soles, estrellas y copos en estilo line art con `stroke=currentColor` — úsalos como base y modifícalos.
- **Vecteezy "botanical line"** [[1]]: referencia visual para extraer siluetas y redibujarlas con tus reglas de trazo.
- **Generativo con código**: una función JS que dibuja un tallo (curva Bézier) y le añade hojas en ángulos aleatorios te da infinitas variantes "botanic" sin repetir; igual para squiggles con ruido Perlin.

Si quieres, en el siguiente paso te puedo generar un set completo de una familia (p. ej. 10 variantes de enredaderas o de soles) en SVG listos para pegar en tu librería, o el componente React/Vue que los renderiza con props de color, tamaño y opacidad.