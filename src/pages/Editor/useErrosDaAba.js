import { useCallback, useState } from "react";

export function useErrosDaAba(issues, aba, mostrarErros) {
  const [tocados, setTocados] = useState(() => new Set());
  const id = (campo, chave) => (chave ? `${chave}:${campo}` : campo);

  const tocar = useCallback(
    (campo, chave) => () =>
      setTocados((t) =>
        t.has(id(campo, chave)) ? t : new Set(t).add(id(campo, chave)),
      ),
    [],
  );

  const erroDe = (campo, chave) => {
    if (!mostrarErros && !tocados.has(id(campo, chave))) return undefined;
    return issues.errors.find(
      (e) =>
        e.aba === aba &&
        e.campo === campo &&
        (chave === undefined || e.chave === chave),
    )?.mensagem;
  };

  return { erroDe, tocar };
}
