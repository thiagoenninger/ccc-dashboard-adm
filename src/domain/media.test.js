import { describe, expect, it } from "vitest";
import {
  avisoResolucao,
  nomeSemExtensao,
  urlMiniatura,
  validarArquivo,
} from "./media";

const arquivo = (name, type, size = 1000) => ({ name, type, size });

describe("arquivos", () => {
  it("aceita os tipos certos por uso (PA-35)", () => {
    expect(validarArquivo(arquivo("a.jpg", "image/jpeg"), "photo")).toBeNull();
    expect(validarArquivo(arquivo("a.gif", "image/gif"), "photo")).toBe(
      "a.gif: envie a imagem em JPEG, PNG ou WebP.",
    );
    expect(validarArquivo(arquivo("l.jpg", "image/jpeg"), "logo")).toBe(
      "l.jpg: envie o logo em PNG ou SVG.",
    );
    expect(
      validarArquivo(arquivo("g.jpg", "image/jpeg", 31 * 1024 * 1024), "photo"),
    ).toMatch(/passa de 30 MB/);
  });

  it("avisa resolução abaixo do recomendado", () => {
    expect(avisoResolucao("photo", 1200, 1500)).toBeNull();
    expect(avisoResolucao("home", 1000, 1920)).toBe(
      "A imagem tem 1000 × 1920 px; o recomendado para Home é pelo menos 1080 × 1920 px.",
    );
    expect(avisoResolucao("photo", null, null)).toBeNull();
  });

  it("nomes e URLs", () => {
    expect(nomeSemExtensao("refinaria-turno-1971.jpg")).toBe(
      "refinaria-turno-1971",
    );
    expect(urlMiniatura({ urls: { original: "o", display: "d" } })).toBe("d");
  });
});
