import { describe, expect, it } from "vitest";
import { rascunhoCompleto } from "../test/fixtures";
import { duplicateExhibition, novaExposicao } from "./duplicate";

describe("duplicar (PA-21)", () => {
  it("copia textos e referências; limpa datas e publicação; marca a cópia", () => {
    const origem = rascunhoCompleto({ lastPublicationId: "p1" });
    const copia = duplicateExhibition(origem);
    expect(copia.titleLinesHome).toEqual([
      "Cubatão,",
      "entre a serra",
      "e o mar (cópia)",
    ]);
    expect(copia.startDate).toBe("");
    expect(copia.lastPublicationId).toBeNull();
    expect(copia.duplicatedFrom).toBe("cubatao");
    expect(copia.photos.map((f) => f.mediaId)).toEqual(
      origem.photos.map((f) => f.mediaId),
    );
    expect(copia.photos[0].key).not.toBe(origem.photos[0].key);
  });

  it("nova exposição começa vazia, com rótulo da sinopse e dois grupos", () => {
    const nova = novaExposicao();
    expect(nova.synopsisLabel).toBe("Sobre a exposição");
    expect(nova.sponsors.map((g) => g.label)).toEqual(["Realização", "Apoio"]);
    expect(nova.photos).toEqual([]);
  });
});
