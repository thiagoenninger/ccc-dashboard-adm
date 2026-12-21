import { fimDaExposicao, inicioDaExposicao } from "./dates";

/** Horário em que a exposição agendada entra no painel (PA-10). Configurável em settings. */
export const HORA_ENTRADA_PADRAO = "08:00";

export const STATUS = {
  RASCUNHO: "rascunho",
  AGENDADA: "agendada",
  EM_CARTAZ: "em-cartaz",
  ENCERRADA: "encerrada",
};

const ROTULOS = {
  rascunho: "Rascunho",
  agendada: "Agendada",
  "em-cartaz": "Em cartaz",
  encerrada: "Encerrada",
};

/**
 * Status derivado das datas e da publicação (não é gravado, para nunca ficar inconsistente):
 * nunca publicada → rascunho; publicada com início futuro → agendada; dentro das datas → em cartaz; depois → encerrada.
 * @param {import('./types').ExhibitionDraft} ex
 */
export function deriveStatus(
  ex,
  agora = new Date(),
  horaEntrada = HORA_ENTRADA_PADRAO,
) {
  if (!ex?.lastPublicationId) return STATUS.RASCUNHO;
  const inicio = inicioDaExposicao(ex.startDate, horaEntrada);
  const fim = fimDaExposicao(ex.endDate);
  if (!inicio || !fim) return STATUS.RASCUNHO;
  if (agora < inicio) return STATUS.AGENDADA;
  if (agora <= fim) return STATUS.EM_CARTAZ;
  return STATUS.ENCERRADA;
}

export function statusLabel(status) {
  return ROTULOS[status] ?? "";
}

/** Sobretítulo do editor: "Exposição em cartaz · Sala 01" (em accent: indica estado). */
export function statusEyebrow(status, room) {
  const nome = {
    rascunho: "Rascunho",
    agendada: "Exposição agendada",
    "em-cartaz": "Exposição em cartaz",
    encerrada: "Exposição encerrada",
  }[status];
  return [nome, room].filter(Boolean).join(" · ");
}
