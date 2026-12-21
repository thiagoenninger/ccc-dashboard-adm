import { describe, expect, it } from "vitest";
import { MEDIA_BY_ID, rascunhoCompleto } from "../test/fixtures";
import { summarizeIssues, validateExhibition } from "./validation";

const validar = (extra, outras) =>
  validateExhibition(rascunhoCompleto(extra), {
    mediaById: MEDIA_BY_ID,
    outras,
  });
const mensagens = (r) => r.errors.map((e) => e.mensagem);

describe("validação do rascunho (PA-09)", () => {
  it("rascunho completo: sem erros e sem avisos", () => {
    expect(validar()).toEqual({ errors: [], warnings: [] });
  });

  it("título: obrigatório e com limite de linhas", () => {
    expect(mensagens(validar({ titleLinesHome: [] }))).toContain(
      "Preencha o título na Home.",
    );
    expect(
      mensagens(validar({ titleLinesHome: ["a", "b", "c", "d"] })),
    ).toContain("O título na Home pode ter no máximo 3 linhas.");
    expect(mensagens(validar({ titleLinesHero: ["a", "b", "c"] }))).toContain(
      "O título na tela de detalhes pode ter no máximo 2 linhas.",
    );
  });

  it("datas: formato, ordem e sobreposição (uma sala só, PA-11)", () => {
    expect(mensagens(validar({ startDate: "" }))).toContain(
      "Informe a data de início no formato 14.03.2026.",
    );
    expect(mensagens(validar({ endDate: "2026-03-01" }))).toContain(
      "O término precisa ser igual ou posterior ao início.",
    );
    const outra = {
      id: "outra",
      titleLinesHome: ["Mãos que", "constroem"],
      startDate: "2026-06-28",
      endDate: "2026-09-20",
    };
    expect(mensagens(validar({}, [outra]))).toContain(
      'As datas coincidem com a exposição "Mãos que constroem".',
    );
  });

  it("galeria: ao menos uma foto e texto em todas", () => {
    expect(mensagens(validar({ photos: [] }))).toContain(
      "Adicione pelo menos uma fotografia.",
    );
    const sem = rascunhoCompleto().photos.map((f, i) =>
      i < 3 ? { ...f, text: "" } : f,
    );
    const r = validar({ photos: sem });
    expect(r.errors).toHaveLength(3);
    expect(summarizeIssues(r)).toBe("Faltam 3 textos de fotografia");
  });

  it("recomendações só avisam", () => {
    const r = validar({
      synopsisLead: Array(30).fill("palavra").join(" "),
      photos: rascunhoCompleto().photos.slice(0, 2),
    });
    expect(r.errors).toEqual([]);
    expect(r.warnings.map((w) => w.campo)).toEqual(["synopsisLead", "photos"]);
  });

  it("imagem abaixo do mínimo avisa", () => {
    const media = {
      ...MEDIA_BY_ID,
      m1: { ...MEDIA_BY_ID.m1, width: 800, height: 1000 },
    };
    const r = validateExhibition(rascunhoCompleto(), { mediaById: media });
    expect(r.warnings[0].mensagem).toMatch(
      /Fotografia 01: A imagem tem 800 × 1000 px/,
    );
  });

  it("resumo para listas", () => {
    expect(summarizeIssues({ errors: [] })).toBe("");
    expect(summarizeIssues(validar({ subtitle: "" }))).toBe(
      "Preencha o subtítulo",
    );
    expect(summarizeIssues(validar({ subtitle: "", room: "" }))).toBe(
      "2 pendências antes de publicar",
    );
  });
});
