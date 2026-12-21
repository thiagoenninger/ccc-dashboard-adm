/**
 * Tipos do Dashboard (JSDoc). O projeto é JavaScript: estes tipos documentam o modelo de dados
 * (docs/MODELO_DE_DADOS.md) e dão dicas no VS Code.
 *
 * @typedef {{ uid: string, name: string }} Actor
 *
 * @typedef {Object} DraftPhoto
 * @property {string} key       Chave estável (React, ?foto=).
 * @property {string|null} mediaId
 * @property {string} title     Também vira o texto alternativo no painel.
 * @property {string} year
 * @property {string} text      Texto sobre a fotografia (30–60 palavras).
 *
 * @typedef {{ key: string, mediaId: string|null }} DraftLogo
 * @typedef {{ key: string, label: string, logos: DraftLogo[] }} DraftSponsorGroup
 *
 * @typedef {Object} ExhibitionDraft   Documento exhibitions/{id} (rascunho + metadados).
 * @property {string} id
 * @property {string} room                 "Sala 01" (uma sala só)
 * @property {string[]} titleLinesHome     Até 3 linhas
 * @property {string[]} titleLinesHero     Até 2 linhas
 * @property {string} subtitle
 * @property {string} curator
 * @property {string} startDate            "AAAA-MM-DD" (data civil em America/Sao_Paulo)
 * @property {string} endDate
 * @property {{ mediaId: string }|null} homeImage
 * @property {{ mediaId: string }|null} heroImage
 * @property {string} synopsisLabel
 * @property {string} synopsisLead
 * @property {string} synopsisBody         Parágrafos separados por linha em branco
 * @property {DraftPhoto[]} photos         A ordem é a ordem no painel
 * @property {DraftSponsorGroup[]} sponsors
 * @property {string|null} lastPublicationId
 * @property {Date|null} publishedAt
 * @property {boolean} draftDirty          Rascunho diferente da última publicação
 * @property {string|null} [duplicatedFrom]
 * @property {boolean} [demo]
 * @property {Date} [createdAt]
 * @property {Actor} [createdBy]
 * @property {Date} [updatedAt]
 * @property {Actor} [updatedBy]
 * Campos derivados (recalculados a cada gravação):
 * @property {string} [title]              Título corrido
 * @property {string[]} [mediaIds]         Todas as mídias usadas (consulta "Usado em")
 * @property {string} [searchText]         Título + curadoria, sem acentos (busca do Arquivo)
 * @property {{ errors: number, warnings: number, summary: string }} [issues]
 *
 * @typedef {Object} MediaItem             Documento media/{id}.
 * @property {string} id
 * @property {'photo'|'logo'} kind
 * @property {string} fileName
 * @property {number|null} width           null para SVG ("Vetor")
 * @property {number|null} height
 * @property {number} bytes
 * @property {string} contentType
 * @property {string} [sha256]
 * @property {{ original: string, display?: string, thumb?: string }} urls
 * @property {string} credit               Crédito da imagem (editável na edição da foto)
 * @property {Date} uploadedAt
 * @property {Actor} uploadedBy
 *
 * @typedef {Object} PublicationSummary
 * @property {string} id
 * @property {Date} publishedAt
 * @property {Actor} publishedBy
 *
 * @typedef {Object} PanelView             panels/{id} + panelStatus/{id}
 * @property {string} id                   "EE-SALA01"
 * @property {string} name
 * @property {string} location
 * @property {boolean} isPrimary
 * @property {60|90|120} idleSeconds
 * @property {{ start: string, end: string }} hours
 * @property {{ lastSeenAt: Date|null, lastSyncAt: Date|null, appVersion: string, resolution: string,
 *   displaying: { exhibitionId: string, publicationId: string, publishedAt: Date, title: string, homeImage?: string }|null }} status
 * @property {{ id: string, type: 'sync'|'reload', status: 'pending'|'done'|'failed', createdAt: Date }|null} lastCommand
 *
 * @typedef {{ campo: string, aba: 'identificacao'|'sinopse'|'galeria'|'rodape', mensagem: string, chave?: string }} Issue
 */
export {};
