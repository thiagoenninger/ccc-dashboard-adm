import { formatHora } from "./format";

/** Sem sinal por mais de 3 minutos = offline (o painel envia sinal a cada 60 s; PA-15). */
export const LIMITE_OFFLINE_MS = 3 * 60 * 1000;

export function isOnline(lastSeenAt, agora = new Date()) {
  return Boolean(lastSeenAt) && agora - lastSeenAt < LIMITE_OFFLINE_MS;
}

/** "Online" ou "Offline desde 08:12". */
export function panelStatusLabel(lastSeenAt, agora = new Date()) {
  if (isOnline(lastSeenAt, agora)) return "Online";
  return lastSeenAt ? `Offline desde ${formatHora(lastSeenAt)}` : "Offline";
}
