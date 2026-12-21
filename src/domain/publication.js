import { normalizeExhibition } from "espaco-expositivo/domain/normalize";
import { formatPeriodLong, formatPeriodShort } from "./format";
import { nomeSemExtensao, urlExibicao } from "./media";
import { tituloCorrido } from "./titleLines";

/**
 * Gera o conteúdo publicado no formato que o app do painel lê (`Exhibition`, schemaVersion 1)
 * e confere com o próprio `normalizeExhibition` do Espaço Expositivo (pacote compartilhado).
 * @param {import('./types').ExhibitionDraft} ex
 * @param {{ mediaById: Record<string, import('./types').MediaItem>, settings: { institution: string, space: string }, demo?: boolean }} ctx
 * @returns {{ payload: object, warnings: string[] }}
 */
export function toPublicationPayload(
  ex,
  { mediaById, settings, demo = false },
) {
  const titulo = tituloCorrido(ex.titleLinesHome);
  const imagem = (ref) => {
    const m = ref?.mediaId && mediaById[ref.mediaId];
    return m ? { src: urlExibicao(m), alt: titulo } : null;
  };
  const payload = {
    schemaVersion: 1,
    id: ex.id,
    demo,
    institution: settings.institution,
    space: settings.space,
    room: ex.room.trim(),
    status: "Em cartaz",
    title: titulo,
    titleLinesHome: ex.titleLinesHome,
    titleLinesHero: ex.titleLinesHero,
    subtitle: ex.subtitle.trim(),
    period: formatPeriodLong(ex.startDate, ex.endDate),
    periodShort: formatPeriodShort(ex.startDate, ex.endDate),
    curator: ex.curator.trim(),
    homeImage: imagem(ex.homeImage),
    heroImage: imagem(ex.heroImage),
    synopsisLabel: ex.synopsisLabel.trim(),
    synopsisLead: ex.synopsisLead.trim(),
    synopsisBody: ex.synopsisBody
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
    photos: ex.photos
      .filter((f) => mediaById[f.mediaId])
      .map((f) => {
        const m = mediaById[f.mediaId];
        return {
          src: urlExibicao(m),
          thumb: m.urls.thumb,
          alt: f.title.trim(),
          title: f.title.trim(),
          year: f.year.trim(),
          text: f.text.trim(),
          credit: m.credit?.trim() ?? "",
        };
      }),
    // Grupos sem nenhum logo ficam fora do painel (o app avisaria "sem logos").
    sponsors: ex.sponsors
      .filter((g) => g.logos.length > 0)
      .map((g) => ({
        label: g.label.trim(),
        logos: g.logos.map((l) => {
          const m = l.mediaId && mediaById[l.mediaId];
          return m
            ? { src: m.urls.original, alt: nomeSemExtensao(m.fileName) }
            : { alt: `Logo de ${g.label.trim()}` };
        }),
      })),
    settings: { idleSeconds: 90 },
  };
  const { warnings } = normalizeExhibition(payload);
  return { payload, warnings };
}

/** URLs de todas as imagens da publicação (o painel guarda para funcionar sem internet). */
export function mediaManifest(payload) {
  const urls = [
    payload.homeImage?.src,
    payload.heroImage?.src,
    ...payload.photos.flatMap((p) => [p.src, p.thumb]),
    ...payload.sponsors.flatMap((g) => g.logos.map((l) => l.src)),
  ].filter(Boolean);
  return [...new Set(urls)];
}

/** JSON com chaves em ordem (mesmo conteúdo → mesmo texto). */
function estavel(valor) {
  if (Array.isArray(valor)) return `[${valor.map(estavel).join(",")}]`;
  if (valor && typeof valor === "object") {
    return `{${Object.keys(valor)
      .filter((k) => valor[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${estavel(valor[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(valor);
}

/** Impressão digital do conteúdo (FNV-1a 32 bits): detecta publicação sem mudança. */
export function contentHash(payload) {
  let h = 0x811c9dc5;
  for (const c of estavel(payload)) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
