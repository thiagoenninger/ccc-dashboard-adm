import { dataValida, hojeISO, partesNoFuso } from "./dates";

const MESES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];
const dois = (n) => String(n).padStart(2, "0");
const partes = (iso) => iso.split("-").map(Number);

/**
 * Período longo, usado na Home do painel (DS do totem, §8).
 * '2026-03-14','2026-06-28' → '14 mar — 28 jun 2026'; entre anos (PA-12): '01 dez 2026 — 15 fev 2027'.
 */
export function formatPeriodLong(inicio, fim) {
  if (!dataValida(inicio) || !dataValida(fim)) return "";
  const [a1, m1, d1] = partes(inicio);
  const [a2, m2, d2] = partes(fim);
  const ano1 = a1 === a2 ? "" : ` ${a1}`;
  return `${dois(d1)} ${MESES[m1 - 1]}${ano1} — ${dois(d2)} ${MESES[m2 - 1]} ${a2}`;
}

/** Período curto (meta do painel, listas): '14.03 — 28.06.2026'; entre anos: '01.12.2026 — 15.02.2027'. */
export function formatPeriodShort(inicio, fim) {
  if (!dataValida(inicio) || !dataValida(fim)) return "";
  const [a1, m1, d1] = partes(inicio);
  const [a2, m2, d2] = partes(fim);
  const ano1 = a1 === a2 ? "" : `.${a1}`;
  return `${dois(d1)}.${dois(m1)}${ano1} — ${dois(d2)}.${dois(m2)}.${a2}`;
}

/** Período completo (cabeçalho do editor): '14.03.2026 — 28.06.2026'. */
export function formatPeriodFull(inicio, fim) {
  if (!dataValida(inicio) || !dataValida(fim)) return "";
  const [a1, m1, d1] = partes(inicio);
  const [a2, m2, d2] = partes(fim);
  return `${dois(d1)}.${dois(m1)}.${a1} — ${dois(d2)}.${dois(m2)}.${a2}`;
}

/** '14:32' no fuso do Centro Cultural. */
export function formatHora(data) {
  if (!data) return "";
  const p = partesNoFuso(data);
  return `${dois(p.hora)}:${dois(p.minuto)}`;
}

/** '02.12.2026' no fuso do Centro Cultural. */
export function formatData(data) {
  if (!data) return "";
  const p = partesNoFuso(data);
  return `${dois(p.dia)}.${dois(p.mes)}.${p.ano}`;
}

/** '02.12.2026 · 14:32' */
export function formatDataHora(data) {
  return data ? `${formatData(data)} · ${formatHora(data)}` : "";
}

/** 'Hoje, 14:32' quando é hoje; senão '02.12.2026 · 14:32'. */
export function formatDiaRelativo(data, agora = new Date()) {
  if (!data) return "—";
  const p = partesNoFuso(data);
  const iso = `${p.ano}-${dois(p.mes)}-${dois(p.dia)}`;
  return iso === hojeISO(agora)
    ? `Hoje, ${formatHora(data)}`
    : formatDataHora(data);
}

/** 2_900_000 → '2,9 MB'; 850_000 → '850 KB'. */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "";
  if (bytes >= 1_000_000)
    return `${(bytes / 1_000_000).toFixed(1).replace(".", ",")} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

/** '2400 × 3000 px'; sem dimensões (SVG): 'Vetor'. */
export function formatDimensoes(largura, altura) {
  return largura && altura ? `${largura} × ${altura} px` : "Vetor";
}

/** 1 → 'fotografia', 2 → 'fotografias'. */
export function plural(n, singular, pluralForma) {
  return `${n} ${n === 1 ? singular : pluralForma}`;
}
