#!/usr/bin/env node

const HELP = `
Genera variantes decorativas SVG.

Uso:
  node scripts/generate.mjs [familia] [cantidad] [--seed <número>]

Familias:
  botanic    Hojas y ramas
  flow       Ondas y líneas fluidas
  celestial  Estrellas, lunas y destellos
  snow       Copos de nieve

Opciones:
  --seed <número>  Produce una salida reproducible
  --help, -h       Muestra esta ayuda

La cantidad debe ser un entero entre 1 y 20.
`.trim();

function parseArguments(args) {
  const options = {
    family: "botanic",
    count: 5,
    seed: undefined,
    help: false,
  };
  const positional = [];

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];

    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }

    if (argument === "--seed") {
      const value = args[index + 1];
      const seed = Number(value);
      if (!value || !Number.isInteger(seed) || seed < 0 || seed > 4294967295) {
        throw new Error("--seed debe ser un entero entre 0 y 4294967295.");
      }
      options.seed = seed;
      index += 1;
      continue;
    }

    if (argument.startsWith("-")) {
      throw new Error(`Opción desconocida: ${argument}`);
    }

    positional.push(argument.toLowerCase());
  }

  if (positional.length > 2) {
    throw new Error("Demasiados argumentos. Consulta --help.");
  }

  if (positional[0]) options.family = positional[0];
  if (positional[1] !== undefined) {
    const count = Number(positional[1]);
    if (!Number.isInteger(count) || count < 1 || count > 20) {
      throw new Error("La cantidad debe ser un entero entre 1 y 20.");
    }
    options.count = count;
  }

  return options;
}

function createRandom(seed) {
  if (seed === undefined) return Math.random;

  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function createSvg({ viewBox, body, strokeWidth = 1.2 }) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    body,
    "</svg>",
  ].join("\n");
}

function createBotanic(random) {
  const height = 520;
  const width = 220;
  const x = 110;
  const lean = random() * 60 - 30;
  const tipX = x + lean;
  const stem = `M${x} ${height}C${x + random() * 20 - 10} ${height * 0.75} ${
    x + lean * 0.4
  } ${height * 0.45} ${tipX} ${random() * 60 + 60}`;
  const paths = [stem];
  const leafCount = Math.floor(random() * 3 + 4);

  for (let index = 0; index < leafCount; index += 1) {
    const progress = 0.18 + (index / leafCount) * 0.68;
    const y = Math.round(height * (1 - progress));
    const direction = index % 2 === 0 ? -1 : 1;
    const length = Math.round(random() * 18 + 28);
    const lift = Math.round(random() * 24 + 28);
    const deltaX = direction * length;
    const centerX = x + lean * (1 - progress) * 0.5;

    paths.push(
      `M${Math.round(centerX)} ${y}c${Math.round(deltaX * 0.5)} ${Math.round(
        -lift * 0.35,
      )} ${Math.round(deltaX * 0.8)} ${Math.round(-lift * 0.75)} ${deltaX} ${Math.round(-lift)}`,
    );
    paths.push(
      `M${Math.round(centerX)} ${y}c${Math.round(deltaX * 0.45)} ${Math.round(
        lift * 0.15,
      )} ${Math.round(deltaX * 0.2)} ${Math.round(lift * 0.05)} ${Math.round(
        -deltaX * 0.2,
      )} ${Math.round(-lift * 0.15)}`,
    );
  }

  return createSvg({
    viewBox: `0 0 ${width} ${height}`,
    body: paths.map((path) => `  <path d="${path}"/>`).join("\n"),
  });
}

function createFlow(random) {
  const width = 320;
  const height = 140;
  const lineCount = Math.floor(random() * 3 + 3);
  const paths = [];

  for (let line = 0; line < lineCount; line += 1) {
    const y = 25 + line * ((height - 40) / Math.max(1, lineCount - 1));
    const amplitude = random() * 16 + 14;
    const segment = random() * 40 + 60;
    let path = `M10 ${Math.round(y)}`;

    for (let x = 10; x < width - 20; x += segment) {
      const direction = (x / segment) % 2 === 0 ? -1 : 1;
      path += `C${Math.round(x + segment * 0.35)} ${Math.round(
        y + direction * amplitude,
      )} ${Math.round(x + segment * 0.65)} ${Math.round(
        y - direction * amplitude,
      )} ${Math.round(Math.min(width - 10, x + segment))} ${Math.round(
        y + direction * (random() * 12 - 6),
      )}`;
    }

    paths.push(path);
  }

  return createSvg({
    viewBox: `0 0 ${width} ${height}`,
    body: paths.map((path) => `  <path d="${path}"/>`).join("\n"),
  });
}

function createSnowflake(random) {
  const arms = random() > 0.5 ? 8 : 6;
  const radius = 40;
  const center = 50;
  const lines = [];

  for (let index = 0; index < arms; index += 1) {
    const angle = (Math.PI * 2 * index) / arms;
    lines.push(
      `M${center} ${center}L${Math.round(center + Math.cos(angle) * radius)} ${Math.round(
        center + Math.sin(angle) * radius,
      )}`,
    );
  }

  return createSvg({
    viewBox: "0 0 100 100",
    body: `  <path d="${lines.join(" ")}"/>\n  <circle cx="${center}" cy="${center}" r="4"/>`,
  });
}

function createCelestial(random) {
  const type = random();
  if (type < 0.34) return createSnowflake(random);
  if (type < 0.67) {
    const radius = random() * 12 + 24;
    const innerRadius = radius * (random() * 0.15 + 0.7);
    const center = 50;
    const offset = radius * 0.35;
    return createSvg({
      viewBox: "0 0 100 100",
      strokeWidth: 1.3,
      body: `  <path d="M${center + offset} ${center - radius}A${radius} ${radius} 0 1 0 ${
        center + offset
      } ${center + radius}A${innerRadius} ${innerRadius} 0 1 1 ${
        center + offset
      } ${center - radius}Z"/>`,
    });
  }

  return createSvg({
    viewBox: "0 0 100 100",
    body: `  <path d="M50 10L50 90M10 50L90 50M22 22L78 78M78 22L22 78"/>\n  <circle cx="50" cy="50" r="${Math.round(random() * 4 + 4)}"/>`,
  });
}

const generators = {
  botanic: createBotanic,
  flow: createFlow,
  celestial: createCelestial,
  snow: createSnowflake,
};

try {
  const options = parseArguments(process.argv.slice(2));

  if (options.help) {
    console.log(HELP);
    process.exit(0);
  }

  const generate = generators[options.family];
  if (!generate) {
    throw new Error(
      `Familia desconocida: ${options.family}. Usa: ${Object.keys(generators).join(" | ")}.`,
    );
  }

  const random = createRandom(options.seed);
  const seedComment = options.seed === undefined ? "" : ` seed:${options.seed}`;

  for (let index = 0; index < options.count; index += 1) {
    console.log(`<!-- ${options.family} #${index + 1}${seedComment} -->`);
    console.log(generate(random));
    console.log();
  }
} catch (error) {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  console.error("Usa --help para consultar las opciones disponibles.");
  process.exit(1);
}
