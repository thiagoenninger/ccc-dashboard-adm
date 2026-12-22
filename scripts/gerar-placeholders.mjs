/*
 * Gera as imagens SVG dos dados demonstrativos do Dashboard em public/demo (sem rede, sem fotos reais).
 * Uso: npm run placeholders
 * Só servem para o modo de demonstração (dados em memória). Com o Firebase, as imagens vêm do Storage.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SAIDA = join(import.meta.dirname, "..", "public", "demo");
mkdirSync(SAIDA, { recursive: true });

const FOTOS = [
  "serra-do-mar-1958",
  "vila-operaria-1963",
  "refinaria-turno-1971",
  "manguezal-estuario-1984",
  "estacao-ferroviaria-1992",
  "mata-atlantica-2019",
  "oficina-caldeiraria-1975",
  "rio-cubatao-nascente",
  "locomotiva-1950",
  "vila-parisi-1982",
  "bloco-centro-1968",
  "retrato-jardim-casqueiro",
];
const LOGOS = [
  "prefeitura-cubatao",
  "secretaria-cultura",
  "lei-incentivo",
  "patrocinador-a",
  "patrocinador-b",
  "apoio-sesc",
  "apoio-sindicato",
];

// [céu, horizonte, terreno] — tons de paisagem que variam por imagem.
const PALETAS = [
  ["#5d7486", "#2c3a44", "#141a1d"],
  ["#c9a46a", "#6b4f33", "#1f1a14"],
  ["#8a8f96", "#3b3d40", "#171717"],
  ["#4f6f78", "#22343a", "#0f1719"],
  ["#a39a8b", "#4d473d", "#1b1915"],
  ["#6f8a5a", "#2f3f24", "#111710"],
];

/** Gerador pseudoaleatório determinístico: as imagens saem sempre iguais. */
function sorteio(semente) {
  let s = semente;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function foto(nome, i) {
  const [ceu, horizonte, terreno] = PALETAS[i % PALETAS.length];
  const r = sorteio(i + 7);
  const camadas = [0.55, 0.66, 0.78].map((base, c) => {
    const pts = ["0,1000"];
    for (let k = 0; k <= 10; k += 1)
      pts.push(`${k * 80},${Math.round(1000 * (base + (r() - 0.5) * 0.12))}`);
    pts.push("800,1000");
    return `<polygon points="${pts.join(" ")}" fill="${c === 2 ? terreno : horizonte}" opacity="${0.55 + c * 0.2}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ceu}"/><stop offset="0.6" stop-color="${horizonte}"/><stop offset="1" stop-color="${terreno}"/></linearGradient></defs>
  <rect width="800" height="1000" fill="url(#c)"/>
  ${camadas.join("\n  ")}
  <text x="40" y="960" font-family="Arial, sans-serif" font-size="26" fill="#f1efe8" fill-opacity="0.55">${nome} · demonstração</text>
</svg>
`;
}

function logo(nome) {
  const texto = nome.replace(/-/g, " ").toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="128" viewBox="0 0 320 128">
  <rect x="8" y="40" width="48" height="48" fill="none" stroke="#f1efe8" stroke-width="4"/>
  <text x="72" y="74" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="22" fill="#f1efe8">${texto}</text>
</svg>
`;
}

FOTOS.forEach((n, i) => writeFileSync(join(SAIDA, `${n}.svg`), foto(n, i)));
LOGOS.forEach((n) => writeFileSync(join(SAIDA, `${n}.svg`), logo(n)));
console.log(
  `${FOTOS.length + LOGOS.length} imagens demonstrativas em public/demo`,
);
