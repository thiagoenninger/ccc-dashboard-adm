/**
 * Contratos da camada de dados (plano, seção 3.7). Duas implementações cumprem estes contratos com o
 * mesmo conjunto de testes (src/test/contracts/repositoryContract.js):
 *   - memory/  — dados demonstrativos, desenvolvimento e testes;
 *   - firebase/ — Firestore, Storage e Auth (Etapas D19–D21).
 * Toda leitura contínua é `subscribe(…) → cancelar`, no mesmo formato do onSnapshot do Firestore.
 *
 * @typedef {import('../domain/types').Actor} Actor
 * @typedef {(e: DataError) => void} OnError
 *
 * @typedef {Object} ExhibitionsRepository
 * @property {(onData: (lista: import('../domain/types').ExhibitionDraft[]) => void, onError?: OnError) => () => void} subscribeAll
 * @property {(id: string, onData: (ex: import('../domain/types').ExhibitionDraft|null) => void, onError?: OnError) => () => void} subscribe
 * @property {(actor: Actor) => Promise<string>} create
 * @property {(id: string, patch: Partial<import('../domain/types').ExhibitionDraft>, actor: Actor) => Promise<void>} saveDraft
 * @property {(id: string, actor: Actor) => Promise<void>} discardDraft
 * @property {(sourceId: string, actor: Actor) => Promise<string>} duplicate
 * @property {(id: string, actor: Actor) => Promise<{ publicationId: string, publishedAt: Date }>} publish
 *
 * @typedef {Object} PublicationsRepository
 * @property {(exhibitionId: string, onData: (lista: import('../domain/types').PublicationSummary[]) => void, onError?: OnError) => () => void} subscribeHistory
 * @property {(exhibitionId: string, publicationId: string) => Promise<{ payload: object }|null>} get
 *
 * @typedef {Object} ProcessedFile   Resultado de src/media/processImage.js
 * @property {File|Blob} original
 * @property {string} fileName
 * @property {string} contentType
 * @property {number} bytes
 * @property {number|null} width
 * @property {number|null} height
 * @property {string} sha256
 * @property {Blob} [display]
 * @property {Blob} [thumb]
 *
 * @typedef {Object} MediaRepository
 * @property {(onData: (lista: import('../domain/types').MediaItem[]) => void, onError?: OnError) => () => void} subscribeAll
 * @property {(arquivos: ProcessedFile[], kind: 'photo'|'logo', actor: Actor, onProgress?: (feitos: number, total: number) => void) => Promise<import('../domain/types').MediaItem[]>} upload
 * @property {(id: string, arquivo: ProcessedFile, actor: Actor) => Promise<import('../domain/types').MediaItem>} replace
 * @property {(id: string, credit: string, actor: Actor) => Promise<void>} updateCredit
 * @property {(id: string) => Promise<void>} remove   Rejeita com MEDIA_IN_USE se alguma exposição usa a mídia.
 * @property {(id: string, onData: (usos: { id: string, title: string }[]) => void, onError?: OnError) => () => void} subscribeUsage
 *
 * @typedef {Object} PanelsRepository
 * @property {(onData: (lista: import('../domain/types').PanelView[]) => void, onError?: OnError) => () => void} subscribeAll
 * @property {(id: string, patch: { idleSeconds?: number, hours?: { start: string, end: string } }, actor: Actor) => Promise<void>} updateConfig
 * @property {(id: string, type: 'sync'|'reload', actor: Actor) => Promise<string>} sendCommand
 *
 * @typedef {{ exhibitions: ExhibitionsRepository, publications: PublicationsRepository, media: MediaRepository, panels: PanelsRepository }} Repositories
 */

/** Códigos de erro normalizados: nenhuma tela mostra mensagem crua do Firebase. */
export const CODIGOS = {
  NETWORK: "NETWORK",
  PERMISSION: "PERMISSION",
  NOT_FOUND: "NOT_FOUND",
  CONFLICT: "CONFLICT",
  MEDIA_IN_USE: "MEDIA_IN_USE",
  VALIDATION: "VALIDATION",
  UNKNOWN: "UNKNOWN",
};

const MENSAGENS = {
  NETWORK: "Sem conexão. Verifique a internet e tente de novo.",
  PERMISSION: "Sua conta não tem permissão para esta ação.",
  NOT_FOUND: "Não encontramos este item. Ele pode ter sido removido.",
  CONFLICT: "Outra pessoa alterou este item. Recarregue e tente de novo.",
  MEDIA_IN_USE: "Arquivos em uso não podem ser excluídos.",
  VALIDATION: "Há pendências antes de publicar.",
  UNKNOWN: "Algo deu errado. Tente de novo.",
};

/**
 * @typedef {Error & { code: keyof typeof CODIGOS, detalhes?: unknown }} DataError
 * @returns {DataError}
 */
export function erroDeDados(code, message = MENSAGENS[code], detalhes) {
  const e = new Error(message ?? MENSAGENS.UNKNOWN);
  e.code = CODIGOS[code] ?? CODIGOS.UNKNOWN;
  e.detalhes = detalhes;
  return e;
}

/** Mensagem pronta para a tela, para qualquer erro. */
export function mensagemDeErro(erro) {
  if (erro?.code && MENSAGENS[erro.code])
    return erro.message || MENSAGENS[erro.code];
  return MENSAGENS.UNKNOWN;
}
