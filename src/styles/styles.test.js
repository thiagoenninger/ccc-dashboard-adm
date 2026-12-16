import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const raiz = join(import.meta.dirname, "..", "..");
const ler = (...p) => readFileSync(join(raiz, ...p), "utf8");

/** Ignora espaços e o tipo de aspas: um formatador ao salvar não quebra o teste. */
const normalizar = (v) =>
  v.replace(/\s+/g, "").replace(/"/g, "'").toLowerCase();

/** Pares "--nome: valor" de um bloco CSS. */
function declaracoes(css) {
  const semComentarios = css.replace(/\/\*[\s\S]*?\*\//g, "");
  return Object.fromEntries(
    [...semComentarios.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(
      ([, nome, valor]) => [nome, normalizar(valor)],
    ),
  );
}

function arquivosCss(dir) {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) return arquivosCss(caminho);
    return nome.endsWith(".css") ? [caminho] : [];
  });
}

describe("tokens do Design System administrativo", () => {
  const doDS = declaracoes(
    ler("docs", "DESIGN_SYSTEM_ADMIN.md").match(
      /## Tokens\s+```css([\s\S]*?)```/,
    )[1],
  );
  const doApp = declaracoes(ler("src", "styles", "tokens.css"));

  it("tokens.css tem exatamente os tokens do DS, com os mesmos valores", () => {
    expect(Object.keys(doDS).length).toBeGreaterThan(40);
    expect(doApp).toEqual(doDS);
  });

  it("nenhum outro arquivo redefine um token do DS", () => {
    const outros = arquivosCss(join(raiz, "src")).filter(
      (c) => !c.endsWith("tokens.css"),
    );
    for (const arquivo of outros) {
      const redefinidos = Object.keys(
        declaracoes(readFileSync(arquivo, "utf8")),
      ).filter((n) => n in doDS);
      expect(redefinidos, arquivo).toEqual([]);
    }
  });

  it("nenhum arquivo importa os tokens do totem (os nomes coincidem com valores diferentes)", () => {
    const fontes = [...arquivosCss(join(raiz, "src"))];
    for (const arquivo of fontes)
      expect(readFileSync(arquivo, "utf8")).not.toMatch(
        /espaco-expositivo\/.*tokens/,
      );
  });

  it("a escala tipográfica tem os 13 estilos do DS", () => {
    const tipos = Object.keys(
      declaracoes(ler("src", "styles", "typography.css")),
    ).filter((n) => n.startsWith("type-"));
    expect(tipos).toHaveLength(13);
    expect(
      declaracoes(ler("src", "styles", "typography.css"))["type-page-title"],
    ).toBe(normalizar("600 44px/0.95 var(--font-display)"));
  });
});
