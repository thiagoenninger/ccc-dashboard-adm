import { describe, expect, it } from "vitest";

/** Contraste WCAG 2.x entre duas cores #rrggbb. */
function contraste(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

const C = {
  base: "#f6f5f2",
  panel: "#efede7",
  sunken: "#ebe8e1",
  hover: "#f0eee9",
  ink: "#151514",
  inkSoft: "#3a3833",
  secondary: "#55524b",
  muted: "#6f6b63",
  accent: "#b95115",
  onInk: "#f6f5f2",
  mediaBase: "#0f0f0e",
  mediaText: "#f1efe8",
  mutedOnTint: "#6b675f",
  accentOnTint: "#aa4b13",
};

// [texto, fundo, mínimo, onde aparece]
const TEXTO = [
  [C.ink, C.base, 4.5, "texto principal"],
  [C.ink, C.sunken, 4.5, "texto em linha selecionada"],
  [C.inkSoft, C.base, 4.5, "texto longo em campos"],
  [C.secondary, C.base, 4.5, "menu e ações de texto"],
  [C.secondary, C.panel, 4.5, "ações no painel lateral"],
  [C.secondary, C.sunken, 4.5, "ações em linha selecionada"],
  [C.muted, C.base, 4.5, "rótulos e ajuda"],
  [C.muted, C.hover, 4.5, "rótulos em linha com hover"],
  [C.accent, C.base, 4.5, "estado (accent)"],
  [C.onInk, C.ink, 4.5, "texto sobre botão"],
  [C.mediaText, C.mediaBase, 4.5, "texto sobre mídia"],
  [C.mutedOnTint, C.panel, 4.5, "rótulos no painel lateral"],
  [C.mutedOnTint, C.sunken, 4.5, "texto LOGO e rótulos em fundo tingido"],
  [C.accentOnTint, C.sunken, 4.5, "ano da foto em linha selecionada"],
  [C.accentOnTint, C.hover, 4.5, "ano da foto em linha com hover"],
  [C.accentOnTint, C.panel, 4.5, "estado no painel lateral"],
];
// Limites de controles e foco: 3:1 (WCAG 1.4.11).
const LIMITES = [
  [C.muted, C.base, 3, "fio dos campos (--field-line)"],
  [C.ink, C.base, 3, "foco e fio do campo focado"],
  [C.ink, C.sunken, 3, "foco em linha selecionada"],
];

describe("contraste (WCAG 2.2 AA)", () => {
  it.each(TEXTO)("texto %s sobre %s ≥ %s:1 (%s)", (fg, bg, min) => {
    expect(contraste(fg, bg)).toBeGreaterThanOrEqual(min);
  });
  it.each(LIMITES)("limite %s sobre %s ≥ %s:1 (%s)", (fg, bg, min) => {
    expect(contraste(fg, bg)).toBeGreaterThanOrEqual(min);
  });
  it("o fio decorativo (--line) é fraco e por isso não delimita controles", () => {
    expect(contraste("#dcd8cf", C.base)).toBeLessThan(3);
  });
});
