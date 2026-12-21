import { dataValida, sobrepoe } from "./dates";
import { avisoResolucao } from "./media";
import { MAX_LINHAS, tituloCorrido } from "./titleLines";
import { countWords, foraDoIntervalo, RECOMENDACOES } from "./words";

const vazio = (t) => !String(t ?? "").trim();

/**
 * Valida o rascunho (PA-09). Erros bloqueiam a publicação; avisos só informam.
 * @param {import('./types').ExhibitionDraft} ex
 * @param {{ mediaById?: Record<string, import('./types').MediaItem>, outras?: import('./types').ExhibitionDraft[] }} [contexto]
 * @returns {{ errors: import('./types').Issue[], warnings: import('./types').Issue[] }}
 */
export function validateExhibition(ex, { mediaById = {}, outras = [] } = {}) {
  const errors = [];
  const warnings = [];
  const erro = (aba, campo, mensagem, chave) =>
    errors.push({ aba, campo, mensagem, chave });
  const aviso = (aba, campo, mensagem, chave) =>
    warnings.push({ aba, campo, mensagem, chave });

  // Identificação
  for (const campo of ["titleLinesHome", "titleLinesHero"]) {
    const onde = campo === "titleLinesHome" ? "na Home" : "na tela de detalhes";
    const linhas = ex[campo] ?? [];
    if (linhas.length === 0)
      erro("identificacao", campo, `Preencha o título ${onde}.`);
    if (linhas.length > MAX_LINHAS[campo])
      erro(
        "identificacao",
        campo,
        `O título ${onde} pode ter no máximo ${MAX_LINHAS[campo]} linhas.`,
      );
  }
  if (vazio(ex.subtitle))
    erro("identificacao", "subtitle", "Preencha o subtítulo.");
  if (vazio(ex.room)) erro("identificacao", "room", "Preencha a sala.");
  if (!dataValida(ex.startDate))
    erro(
      "identificacao",
      "startDate",
      "Informe a data de início no formato 14.03.2026.",
    );
  if (!dataValida(ex.endDate))
    erro(
      "identificacao",
      "endDate",
      "Informe a data de término no formato 28.06.2026.",
    );
  if (
    dataValida(ex.startDate) &&
    dataValida(ex.endDate) &&
    ex.endDate < ex.startDate
  ) {
    erro(
      "identificacao",
      "endDate",
      "O término precisa ser igual ou posterior ao início.",
    );
  }
  for (const outra of outras) {
    if (outra.id !== ex.id && sobrepoe(ex, outra)) {
      erro(
        "identificacao",
        "startDate",
        `As datas coincidem com a exposição "${tituloCorrido(outra.titleLinesHome)}".`,
      );
    }
  }
  for (const [campo, uso, rotulo] of [
    ["homeImage", "home", "Home"],
    ["heroImage", "hero", "Detalhes"],
  ]) {
    const id = ex[campo]?.mediaId;
    if (!id)
      erro(
        "identificacao",
        campo,
        `Escolha a fotografia de abertura da ${rotulo === "Home" ? "Home" : "tela de detalhes"}.`,
      );
    const m = id && mediaById[id];
    const a = m && avisoResolucao(uso, m.width, m.height);
    if (a) aviso("identificacao", campo, a);
  }

  // Sinopse
  if (vazio(ex.synopsisLabel))
    erro("sinopse", "synopsisLabel", "Preencha o título da seção.");
  if (vazio(ex.synopsisLead))
    erro("sinopse", "synopsisLead", "Preencha a frase de abertura.");
  if (vazio(ex.synopsisBody))
    erro("sinopse", "synopsisBody", "Preencha o texto curatorial.");
  const nLead = countWords(ex.synopsisLead);
  if (nLead && foraDoIntervalo(nLead, RECOMENDACOES.synopsisLead))
    aviso(
      "sinopse",
      "synopsisLead",
      `A frase de abertura tem ${nLead} palavras; o recomendado é até 25.`,
    );
  const nBody = countWords(ex.synopsisBody);
  if (nBody && foraDoIntervalo(nBody, RECOMENDACOES.synopsisBody))
    aviso(
      "sinopse",
      "synopsisBody",
      `O texto curatorial tem ${nBody} palavras; o recomendado é de 60 a 120.`,
    );

  // Galeria
  const fotos = ex.photos ?? [];
  if (fotos.length === 0)
    erro("galeria", "photos", "Adicione pelo menos uma fotografia.");
  else if (foraDoIntervalo(fotos.length, RECOMENDACOES.photos))
    aviso(
      "galeria",
      "photos",
      `A galeria tem ${fotos.length} fotografias; o recomendado é de 4 a 8.`,
    );
  fotos.forEach((f, i) => {
    const n = String(i + 1).padStart(2, "0");
    if (!f.mediaId)
      erro("galeria", "mediaId", `A fotografia ${n} está sem imagem.`, f.key);
    if (vazio(f.title))
      erro("galeria", "title", `A fotografia ${n} está sem título.`, f.key);
    if (vazio(f.text))
      erro("galeria", "text", `A fotografia ${n} está sem texto.`, f.key);
    const nTexto = countWords(f.text);
    if (nTexto && foraDoIntervalo(nTexto, RECOMENDACOES.photoText))
      aviso(
        "galeria",
        "text",
        `O texto da fotografia ${n} tem ${nTexto} palavras; o recomendado é de 30 a 60.`,
        f.key,
      );
    const m = f.mediaId && mediaById[f.mediaId];
    const a = m && avisoResolucao("photo", m.width, m.height);
    if (a) aviso("galeria", "mediaId", `Fotografia ${n}: ${a}`, f.key);
  });

  // Rodapé
  (ex.sponsors ?? []).forEach((g, i) => {
    if (vazio(g.label))
      erro("rodape", "label", `Dê um nome ao grupo ${i + 1} do rodapé.`, g.key);
    if ((g.logos ?? []).length === 0)
      aviso(
        "rodape",
        "logos",
        `O grupo "${g.label || i + 1}" não tem logos e ficará fora do painel.`,
        g.key,
      );
  });

  return { errors, warnings };
}

/**
 * Resumo de uma linha para listas (Programadas): "Faltam 3 textos de fotografia".
 * @param {{ errors: import('./types').Issue[] }} resultado
 */
export function summarizeIssues({ errors }) {
  if (errors.length === 0) return "";
  const semTexto = errors.filter(
    (e) => e.aba === "galeria" && e.campo === "text",
  ).length;
  if (semTexto === errors.length)
    return semTexto === 1
      ? "Falta 1 texto de fotografia"
      : `Faltam ${semTexto} textos de fotografia`;
  return errors.length === 1
    ? errors[0].mensagem.replace(/\.$/, "")
    : `${errors.length} pendências antes de publicar`;
}
