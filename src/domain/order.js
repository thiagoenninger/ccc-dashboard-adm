/** Move um item de posição (sem alterar a lista original). */
export function moveItem(lista, de, para) {
  if (para < 0 || para >= lista.length || de === para) return lista;
  const copia = [...lista];
  const [item] = copia.splice(de, 1);
  copia.splice(para, 0, item);
  return copia;
}

/** Remove o item de uma posição (sem alterar a lista original). */
export function removeItem(lista, indice) {
  return lista.filter((_, i) => i !== indice);
}

/** Chave curta e estável para itens de lista (fotos, grupos, logos). */
export function novaChave(prefixo = "k") {
  const aleatorio =
    globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
  return `${prefixo}-${aleatorio.replace(/-/g, "").slice(0, 10)}`;
}
