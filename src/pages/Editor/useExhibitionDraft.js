import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import { mensagemDeErro } from "../../data/repositories";
import { useExhibition } from "../../data/hooks/useExhibition";
import { useExhibitions } from "../../data/hooks/useExhibitions";
import { useMedia } from "../../data/hooks/useMedia";
import { useRepositorios } from "../../data/hooks/useRepositorios";
import { validateExhibition } from "../../domain/validation";
import { useSession } from "../../session/useSession";

/** Espera depois da última alteração antes de gravar (PA-08). */
export const ESPERA_MS = 800;
/** Nova tentativa depois de uma falha de gravação. */
export const NOVA_TENTATIVA_MS = 5000;

const chaveSessao = (id) => `espaco-dashboard:rascunho:${id}`;
const vazio = (obj) => Object.keys(obj).length === 0;

function lerCopia(id) {
  try {
    return JSON.parse(sessionStorage.getItem(chaveSessao(id))) ?? {};
  } catch {
    return {};
  }
}

function inicial(id) {
  const alteracoes = lerCopia(id);
  return {
    alteracoes,
    emVoo: {},
    saveState: vazio(alteracoes) ? "salvo" : "pendente",
    erroGravacao: null,
  };
}

/**
 * Estado local do rascunho:
 * - alteracoes: campos alterados e ainda não enviados;
 * - emVoo: campos enviados e ainda não confirmados;
 * o rascunho mostrado é { ...documento, ...emVoo, ...alteracoes }.
 */
export function reducer(estado, acao) {
  switch (acao.tipo) {
    case "alterar":
      return {
        ...estado,
        alteracoes: { ...estado.alteracoes, [acao.campo]: acao.valor },
        saveState: estado.saveState === "erro" ? "erro" : "pendente",
      };
    case "enviando": {
      const restantes = Object.fromEntries(
        Object.entries(estado.alteracoes).filter(
          ([campo, valor]) => acao.enviados[campo] !== valor,
        ),
      );
      return {
        ...estado,
        alteracoes: restantes,
        emVoo: acao.enviados,
        saveState: "salvando",
      };
    }
    case "gravado":
      return {
        ...estado,
        emVoo: {},
        saveState: vazio(estado.alteracoes) ? "salvo" : "pendente",
        erroGravacao: null,
      };
    case "falhou":
      return {
        ...estado,
        alteracoes: { ...estado.emVoo, ...estado.alteracoes },
        emVoo: {},
        saveState: "erro",
        erroGravacao: acao.mensagem,
      };
    case "limpar":
      return {
        alteracoes: {},
        emVoo: {},
        saveState: "salvo",
        erroGravacao: null,
      };
    default:
      return estado;
  }
}

/**
 * Rascunho de uma exposição com gravação automática (plano, Etapa D7).
 * Grava 800 ms depois da última alteração, ao trocar de aba (salvarAgora) e ao sair da tela;
 * guarda uma cópia em sessionStorage para nada se perder ao recarregar a página.
 * @param {string} id
 */
export function useExhibitionDraft(id) {
  const { exhibitions } = useRepositorios();
  const { ator } = useSession();
  const { exposicao, carregando, erro } = useExhibition(id);
  const { porId } = useMedia();
  const { todas } = useExhibitions();
  const [estado, despachar] = useReducer(reducer, id, inicial);
  const atual = useRef(estado);
  const voo = useRef(null);

  useEffect(() => {
    atual.current = estado;
    const pendentes = { ...estado.emVoo, ...estado.alteracoes };
    if (vazio(pendentes)) sessionStorage.removeItem(chaveSessao(id));
    else sessionStorage.setItem(chaveSessao(id), JSON.stringify(pendentes));
  }, [estado, id]);

  const enviar = useCallback(() => {
    if (voo.current) return voo.current;
    const enviados = atual.current.alteracoes;
    if (vazio(enviados)) return Promise.resolve();
    despachar({ tipo: "enviando", enviados });
    voo.current = exhibitions
      .saveDraft(id, enviados, ator)
      .then(
        () => despachar({ tipo: "gravado" }),
        (e) => despachar({ tipo: "falhou", mensagem: mensagemDeErro(e) }),
      )
      .finally(() => {
        voo.current = null;
      });
    return voo.current;
  }, [exhibitions, id, ator]);

  // Gravação automática.
  const temAlteracoes = !vazio(estado.alteracoes);
  const emVooVazio = vazio(estado.emVoo);
  useEffect(() => {
    if (!temAlteracoes || !emVooVazio || !exposicao) return undefined;
    const espera = estado.saveState === "erro" ? NOVA_TENTATIVA_MS : ESPERA_MS;
    const t = setTimeout(enviar, espera);
    return () => clearTimeout(t);
  }, [
    estado.alteracoes,
    temAlteracoes,
    emVooVazio,
    estado.saveState,
    enviar,
    exposicao,
  ]);

  /** Grava já o que estiver pendente (troca de aba). */
  const salvarAgora = useCallback(() => enviar(), [enviar]);

  /** Resolve quando não houver mais nada pendente (antes de publicar). Rejeita se a gravação falhar. */
  const aguardarGravacao = useCallback(async () => {
    for (let i = 0; i < 5; i += 1) {
      if (voo.current) await voo.current;
      if (atual.current.saveState === "erro")
        throw new Error(atual.current.erroGravacao);
      if (vazio(atual.current.alteracoes)) return;
      await enviar();
    }
  }, [enviar]);

  // Ao sair da tela, grava o que faltou.
  useEffect(() => () => void enviar(), [enviar]);

  // Aviso do navegador se houver gravação pendente ao fechar a aba.
  const pendente = temAlteracoes || !emVooVazio;
  useEffect(() => {
    if (!pendente) return undefined;
    const avisar = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [pendente]);

  const draft = useMemo(
    () =>
      exposicao
        ? { ...exposicao, ...estado.emVoo, ...estado.alteracoes }
        : exposicao,
    [exposicao, estado.emVoo, estado.alteracoes],
  );

  const issues = useMemo(() => {
    if (!draft) return { errors: [], warnings: [] };
    const outras = todas.filter((e) => e.id !== id && e.lastPublicationId);
    return validateExhibition(draft, { mediaById: porId, outras });
  }, [draft, todas, porId, id]);

  const set = useCallback(
    (campo, valor) => despachar({ tipo: "alterar", campo, valor }),
    [],
  );
  const esquecerAlteracoes = useCallback(
    () => despachar({ tipo: "limpar" }),
    [],
  );

  return {
    exposicao,
    draft,
    carregando,
    erro,
    set,
    saveState: estado.saveState,
    erroGravacao: estado.erroGravacao,
    pendente,
    alterado: Boolean(exposicao?.draftDirty) || pendente,
    issues,
    salvarAgora,
    aguardarGravacao,
    esquecerAlteracoes,
  };
}
