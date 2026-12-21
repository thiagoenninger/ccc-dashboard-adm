import { normalizarBusca } from "./search";
import { tituloCorrido } from "./titleLines";
import { summarizeIssues, validateExhibition } from "./validation";

/** Todas as mídias usadas pela exposição (para "Usado em" e para impedir exclusão). */
export function collectMediaIds(ex) {
  const ids = [
    ex.homeImage?.mediaId,
    ex.heroImage?.mediaId,
    ...(ex.photos ?? []).map((f) => f.mediaId),
    ...(ex.sponsors ?? []).flatMap((g) => g.logos.map((l) => l.mediaId)),
  ].filter(Boolean);
  return [...new Set(ids)];
}

/**
 * Campos derivados gravados junto com o rascunho, para as listas não precisarem recalcular.
 * @param {import('./types').ExhibitionDraft} ex
 */
export function derivedFields(ex, contexto = {}) {
  const titulo = tituloCorrido(ex.titleLinesHome);
  const resultado = validateExhibition(ex, contexto);
  return {
    title: titulo,
    mediaIds: collectMediaIds(ex),
    searchText: normalizarBusca(`${titulo} ${ex.curator ?? ""}`),
    issues: {
      errors: resultado.errors.length,
      warnings: resultado.warnings.length,
      summary: summarizeIssues(resultado),
    },
  };
}
