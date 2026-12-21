/** Conta palavras (sequências com pelo menos uma letra ou número). */
export function countWords(texto = "") {
  const t = String(texto ?? "").trim();
  return t ? t.split(/\s+/u).filter((p) => /[\p{L}\p{N}]/u.test(p)).length : 0;
}

/** Está fora do intervalo recomendado? */
export function foraDoIntervalo(n, { min = 0, max = Infinity } = {}) {
  return n < min || n > max;
}

/** Recomendações de tamanho dos textos (DS do totem §8 e telas 02 e 04). */
export const RECOMENDACOES = {
  synopsisLead: { max: 25 },
  synopsisBody: { min: 60, max: 120 },
  photoText: { min: 30, max: 60 },
  photos: { min: 4, max: 8 },
};
