import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MEDIA_BY_ID, rascunhoCompleto, SETTINGS } from "../test/fixtures";
import {
  contentHash,
  mediaManifest,
  toPublicationPayload,
} from "./publication";

const gerar = (extra) =>
  toPublicationPayload(rascunhoCompleto(extra), {
    mediaById: MEDIA_BY_ID,
    settings: SETTINGS,
  });

describe("conteúdo publicado", () => {
  it("é aceito pelo app do painel sem avisos (normalizeExhibition do pacote compartilhado)", () => {
    expect(gerar().warnings).toEqual([]);
  });

  it("tem as mesmas chaves do conteúdo demonstrativo do app do painel, mais synopsisLabel", () => {
    const demo = JSON.parse(
      readFileSync(
        join(
          import.meta.dirname,
          "../../node_modules/espaco-expositivo/public/content/exhibition.json",
        ),
        "utf8",
      ),
    );
    expect(Object.keys(gerar().payload).sort()).toEqual(
      [...Object.keys(demo), "synopsisLabel"].sort(),
    );
  });

  it("converte datas, título, parágrafos, fotos (crédito vindo da mídia) e logos", () => {
    const { payload } = gerar();
    expect(payload.title).toBe("Cubatão, entre a serra e o mar");
    expect(payload.period).toBe("14 mar — 28 jun 2026");
    expect(payload.periodShort).toBe("14.03 — 28.06.2026");
    expect(payload.synopsisBody).toHaveLength(2);
    expect(payload.homeImage).toEqual({
      src: "https://exemplo/home-display.webp",
      alt: "Cubatão, entre a serra e o mar",
    });
    expect(payload.photos[0]).toMatchObject({
      alt: "Fotografia 1",
      credit: "Foto: Autor m1 · Acervo",
      thumb: "https://exemplo/m1-thumb.webp",
    });
    expect(payload.sponsors[0].logos[0]).toEqual({
      src: "https://exemplo/prefeitura.svg",
      alt: "prefeitura",
    });
  });

  it("grupo sem logos fica fora; slot vazio vira placeholder", () => {
    const { payload, warnings } = gerar({
      sponsors: [
        { key: "a", label: "Apoio", logos: [{ key: "x", mediaId: null }] },
        { key: "b", label: "Patrocínio", logos: [] },
      ],
    });
    expect(payload.sponsors).toEqual([
      { label: "Apoio", logos: [{ alt: "Logo de Apoio" }] },
    ]);
    expect(warnings).toEqual([]);
  });

  it("manifesto de mídias sem repetição e hash estável", () => {
    const { payload } = gerar();
    const manifesto = mediaManifest(payload);
    expect(manifesto).toHaveLength(new Set(manifesto).size);
    expect(manifesto).toContain("https://exemplo/m6-thumb.webp");
    expect(contentHash(payload)).toBe(contentHash(gerar().payload));
    expect(contentHash(payload)).not.toBe(
      contentHash(gerar({ subtitle: "Outro" }).payload),
    );
  });
});
