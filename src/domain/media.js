/** Regras de arquivos (PA-35) e resoluções mínimas (telas 01 e 04). */
export const TIPOS = {
  photo: ["image/jpeg", "image/png", "image/webp"],
  logo: ["image/png", "image/svg+xml"],
};
export const ACEITA = {
  photo: TIPOS.photo.join(","),
  logo: TIPOS.logo.join(","),
};
export const LIMITE_BYTES = { photo: 30 * 1024 * 1024, logo: 5 * 1024 * 1024 };

/** Tamanho mínimo recomendado por uso: abaixo disso, aviso (não bloqueia). */
export const MINIMOS = {
  home: { largura: 1080, altura: 1920, rotulo: "Home" },
  hero: { largura: 1080, altura: 1180, rotulo: "Detalhes" },
  photo: { largura: 1200, altura: 1500, rotulo: "fotografia" },
};

/** Mensagem de erro do arquivo, ou null se ele for aceito. */
export function validarArquivo(arquivo, kind) {
  if (!TIPOS[kind].includes(arquivo.type)) {
    return kind === "logo"
      ? `${arquivo.name}: envie o logo em PNG ou SVG.`
      : `${arquivo.name}: envie a imagem em JPEG, PNG ou WebP.`;
  }
  if (arquivo.size > LIMITE_BYTES[kind]) {
    const mb = LIMITE_BYTES[kind] / (1024 * 1024);
    return `${arquivo.name}: o arquivo passa de ${mb} MB. Reduza o tamanho e envie de novo.`;
  }
  return null;
}

/** Aviso de resolução abaixo do recomendado (ou null). */
export function avisoResolucao(uso, largura, altura) {
  const m = MINIMOS[uso];
  if (!m || !largura || !altura) return null;
  if (largura >= m.largura && altura >= m.altura) return null;
  return `A imagem tem ${largura} × ${altura} px; o recomendado para ${m.rotulo} é pelo menos ${m.largura} × ${m.altura} px.`;
}

/** "refinaria-turno-1971.jpg" → "refinaria-turno-1971" */
export function nomeSemExtensao(nome = "") {
  return nome.replace(/\.[^.]+$/, "");
}

/** URL de miniatura de uma mídia (thumb → display → original). */
export function urlMiniatura(midia) {
  return midia?.urls?.thumb ?? midia?.urls?.display ?? midia?.urls?.original;
}

/** URL de exibição de uma mídia (display → original). */
export function urlExibicao(midia) {
  return midia?.urls?.display ?? midia?.urls?.original;
}
