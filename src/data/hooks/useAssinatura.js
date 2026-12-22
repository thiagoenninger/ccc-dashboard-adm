import { useEffect, useState } from "react";

export function useAssinatura(chave, assinar) {
  const [estado, setEstado] = useState({
    chave: null,
    dados: undefined,
    erro: null,
  });

  useEffect(() => {
    if (!assinar) return undefined;
    let ativo = true;
    const cancelar = assinar(
      (dados) => ativo && setEstado({ chave, dados, erro: null }),
      (erro) => ativo && setEstado({ chave, dados: undefined, erro }),
    );
    return () => {
      ativo = false;
      cancelar();
    };
    // A assinatura é identificada só pela chave (as funções mudam a cada render).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  const atual = estado.chave === chave;
  return {
    dados: atual ? estado.dados : undefined,
    carregando: Boolean(assinar) && !atual,
    erro: atual ? estado.erro : null,
  };
}
