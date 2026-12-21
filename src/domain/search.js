/** Texto sem acentos e em minúsculas, para busca. */
export function normalizarBusca(texto = "") {
  return String(texto)
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** A exposição corresponde à busca (título ou curadoria)? */
export function correspondeBusca(searchText, consulta) {
  const q = normalizarBusca(consulta);
  return !q || normalizarBusca(searchText).includes(q);
}
