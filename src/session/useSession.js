import { useContext } from "react";
import { SessionContext } from "./sessionContext";

/** Sessão atual. `ator` é o par { uid, name } gravado em toda alteração. */
export function useSession() {
  const sessao = useContext(SessionContext);
  if (!sessao)
    throw new Error("useSession precisa estar dentro de <SessionProvider>.");
  const { usuario } = sessao;
  return {
    ...sessao,
    ator: usuario ? { uid: usuario.uid, name: usuario.name } : null,
  };
}
