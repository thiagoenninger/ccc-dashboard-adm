/** Datas civis (AAAA-MM-DD) e horários no fuso do Centro Cultural. */
export const FUSO = "America/Sao_Paulo";

const dois = (n) => String(n).padStart(2, "0");

/** "14.03.2026" → "2026-03-14" (ou null se não for uma data real). */
export function parseDataBR(texto) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(texto ?? "").trim());
  if (!m) return null;
  const [, d, mes, a] = m.map(Number);
  const data = new Date(Date.UTC(a, mes - 1, d));
  if (
    data.getUTCFullYear() !== a ||
    data.getUTCMonth() !== mes - 1 ||
    data.getUTCDate() !== d
  )
    return null;
  return `${a}-${dois(mes)}-${dois(d)}`;
}

/** "2026-03-14" → "14.03.2026" (vazio se não houver data). */
export function formatDataBR(iso) {
  if (!dataValida(iso)) return "";
  const [a, m, d] = iso.split("-");
  return `${d}.${m}.${a}`;
}

export function dataValida(iso) {
  return typeof iso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(iso);
}

/** Partes de uma data/hora vistas no fuso do Centro Cultural. */
export function partesNoFuso(data) {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(data);
  const p = Object.fromEntries(partes.map((x) => [x.type, x.value]));
  return {
    ano: +p.year,
    mes: +p.month,
    dia: +p.day,
    hora: +p.hour,
    minuto: +p.minute,
    segundo: +p.second,
  };
}

/** Instante (Date) correspondente a uma data e hora locais do fuso do Centro Cultural. */
export function instanteNoFuso(iso, hora = "00:00", segundos = 0, ms = 0) {
  const [a, m, d] = iso.split("-").map(Number);
  const [h, mi] = hora.split(":").map(Number);
  const alvo = Date.UTC(a, m - 1, d, h, mi, segundos, ms);
  let palpite = alvo;
  for (let i = 0; i < 2; i += 1) {
    const p = partesNoFuso(new Date(palpite));
    const visto = Date.UTC(
      p.ano,
      p.mes - 1,
      p.dia,
      p.hora,
      p.minuto,
      p.segundo,
      ms,
    );
    palpite += alvo - visto;
  }
  return new Date(palpite);
}

/** Início da exposição: a data de início, no horário de entrada (padrão 08:00, PA-10). */
export function inicioDaExposicao(startDate, horaEntrada = "08:00") {
  return dataValida(startDate) ? instanteNoFuso(startDate, horaEntrada) : null;
}

/** Fim da exposição: o último instante da data de término. */
export function fimDaExposicao(endDate) {
  return dataValida(endDate) ? instanteNoFuso(endDate, "23:59", 59, 999) : null;
}

/** Hoje (AAAA-MM-DD) no fuso do Centro Cultural. */
export function hojeISO(agora = new Date()) {
  const p = partesNoFuso(agora);
  return `${p.ano}-${dois(p.mes)}-${dois(p.dia)}`;
}

/** Dois intervalos de datas civis se sobrepõem (inclusive no mesmo dia)? */
export function sobrepoe(a, b) {
  if (![a.startDate, a.endDate, b.startDate, b.endDate].every(dataValida))
    return false;
  return a.startDate <= b.endDate && b.startDate <= a.endDate;
}
