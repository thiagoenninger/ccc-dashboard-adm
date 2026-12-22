import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataProvider } from "../../data/DataProvider";
import { createMemoryRepositories } from "../../data/memory/createMemoryRepositories";
import { SessionProvider } from "../../session/SessionProvider";
import { ESPERA_MS, reducer, useExhibitionDraft } from "./useExhibitionDraft";

const ID = "cubatao-entre-a-serra-e-o-mar";

function montar(repositorios = createMemoryRepositories()) {
  const spy = vi.spyOn(repositorios.exhibitions, "saveDraft");
  const wrapper = ({ children }) => (
    <DataProvider repositorios={repositorios}>
      <SessionProvider>{children}</SessionProvider>
    </DataProvider>
  );
  const hook = renderHook(({ id }) => useExhibitionDraft(id), {
    wrapper,
    initialProps: { id: ID },
  });
  return { ...hook, spy, repositorios };
}

afterEach(() => vi.useRealTimers());

describe("reducer do rascunho", () => {
  it('campos enviados saem de "alteracoes", mas uma alteração nova no meio do envio fica', () => {
    let e = reducer(
      { alteracoes: {}, emVoo: {}, saveState: "salvo" },
      { tipo: "alterar", campo: "subtitle", valor: "A" },
    );
    e = reducer(e, { tipo: "enviando", enviados: { subtitle: "A" } });
    expect(e).toMatchObject({
      alteracoes: {},
      emVoo: { subtitle: "A" },
      saveState: "salvando",
    });
    e = reducer(e, { tipo: "alterar", campo: "subtitle", valor: "AB" });
    e = reducer(e, { tipo: "gravado" });
    expect(e).toMatchObject({
      alteracoes: { subtitle: "AB" },
      emVoo: {},
      saveState: "pendente",
    });
  });

  it('falha devolve os campos para "alteracoes"', () => {
    const e = reducer(
      {
        alteracoes: { curator: "B" },
        emVoo: { subtitle: "A" },
        saveState: "salvando",
      },
      { tipo: "falhou", mensagem: "Sem conexão." },
    );
    expect(e).toMatchObject({
      alteracoes: { subtitle: "A", curator: "B" },
      saveState: "erro",
      erroGravacao: "Sem conexão.",
    });
  });
});

describe("useExhibitionDraft", () => {
  it("carrega a exposição e mostra o rascunho", async () => {
    const { result } = montar();
    await waitFor(() =>
      expect(result.current.draft?.title).toBe(
        "Cubatão, entre a serra e o mar",
      ),
    );
    expect(result.current.saveState).toBe("salvo");
    expect(result.current.alterado).toBe(false);
  });

  it("grava 800 ms depois da última alteração", async () => {
    const { result, spy } = montar();
    await waitFor(() => expect(result.current.draft).toBeTruthy());
    vi.useFakeTimers();
    act(() => result.current.set("subtitle", "Novo subtítulo"));
    expect(result.current.draft.subtitle).toBe("Novo subtítulo");
    expect(result.current.saveState).toBe("pendente");
    expect(result.current.alterado).toBe(true);
    await act(() => vi.advanceTimersByTimeAsync(ESPERA_MS - 100));
    act(() => result.current.set("subtitle", "Novo subtítulo 2"));
    await act(() => vi.advanceTimersByTimeAsync(ESPERA_MS - 100));
    expect(spy).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTimeAsync(200));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][1]).toEqual({ subtitle: "Novo subtítulo 2" });
    expect(result.current.saveState).toBe("salvo");
    expect(result.current.exposicao.subtitle).toBe("Novo subtítulo 2");
    expect(result.current.exposicao.draftDirty).toBe(true);
  });

  it("salvarAgora grava sem esperar", async () => {
    const { result, spy } = montar();
    await waitFor(() => expect(result.current.draft).toBeTruthy());
    act(() => result.current.set("curator", "Outra pessoa"));
    await act(() => result.current.salvarAgora());
    expect(spy).toHaveBeenCalledWith(
      ID,
      { curator: "Outra pessoa" },
      { uid: "demo-ana", name: "Ana Souza" },
    );
  });

  it("guarda a alteração em sessionStorage e a recupera ao recarregar", async () => {
    const repositorios = createMemoryRepositories();
    const primeiro = montar(repositorios);
    await waitFor(() => expect(primeiro.result.current.draft).toBeTruthy());
    vi.spyOn(repositorios.exhibitions, "saveDraft").mockImplementation(
      () => new Promise(() => {}),
    );
    act(() => primeiro.result.current.set("subtitle", "Não perder"));
    expect(
      JSON.parse(sessionStorage.getItem(`espaco-dashboard:rascunho:${ID}`)),
    ).toEqual({ subtitle: "Não perder" });
    primeiro.unmount();

    const segundo = montar(createMemoryRepositories());
    await waitFor(() =>
      expect(segundo.result.current.draft?.subtitle).toBe("Não perder"),
    );
    expect(segundo.result.current.saveState).toBe("pendente");
  });

  it("falha ao gravar mostra o erro e mantém a alteração", async () => {
    const { result, repositorios } = montar();
    await waitFor(() => expect(result.current.draft).toBeTruthy());
    repositorios.simularFalha("NETWORK");
    act(() => result.current.set("subtitle", "Sem rede"));
    await act(() => result.current.salvarAgora());
    expect(result.current.saveState).toBe("erro");
    expect(result.current.erroGravacao).toMatch(/Sem conexão/);
    expect(result.current.draft.subtitle).toBe("Sem rede");
    await act(() => result.current.salvarAgora());
    expect(result.current.saveState).toBe("salvo");
  });

  it("calcula as pendências do rascunho", async () => {
    const { result } = montar();
    await waitFor(() => expect(result.current.draft).toBeTruthy());
    expect(result.current.issues.errors).toEqual([]);
    act(() => result.current.set("subtitle", ""));
    expect(result.current.issues.errors.map((e) => e.campo)).toEqual([
      "subtitle",
    ]);
  });
});
