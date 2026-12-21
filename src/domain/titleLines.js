/** Linhas de título: o texto digitado no campo (Enter = nova linha) ⇄ lista de linhas. */
export const MAX_LINHAS = { titleLinesHome: 3, titleLinesHero: 2 };

/** "Cubatão,\nentre a serra\ne o mar" → ['Cubatão,', 'entre a serra', 'e o mar'] (linhas vazias saem). */
export function paraLinhas(texto = "") {
  return String(texto)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Lista de linhas → texto do campo. */
export function paraTexto(linhas = []) {
  return linhas.join("\n");
}

/** Título corrido: as linhas da Home numa frase só (cabeçalho, listas, busca). */
export function tituloCorrido(linhas = []) {
  return linhas.join(" ").replace(/\s+/g, " ").trim();
}
