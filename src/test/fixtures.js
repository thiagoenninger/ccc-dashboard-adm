/** Dados mínimos e completos para testes do domínio (não são o conteúdo demonstrativo do app). */
export const SETTINGS = {
  institution: "Centro Cultural de Cubatão",
  space: "Espaço Expositivo",
  startTime: "08:00",
};

const foto = (n) => ({
  key: `f${n}`,
  mediaId: `m${n}`,
  title: `Fotografia ${n}`,
  year: `19${50 + n}`,
  text: "Texto de teste com palavras suficientes para ficar dentro da faixa recomendada de trinta a sessenta palavras, descrevendo o contexto histórico e o que está retratado na imagem, sempre diferente da sinopse da exposição, para conferir a contagem e a validação do rascunho.",
});

export function midia(id, extra = {}) {
  return {
    id,
    kind: "photo",
    fileName: `${id}.jpg`,
    width: 1200,
    height: 1500,
    bytes: 2_900_000,
    contentType: "image/jpeg",
    urls: {
      original: `https://exemplo/${id}.jpg`,
      display: `https://exemplo/${id}-display.webp`,
      thumb: `https://exemplo/${id}-thumb.webp`,
    },
    credit: `Foto: Autor ${id} · Acervo`,
    uploadedAt: new Date("2026-02-10T12:00:00Z"),
    uploadedBy: { uid: "u1", name: "Ana Souza" },
    ...extra,
  };
}

export const MEDIA_BY_ID = Object.fromEntries(
  [
    midia("home", { width: 1080, height: 1920 }),
    midia("hero", { width: 1080, height: 1400 }),
    ...[1, 2, 3, 4, 5, 6].map((n) => midia(`m${n}`)),
    midia("logo1", {
      kind: "logo",
      fileName: "prefeitura.svg",
      width: null,
      height: null,
      contentType: "image/svg+xml",
      urls: { original: "https://exemplo/prefeitura.svg" },
      credit: "",
    }),
  ].map((m) => [m.id, m]),
);

/** Rascunho completo, sem erros nem avisos. */
export function rascunhoCompleto(extra = {}) {
  return {
    id: "cubatao",
    room: "Sala 01",
    titleLinesHome: ["Cubatão,", "entre a serra", "e o mar"],
    titleLinesHero: ["Cubatão, entre", "a serra e o mar"],
    subtitle: "Fotografias 1950–2020",
    curator: "Helena Prado",
    startDate: "2026-03-14",
    endDate: "2026-06-28",
    homeImage: { mediaId: "home" },
    heroImage: { mediaId: "hero" },
    synopsisLabel: "Sobre a exposição",
    synopsisLead:
      "Setenta anos de imagens contam como uma cidade se formou entre a Serra do Mar, os manguezais e o maior polo industrial do país.",
    synopsisBody:
      "Reunindo fotografias de acervos públicos e de famílias moradoras, a mostra percorre a chegada das primeiras fábricas, as vilas operárias, a crise ambiental dos anos 1980 e a recuperação da Mata Atlântica.\n\nAs imagens revelam o cotidiano de quem construiu a cidade e a paisagem que resistiu, em uma seleção que atravessa sete décadas e diferentes olhares sobre o mesmo território, do alto da serra ao estuário.",
    photos: [1, 2, 3, 4, 5, 6].map(foto),
    sponsors: [
      {
        key: "g1",
        label: "Realização",
        logos: [{ key: "l1", mediaId: "logo1" }],
      },
    ],
    lastPublicationId: null,
    publishedAt: null,
    draftDirty: true,
    ...extra,
  };
}
