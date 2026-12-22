import { useContext, useMemo } from "react";
import { SessionContext } from "./sessionContext";

/** Sessão atual. `ator` é o par { uid, name } gravado em toda alteração (mesmo objeto enquanto o usuário não mudar). */
export function useSession() {
  const sessao = useContext(SessionContext);
  if (!sessao)
    throw new Error("useSession precisa estar dentro de <SessionProvider>.");
  const uid = sessao.usuario?.uid;
  const name = sessao.usuario?.name;
  const ator = useMemo(() => (uid ? { uid, name } : null), [uid, name]);
  return { ...sessao, ator };
}
