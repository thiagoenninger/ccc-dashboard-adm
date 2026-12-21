import { dataValida } from "./dates";

const MS_DIA = 86_400_000;

/**
 * Posição e largura (em % do ano) da barra de uma exposição no calendário anual.
 * Cortada nos limites do ano; null se não aparecer no ano.
 */
export function barraNoAno(startDate, endDate, ano) {
  if (!dataValida(startDate) || !dataValida(endDate)) return null;
  const inicioAno = Date.UTC(ano, 0, 1);
  const fimAno = Date.UTC(ano + 1, 0, 1);
  const total = fimAno - inicioAno;
  const [a1, m1, d1] = startDate.split("-").map(Number);
  const [a2, m2, d2] = endDate.split("-").map(Number);
  const a = Math.max(Date.UTC(a1, m1 - 1, d1), inicioAno);
  const b = Math.min(Date.UTC(a2, m2 - 1, d2) + MS_DIA, fimAno);
  if (b <= a) return null;
  return {
    inicio: ((a - inicioAno) / total) * 100,
    largura: ((b - a) / total) * 100,
  };
}

export const MESES_CURTOS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];
