/** Abas do editor, na ordem do protótipo. O id é o segmento da rota /exposicoes/:id/:aba. */
export const ABAS = [
  { id: "identificacao", rotulo: "Identificação", numero: "01" },
  { id: "sinopse", rotulo: "Sinopse", numero: "02" },
  { id: "galeria", rotulo: "Galeria", numero: "03" },
  { id: "rodape", rotulo: "Rodapé institucional", numero: "04" },
];

export const caminhoDaAba = (id, aba = "identificacao") =>
  `/exposicoes/${id}/${aba}`;
