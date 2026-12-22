import { fimDaExposicao, inicioDaExposicao } from "../../domain/dates";
import { derivedFields } from "../../domain/derived";
import { duplicateExhibition, novaExposicao } from "../../domain/duplicate";
import { novaChave } from "../../domain/order";
import {
  contentHash,
  mediaManifest,
  toPublicationPayload,
} from "../../domain/publication";
import { validateExhibition } from "../../domain/validation";
import { CAMPOS_DE_CONTEUDO, recorte } from "../content";
import { erroDeDados } from "../repositories";
import { criarSeed } from "./seed";

export function createMemoryRepositories({
  seed,
  agora = () => new Date(),
  latenciaMs = 0,
  painelMs = 1200,
  criarUrl,
} = {}) {
  const estado = structuredClone(seed ?? criarSeed(agora()));
  const ouvintes = new Set();
  let falhaPendente = null;
  const urlDe =
    criarUrl ??
    ((blob) =>
      globalThis.URL?.createObjectURL?.(blob) ??
      `blob:memoria/${novaChave("arquivo")}`);

  const notificar = () => ouvintes.forEach((f) => f());
  const esperar = () =>
    latenciaMs
      ? new Promise((r) => setTimeout(r, latenciaMs))
      : Promise.resolve();

  /** Toda operação passa aqui: aplica a falha simulada (testes) e a latência. */
  async function operacao(fn) {
    await esperar();
    if (falhaPendente) {
      const code = falhaPendente;
      falhaPendente = null;
      throw erroDeDados(code);
    }
    const resultado = fn();
    notificar();
    return resultado;
  }

  function assinar(calcular, onData, onError) {
    const emitir = () => {
      try {
        onData(structuredClone(calcular()));
      } catch (e) {
        onError?.(e);
      }
    };
    ouvintes.add(emitir);
    queueMicrotask(emitir);
    return () => ouvintes.delete(emitir);
  }

  const mediaById = () => estado.media;
  const publicadasExceto = (id) =>
    Object.values(estado.exhibitions).filter(
      (e) => e.id !== id && e.lastPublicationId,
    );
  const ultimaPublicacao = (id) =>
    (estado.publications[id] ?? []).find(
      (p) => p.id === estado.exhibitions[id]?.lastPublicationId,
    );
  const exigir = (id) =>
    estado.exhibitions[id] ??
    (() => {
      throw erroDeDados("NOT_FOUND");
    })();

  /** Recalcula os derivados e se o rascunho difere da última publicação. */
  function atualizarDerivados(ex) {
    Object.assign(
      ex,
      derivedFields(ex, {
        mediaById: mediaById(),
        outras: publicadasExceto(ex.id),
      }),
    );
    const pub = ultimaPublicacao(ex.id);
    ex.draftDirty =
      !pub || contentHash(recorte(ex, CAMPOS_DE_CONTEUDO)) !== pub.draftHash;
  }

  const carimbo = (ex, actor) =>
    Object.assign(ex, { updatedAt: agora(), updatedBy: actor });

  const exhibitions = {
    subscribeAll: (onData, onError) =>
      assinar(() => Object.values(estado.exhibitions), onData, onError),
    subscribe: (id, onData, onError) =>
      assinar(() => estado.exhibitions[id] ?? null, onData, onError),

    create: (actor) =>
      operacao(() => {
        const id = novaChave("exposicao");
        const ex = {
          id,
          ...novaExposicao(),
          createdAt: agora(),
          createdBy: actor,
        };
        estado.exhibitions[id] = carimbo(ex, actor);
        atualizarDerivados(ex);
        estado.publications[id] = [];
        return id;
      }),

    saveDraft: (id, patch, actor) =>
      operacao(() => {
        const ex = exigir(id);
        Object.assign(ex, recorte(patch, CAMPOS_DE_CONTEUDO));
        carimbo(ex, actor);
        atualizarDerivados(ex);
      }),

    discardDraft: (id, actor) =>
      operacao(() => {
        const ex = exigir(id);
        const pub = ultimaPublicacao(id);
        if (!pub)
          throw erroDeDados(
            "CONFLICT",
            "Esta exposição ainda não foi publicada: não há versão para restaurar.",
          );
        Object.assign(ex, structuredClone(pub.draft));
        carimbo(ex, actor);
        atualizarDerivados(ex);
      }),

    duplicate: (sourceId, actor) =>
      operacao(() => {
        const origem = exigir(sourceId);
        const id = novaChave("exposicao");
        const ex = {
          id,
          ...duplicateExhibition(origem),
          createdAt: agora(),
          createdBy: actor,
        };
        estado.exhibitions[id] = carimbo(ex, actor);
        estado.publications[id] = [];
        atualizarDerivados(ex);
        return id;
      }),

    publish: (id, actor) =>
      operacao(() => {
        const ex = exigir(id);
        const { errors } = validateExhibition(ex, {
          mediaById: mediaById(),
          outras: publicadasExceto(id),
        });
        if (errors.length) throw erroDeDados("VALIDATION", undefined, errors);
        const { payload, warnings } = toPublicationPayload(ex, {
          mediaById: mediaById(),
          settings: estado.settings,
          demo: Boolean(ex.demo),
        });
        if (warnings.length)
          throw erroDeDados(
            "VALIDATION",
            `O painel recusaria este conteúdo: ${warnings.join(" ")}`,
            warnings,
          );
        const draft = recorte(ex, CAMPOS_DE_CONTEUDO);
        const pub = {
          id: novaChave("pub"),
          exhibitionId: id,
          payload,
          draft,
          draftHash: contentHash(draft),
          startsAt: inicioDaExposicao(ex.startDate, estado.settings.startTime),
          endsAt: fimDaExposicao(ex.endDate),
          publishedAt: agora(),
          publishedBy: actor,
          mediaManifest: mediaManifest(payload),
          contentHash: contentHash(payload),
        };
        (estado.publications[id] ??= []).push(pub);
        Object.assign(ex, {
          lastPublicationId: pub.id,
          publishedAt: pub.publishedAt,
        });
        carimbo(ex, actor);
        atualizarDerivados(ex);
        return { publicationId: pub.id, publishedAt: pub.publishedAt };
      }),
  };

  const publications = {
    subscribeHistory: (exhibitionId, onData, onError) =>
      assinar(
        () =>
          [...(estado.publications[exhibitionId] ?? [])]
            .sort((a, b) => b.publishedAt - a.publishedAt)
            .slice(0, 10)
            .map(({ id, publishedAt, publishedBy }) => ({
              id,
              publishedAt,
              publishedBy,
            })),
        onData,
        onError,
      ),
    get: async (exhibitionId, publicationId) =>
      structuredClone(
        (estado.publications[exhibitionId] ?? []).find(
          (p) => p.id === publicationId,
        ) ?? null,
      ),
  };

  const usosDe = (mediaId) =>
    Object.values(estado.exhibitions)
      .filter((e) => (e.mediaIds ?? []).includes(mediaId))
      .sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""))
      .map((e) => ({ id: e.id, title: e.title }));

  function registrar(arquivo, kind, actor) {
    const urls = { original: urlDe(arquivo.original) };
    if (arquivo.display) urls.display = urlDe(arquivo.display);
    if (arquivo.thumb) urls.thumb = urlDe(arquivo.thumb);
    return {
      kind,
      fileName: arquivo.fileName,
      width: arquivo.width,
      height: arquivo.height,
      bytes: arquivo.bytes,
      contentType: arquivo.contentType,
      sha256: arquivo.sha256,
      urls,
      uploadedAt: agora(),
      uploadedBy: actor,
    };
  }

  const media = {
    subscribeAll: (onData, onError) =>
      assinar(
        () =>
          Object.values(estado.media).sort(
            (a, b) => b.uploadedAt - a.uploadedAt,
          ),
        onData,
        onError,
      ),

    upload: (arquivos, kind, actor, onProgress) =>
      operacao(() =>
        arquivos.map((arquivo, i) => {
          const existente =
            arquivo.sha256 &&
            Object.values(estado.media).find(
              (m) => m.sha256 === arquivo.sha256,
            );
          const item = existente ?? {
            id: novaChave("midia"),
            credit: "",
            ...registrar(arquivo, kind, actor),
          };
          estado.media[item.id] = item;
          onProgress?.(i + 1, arquivos.length);
          return structuredClone(item);
        }),
      ),

    replace: (id, arquivo, actor) =>
      operacao(() => {
        const atual =
          estado.media[id] ??
          (() => {
            throw erroDeDados("NOT_FOUND");
          })();
        Object.assign(atual, registrar(arquivo, atual.kind, actor), {
          replacedAt: agora(),
        });
        return structuredClone(atual);
      }),

    updateCredit: (id, credit) =>
      operacao(() => {
        const atual =
          estado.media[id] ??
          (() => {
            throw erroDeDados("NOT_FOUND");
          })();
        atual.credit = credit;
      }),

    remove: (id) =>
      operacao(() => {
        if (usosDe(id).length) throw erroDeDados("MEDIA_IN_USE");
        delete estado.media[id];
      }),

    subscribeUsage: (id, onData, onError) =>
      assinar(() => usosDe(id), onData, onError),
  };

  /** Simula o painel cumprindo um comando (só se estiver online). */
  function cumprir(painel, comando) {
    const online =
      painel.status.lastSeenAt &&
      agora() - painel.status.lastSeenAt < 3 * 60 * 1000;
    if (!online) return;
    setTimeout(() => {
      comando.status = "done";
      comando.doneAt = agora();
      if (comando.type === "sync") painel.status.lastSyncAt = agora();
      painel.status.lastSeenAt = agora();
      notificar();
    }, painelMs);
  }

  const panels = {
    subscribeAll: (onData, onError) =>
      assinar(
        () =>
          Object.values(estado.panels).sort(
            (a, b) => Number(b.isPrimary) - Number(a.isPrimary),
          ),
        onData,
        onError,
      ),

    updateConfig: (id, patch, actor) =>
      operacao(() => {
        const painel =
          estado.panels[id] ??
          (() => {
            throw erroDeDados("NOT_FOUND");
          })();
        if (
          patch.idleSeconds !== undefined &&
          ![60, 90, 120].includes(patch.idleSeconds)
        )
          throw erroDeDados("VALIDATION", "Escolha 60, 90 ou 120 segundos.");
        Object.assign(painel, recorte(patch, ["idleSeconds", "hours"]), {
          updatedAt: agora(),
          updatedBy: actor,
        });
      }),

    sendCommand: (id, type, actor) =>
      operacao(() => {
        const painel =
          estado.panels[id] ??
          (() => {
            throw erroDeDados("NOT_FOUND");
          })();
        const comando = {
          id: novaChave("cmd"),
          type,
          status: "pending",
          createdAt: agora(),
          createdBy: actor,
        };
        painel.lastCommand = comando;
        cumprir(painel, comando);
        return comando.id;
      }),
  };

  return {
    exhibitions,
    publications,
    media,
    panels,
    settings: estado.settings,
    /** Testes: a próxima operação falha com este código. */
    simularFalha: (code) => {
      falhaPendente = code;
    },
  };
}
