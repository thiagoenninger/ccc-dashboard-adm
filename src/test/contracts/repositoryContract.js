import { beforeEach, describe, expect, it } from "vitest";
import { rascunhoCompleto } from "../fixtures";

export function repositoryContract(nome, criar) {
  const ATOR = { uid: "u1", name: "Ana Souza" };
  const primeiro = (subscribe) =>
    new Promise((resolve, reject) => {
      const cancelar = subscribe((v) => {
        queueMicrotask(() => cancelar());
        resolve(v);
      }, reject);
    });
  /** Espera até `teste(valor)` ser verdadeiro numa assinatura. */
  const ate = (subscribe, teste) =>
    new Promise((resolve, reject) => {
      const cancelar = subscribe((v) => {
        if (teste(v)) {
          queueMicrotask(() => cancelar());
          resolve(v);
        }
      }, reject);
    });

  describe(`contrato dos repositórios: ${nome}`, () => {
    let repos;
    beforeEach(async () => {
      repos = await criar();
    });

    const conteudo = () => {
      const { id: _id, ...resto } = rascunhoCompleto();
      return resto;
    };

    it("cria um rascunho vazio e o entrega na lista", async () => {
      const id = await repos.exhibitions.create(ATOR);
      const lista = await ate(repos.exhibitions.subscribeAll, (l) =>
        l.some((e) => e.id === id),
      );
      const ex = lista.find((e) => e.id === id);
      expect(ex.lastPublicationId).toBeNull();
      expect(ex.draftDirty).toBe(true);
      expect(ex.issues.errors).toBeGreaterThan(0);
    });

    it("salva o rascunho e recalcula título, busca e pendências", async () => {
      const id = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(id, conteudo(), ATOR);
      const ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.title).toBe("Cubatão, entre a serra e o mar");
      expect(ex.searchText).toContain("cubatao");
      expect(ex.issues).toMatchObject({ errors: 0, warnings: 0 });
      expect(ex.mediaIds).toContain("m1");
      expect(ex.updatedBy).toEqual(ATOR);
    });

    it("ignora campos que não são de conteúdo", async () => {
      const id = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(
        id,
        { subtitle: "Novo", lastPublicationId: "falso" },
        ATOR,
      );
      const ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.subtitle).toBe("Novo");
      expect(ex.lastPublicationId).toBeNull();
    });

    it("não publica com pendências (VALIDATION)", async () => {
      const id = await repos.exhibitions.create(ATOR);
      await expect(repos.exhibitions.publish(id, ATOR)).rejects.toMatchObject({
        code: "VALIDATION",
      });
    });

    it('publica, registra no histórico e limpa "alterações não publicadas"', async () => {
      const id = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(id, conteudo(), ATOR);
      const { publicationId } = await repos.exhibitions.publish(id, ATOR);
      const ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.lastPublicationId).toBe(publicationId);
      expect(ex.draftDirty).toBe(false);
      const historico = await primeiro((ok, falha) =>
        repos.publications.subscribeHistory(id, ok, falha),
      );
      expect(historico).toHaveLength(1);
      expect(historico[0].publishedBy).toEqual(ATOR);
      const pub = await repos.publications.get(id, publicationId);
      expect(pub.payload.title).toBe("Cubatão, entre a serra e o mar");
      expect(pub.payload.photos).toHaveLength(6);
    });

    it("editar depois de publicar marca alterações; descartar restaura a versão publicada", async () => {
      const id = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(id, conteudo(), ATOR);
      await repos.exhibitions.publish(id, ATOR);
      await repos.exhibitions.saveDraft(
        id,
        { subtitle: "Outro subtítulo" },
        ATOR,
      );
      let ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.draftDirty).toBe(true);
      await repos.exhibitions.saveDraft(
        id,
        { subtitle: conteudo().subtitle },
        ATOR,
      );
      ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.draftDirty).toBe(false);
      await repos.exhibitions.saveDraft(id, { subtitle: "Outro" }, ATOR);
      await repos.exhibitions.discardDraft(id, ATOR);
      ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(id, ok, falha),
      );
      expect(ex.subtitle).toBe(conteudo().subtitle);
      expect(ex.draftDirty).toBe(false);
    });

    it("descartar sem publicação anterior é conflito", async () => {
      const id = await repos.exhibitions.create(ATOR);
      await expect(
        repos.exhibitions.discardDraft(id, ATOR),
      ).rejects.toMatchObject({ code: "CONFLICT" });
    });

    it("não publica com período sobreposto a outra exposição publicada", async () => {
      const a = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(a, conteudo(), ATOR);
      await repos.exhibitions.publish(a, ATOR);
      const b = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(b, conteudo(), ATOR);
      await expect(repos.exhibitions.publish(b, ATOR)).rejects.toMatchObject({
        code: "VALIDATION",
      });
    });

    it('duplica como novo rascunho, sem datas e com "(cópia)"', async () => {
      const a = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(a, conteudo(), ATOR);
      const b = await repos.exhibitions.duplicate(a, ATOR);
      const ex = await primeiro((ok, falha) =>
        repos.exhibitions.subscribe(b, ok, falha),
      );
      expect(ex.title).toBe("Cubatão, entre a serra e o mar (cópia)");
      expect(ex).toMatchObject({
        startDate: "",
        endDate: "",
        lastPublicationId: null,
        duplicatedFrom: a,
      });
      expect(ex.photos).toHaveLength(6);
    });

    it("exposição inexistente: subscribe entrega null; salvar é NOT_FOUND", async () => {
      expect(
        await primeiro((ok, falha) =>
          repos.exhibitions.subscribe("nao-existe", ok, falha),
        ),
      ).toBeNull();
      await expect(
        repos.exhibitions.saveDraft("nao-existe", {}, ATOR),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    it("mídia: envia, edita crédito, mostra uso e impede excluir em uso", async () => {
      const [nova] = await repos.media.upload(
        [
          {
            original: new Blob(["x"]),
            fileName: "nova.jpg",
            contentType: "image/jpeg",
            bytes: 1,
            width: 1200,
            height: 1500,
            sha256: "abc",
          },
        ],
        "photo",
        ATOR,
      );
      expect(nova).toMatchObject({
        kind: "photo",
        fileName: "nova.jpg",
        credit: "",
      });
      await repos.media.updateCredit(nova.id, "Foto: Teste", ATOR);
      const lista = await primeiro(repos.media.subscribeAll);
      expect(lista.find((m) => m.id === nova.id).credit).toBe("Foto: Teste");

      const id = await repos.exhibitions.create(ATOR);
      await repos.exhibitions.saveDraft(
        id,
        { homeImage: { mediaId: nova.id } },
        ATOR,
      );
      const usos = await primeiro((ok, falha) =>
        repos.media.subscribeUsage(nova.id, ok, falha),
      );
      expect(usos.map((u) => u.id)).toEqual([id]);
      await expect(repos.media.remove(nova.id)).rejects.toMatchObject({
        code: "MEDIA_IN_USE",
      });

      await repos.exhibitions.saveDraft(id, { homeImage: null }, ATOR);
      await repos.media.remove(nova.id);
      const depois = await primeiro(repos.media.subscribeAll);
      expect(depois.some((m) => m.id === nova.id)).toBe(false);
    });

    it("mídia: o mesmo arquivo (sha256) não é duplicado", async () => {
      const arquivo = {
        original: new Blob(["x"]),
        fileName: "a.jpg",
        contentType: "image/jpeg",
        bytes: 1,
        width: 1,
        height: 1,
        sha256: "igual",
      };
      const [a] = await repos.media.upload([arquivo], "photo", ATOR);
      const [b] = await repos.media.upload(
        [{ ...arquivo, fileName: "b.jpg" }],
        "photo",
        ATOR,
      );
      expect(b.id).toBe(a.id);
    });

    it("painéis: configura o tempo de repouso (60/90/120) e registra comando", async () => {
      const [painel] = await primeiro(repos.panels.subscribeAll);
      await repos.panels.updateConfig(painel.id, { idleSeconds: 120 }, ATOR);
      await expect(
        repos.panels.updateConfig(painel.id, { idleSeconds: 45 }, ATOR),
      ).rejects.toMatchObject({ code: "VALIDATION" });
      const cmd = await repos.panels.sendCommand(painel.id, "sync", ATOR);
      const [depois] = await primeiro(repos.panels.subscribeAll);
      expect(depois.idleSeconds).toBe(120);
      expect(depois.lastCommand).toMatchObject({ id: cmd, type: "sync" });
    });
  });
}
