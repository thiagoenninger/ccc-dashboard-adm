export const CAMPOS_DE_CONTEUDO = [
  "room",
  "titleLinesHome",
  "titleLinesHero",
  "subtitle",
  "curator",
  "startDate",
  "endDate",
  "homeImage",
  "heroImage",
  "synopsisLabel",
  "synopsisLead",
  "synopsisBody",
  "photos",
  "sponsors",
];

export function recorte(objeto, campos) {
  return structuredClone(
    Object.fromEntries(
      campos.filter((c) => c in objeto).map((c) => [c, objeto[c]]),
    ),
  );
}
