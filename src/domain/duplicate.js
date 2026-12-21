import { novaChave } from "./order";

/**
 * "Duplicar" / "Duplicar como nova" (PA-21): copia textos, fotos, logos e sala; as mídias são
 * referenciadas (não copiadas). Limpa datas e histórico; o título recebe "(cópia)".
 * @param {import('./types').ExhibitionDraft} origem
 * @returns {Omit<import('./types').ExhibitionDraft, 'id'>}
 */
export function duplicateExhibition(origem) {
  const comCopia = (linhas) =>
    linhas.length
      ? [...linhas.slice(0, -1), `${linhas.at(-1)} (cópia)`]
      : ["(cópia)"];
  return {
    room: origem.room,
    titleLinesHome: comCopia(origem.titleLinesHome),
    titleLinesHero: comCopia(origem.titleLinesHero),
    subtitle: origem.subtitle,
    curator: origem.curator,
    startDate: "",
    endDate: "",
    homeImage: origem.homeImage ? { ...origem.homeImage } : null,
    heroImage: origem.heroImage ? { ...origem.heroImage } : null,
    synopsisLabel: origem.synopsisLabel,
    synopsisLead: origem.synopsisLead,
    synopsisBody: origem.synopsisBody,
    photos: origem.photos.map((f) => ({ ...f, key: novaChave("foto") })),
    sponsors: origem.sponsors.map((g) => ({
      ...g,
      key: novaChave("grupo"),
      logos: g.logos.map((l) => ({ ...l, key: novaChave("logo") })),
    })),
    lastPublicationId: null,
    publishedAt: null,
    draftDirty: true,
    duplicatedFrom: origem.id,
  };
}

/** Rascunho vazio para "+ Nova exposição". */
export function novaExposicao(room = "Sala 01") {
  return {
    room,
    titleLinesHome: [],
    titleLinesHero: [],
    subtitle: "",
    curator: "",
    startDate: "",
    endDate: "",
    homeImage: null,
    heroImage: null,
    synopsisLabel: "Sobre a exposição",
    synopsisLead: "",
    synopsisBody: "",
    photos: [],
    sponsors: [
      {
        key: novaChave("grupo"),
        label: "Realização",
        logos: [{ key: novaChave("logo"), mediaId: null }],
      },
      {
        key: novaChave("grupo"),
        label: "Apoio",
        logos: [{ key: novaChave("logo"), mediaId: null }],
      },
    ],
    lastPublicationId: null,
    publishedAt: null,
    draftDirty: true,
    duplicatedFrom: null,
  };
}
