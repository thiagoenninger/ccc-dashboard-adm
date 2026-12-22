import { useMemo } from "react";
import { USUARIO_DEMO } from "../data/memory/seed";
import { SessionContext } from "./sessionContext";

export function SessionProvider({ usuario = USUARIO_DEMO, onSair, children }) {
  const valor = useMemo(
    () => ({ usuario, carregando: false, sair: onSair ?? (() => {}) }),
    [usuario, onSair],
  );
  return (
    <SessionContext.Provider value={valor}>{children}</SessionContext.Provider>
  );
}
