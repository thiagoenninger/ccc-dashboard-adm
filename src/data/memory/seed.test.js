import { describe, expect, it, vi } from "vitest";
import { deriveStatus } from "../../domain/status";
import { isOnline } from "../../domain/panelStatus";
import { createMemoryRepositories } from "./createMemoryRepositories";
import { criarSeed } from "./seed";

const AGORA = new Date("2026-12-15T15:00:00Z");

describe("dados demonstrativos", () => {
  const seed = criarSeed(AGORA);
  const lista = Object.values(seed.exhibitions);
  const porStatus = (s) => lista.filter((e) => deriveStatus(e, AGORA) === s);

  it("reproduzem o protótipo: 1 em cartaz, 1 agendada, 1 rascunho, 8 encerradas", () => {
    expect(porStatus("em-cartaz").map((e) => e.title)).toEqual([
      "Cubatão, entre a serra e o mar",
    ]);
    expect(porStatus("agendada").map((e) => e.title)).toEqual([
      "Mãos que constroem",
    ]);
    expect(porStatus("rascunho").map((e) => e.title)).toEqual([
      "O rio e a cidade",
    ]);
    expect(porStatus("encerrada")).toHaveLength(8);
  });

  it("a exposição em cartaz não tem pendências e tem 3 publicações", () => {
    const atual = seed.exhibitions["cubatao-entre-a-serra-e-o-mar"];
    expect(atual.issues).toMatchObject({ errors: 0 });
    expect(atual.draftDirty).toBe(false);
    expect(seed.publications[atual.id]).toHaveLength(3);
    expect(seed.publications[atual.id].at(-1).publishedBy.name).toBe(
      "Ana Souza",
    );
  });

  it('o rascunho mostra "Faltam 3 textos de fotografia"', () => {
    expect(seed.exhibitions["o-rio-e-a-cidade"].issues.summary).toBe(
      "Faltam 3 textos de fotografia",
    );
  });

  it("nenhuma exposição publicada se sobrepõe a outra", () => {
    const publicadas = lista.filter((e) => e.lastPublicationId);
    for (const e of publicadas) expect(e.issues.errors, e.id).toBe(0);
  });

  it("a biblioteca tem 12 fotos e 7 logos; o painel principal está online e o do hall, offline", () => {
    const midias = Object.values(seed.media);
    expect(midias.filter((m) => m.kind === "photo")).toHaveLength(12);
    expect(midias.filter((m) => m.kind === "logo")).toHaveLength(7);
    expect(isOnline(seed.panels["EE-SALA01"].status.lastSeenAt, AGORA)).toBe(
      true,
    );
    expect(isOnline(seed.panels["EE-HALL"].status.lastSeenAt, AGORA)).toBe(
      false,
    );
  });

  it("as datas acompanham o dia de hoje", () => {
    const outroDia = criarSeed(new Date("2027-06-01T15:00:00Z"));
    const emCartaz = Object.values(outroDia.exhibitions).filter(
      (e) => deriveStatus(e, new Date("2027-06-01T15:00:00Z")) === "em-cartaz",
    );
    expect(emCartaz).toHaveLength(1);
  });
});

describe("repositórios em memória", () => {
  it("o painel online conclui o comando depois de um tempo", async () => {
    vi.useFakeTimers();
    try {
      const repos = createMemoryRepositories({
        agora: () => AGORA,
        painelMs: 1200,
      });
      const ator = { uid: "u", name: "Ana" };
      await repos.panels.sendCommand("EE-SALA01", "sync", ator);
      const estado = () =>
        new Promise((r) => {
          const c = repos.panels.subscribeAll((l) => {
            queueMicrotask(() => c());
            r(l.find((p) => p.id === "EE-SALA01").lastCommand.status);
          });
        });
      expect(await estado()).toBe("pending");
      await vi.advanceTimersByTimeAsync(1300);
      expect(await estado()).toBe("done");
      await repos.panels.sendCommand("EE-HALL", "sync", ator);
      await vi.advanceTimersByTimeAsync(1300);
      const hall = await new Promise((r) => {
        const c = repos.panels.subscribeAll((l) => {
          queueMicrotask(() => c());
          r(l.find((p) => p.id === "EE-HALL").lastCommand.status);
        });
      });
      expect(hall).toBe("pending");
    } finally {
      vi.useRealTimers();
    }
  });

  it("simularFalha faz a próxima operação falhar com o código pedido", async () => {
    const repos = createMemoryRepositories({ agora: () => AGORA });
    repos.simularFalha("NETWORK");
    await expect(
      repos.exhibitions.create({ uid: "u", name: "Ana" }),
    ).rejects.toMatchObject({
      code: "NETWORK",
      message: expect.stringContaining("Sem conexão"),
    });
    await expect(
      repos.exhibitions.create({ uid: "u", name: "Ana" }),
    ).resolves.toEqual(expect.any(String));
  });
});
