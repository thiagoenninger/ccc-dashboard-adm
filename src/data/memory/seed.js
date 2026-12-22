/*
 * Dados de DEMONSTRAÇÃO (modo memória). Reproduzem o protótipo do Claude Design para comparar o layout.
 * Não são conteúdo curatorial. As datas são calculadas a partir de hoje para a demonstração continuar
 * coerente (uma em cartaz, uma agendada, um rascunho, oito encerradas).
 */
import {
  fimDaExposicao,
  hojeISO,
  inicioDaExposicao,
  instanteNoFuso,
} from "../../domain/dates";
import {
  contentHash,
  mediaManifest,
  toPublicationPayload,
} from "../../domain/publication";
import { derivedFields } from "../../domain/derived";
import { CAMPOS_DE_CONTEUDO, recorte } from "../content";

const ANA = { uid: "demo-ana", name: "Ana Souza" };
const MARCOS = { uid: "demo-marcos", name: "Marcos Lima" };
export const USUARIO_DEMO = {
  uid: ANA.uid,
  name: ANA.name,
  email: "ana.souza@exemplo.org",
};
export const SETTINGS_DEMO = {
  institution: "Centro Cultural de Cubatão",
  space: "Espaço Expositivo",
  startTime: "08:00",
};

const DIA = 86_400_000;
const somarDias = (iso, n) =>
  new Date(Date.parse(`${iso}T12:00:00Z`) + n * DIA).toISOString().slice(0, 10);

const FOTOS = [
  [
    "serra-do-mar-1958",
    "Foto: autor não identificado · Acervo Histórico Municipal",
    "2026-02-14",
  ],
  [
    "vila-operaria-1963",
    "Foto: Família Moreira · Acervo particular",
    "2026-02-14",
  ],
  [
    "refinaria-turno-1971",
    "Foto: José Almeida · Arquivo do Sindicato",
    "2026-02-10",
  ],
  [
    "manguezal-estuario-1984",
    "Foto: Rita Sampaio · Acervo Fundação SOS",
    "2026-02-10",
  ],
  [
    "estacao-ferroviaria-1992",
    "Foto: autor não identificado · Acervo Histórico Municipal",
    "2025-12-02",
  ],
  ["mata-atlantica-2019", "Foto: Coletivo Olhar Cubatão", "2025-12-02"],
  ["oficina-caldeiraria-1975", "Foto: Arquivo do Sindicato", "2026-11-20"],
  ["rio-cubatao-nascente", "Foto: Rita Sampaio", "2026-11-22"],
  [
    "locomotiva-1950",
    "Foto: autor não identificado · Acervo Histórico Municipal",
    "2025-08-01",
  ],
  ["vila-parisi-1982", "Foto: Coletivo Olhar Cubatão", "2025-03-01"],
  [
    "bloco-centro-1968",
    "Foto: Família Souza · Acervo particular",
    "2024-01-20",
  ],
  ["retrato-jardim-casqueiro", "Foto: Ana Lúcia Reis", "2023-03-01"],
];
const LOGOS = [
  "prefeitura-cubatao",
  "secretaria-cultura",
  "lei-incentivo",
  "patrocinador-a",
  "patrocinador-b",
  "apoio-sesc",
  "apoio-sindicato",
];

function midias() {
  const fotos = FOTOS.map(([id, credit, data], i) => ({
    id,
    kind: "photo",
    fileName: `${id}.jpg`,
    width: 2400,
    height: 3000,
    bytes: Math.round((2.1 + (i % 5) * 0.4) * 1_000_000),
    contentType: "image/jpeg",
    urls: {
      original: `/demo/${id}.svg`,
      display: `/demo/${id}.svg`,
      thumb: `/demo/${id}.svg`,
    },
    credit,
    uploadedAt: instanteNoFuso(data, "10:00"),
    uploadedBy: ANA,
    demo: true,
  }));
  const logos = LOGOS.map((id, i) => ({
    id,
    kind: "logo",
    fileName: `${id}.svg`,
    width: null,
    height: null,
    bytes: (40 + i * 18) * 1000,
    contentType: "image/svg+xml",
    urls: { original: `/demo/${id}.svg` },
    credit: "",
    uploadedAt: instanteNoFuso("2026-02-14", "10:00"),
    uploadedBy: ANA,
    demo: true,
  }));
  return [...fotos, ...logos];
}

const TEXTO_DEMO =
  "Texto demonstrativo. Ocupa o espaço previsto para o texto sobre a fotografia e mostra como o conteúdo se comporta no painel. O texto real deve ser escrito pela curadoria, com o contexto histórico e o que está retratado na imagem.";

const fotosCubatao = [
  [
    "serra-do-mar-1958",
    "1958",
    "Serra do Mar vista da Via Anchieta",
    "Registro feito poucos anos após a abertura da rodovia. Ao fundo, a encosta ainda coberta de mata; em primeiro plano, as obras de contenção que acompanharam a expansão das indústrias na planície.",
  ],
  [
    "vila-operaria-1963",
    "1963",
    "Vila operária na várzea do rio Cubatão",
    "Casas de madeira construídas pelos próprios trabalhadores das fábricas. A fotografia mostra a rua principal em dia de feira e a proximidade entre moradia e área industrial.",
  ],
  [
    "refinaria-turno-1971",
    "1971",
    "Turno da tarde na refinaria",
    "Saída dos operários no fim do primeiro turno. A imagem integra uma série feita para o jornal do sindicato e documenta a escala do complexo industrial no auge da expansão.",
  ],
  [
    "manguezal-estuario-1984",
    "1984",
    "Manguezal no estuário",
    "Feita durante o levantamento ambiental que precedeu o programa de controle da poluição. As áreas de mangue aparecem com sinais de degradação junto aos canais de escoamento.",
  ],
  [
    "estacao-ferroviaria-1992",
    "1992",
    "Estação ferroviária de Cubatão",
    "A antiga estação, já com movimento reduzido de passageiros. O edifício guarda a memória da ligação ferroviária entre o planalto e o porto de Santos.",
  ],
  [
    "mata-atlantica-2019",
    "2019",
    "Mata Atlântica em regeneração",
    "Trecho de encosta recuperado após décadas de reflorestamento. A comparação com registros dos anos 1980 mostra o retorno da cobertura vegetal e da fauna.",
  ],
].map(([mediaId, year, title, text], i) => ({
  key: `cubatao-f${i + 1}`,
  mediaId,
  year,
  title,
  text,
}));

/** Fotos demonstrativas: n itens que repetem as mídias indicadas. */
function fotosDemo(prefixo, n, mediaIds, semTexto = 0) {
  return Array.from({ length: n }, (_, i) => ({
    key: `${prefixo}-f${i + 1}`,
    mediaId: mediaIds[i % mediaIds.length],
    year: String(1950 + i * 7),
    title: `Fotografia demonstrativa ${String(i + 1).padStart(2, "0")}`,
    text: i >= n - semTexto ? "" : TEXTO_DEMO,
  }));
}

function exposicao(base) {
  return {
    room: "Sala 01",
    curator: "",
    synopsisLabel: "Sobre a exposição",
    synopsisLead:
      "Frase de abertura demonstrativa, que apresenta a exposição ao visitante em tom claro e sereno, em cerca de vinte palavras.",
    synopsisBody:
      "Texto curatorial demonstrativo. Ele ocupa o espaço previsto para a sinopse da exposição e mostra como o conteúdo se comporta nas duas colunas do painel, antes da galeria de fotografias.\n\nO texto real deve ser escrito pela curadoria, em terceira pessoa, situando o visitante no tema, no período e na seleção de obras, com sessenta a cento e vinte palavras.",
    sponsors: [
      {
        key: `${base.id}-g1`,
        label: "Realização",
        logos: [{ key: `${base.id}-l1`, mediaId: "prefeitura-cubatao" }],
      },
    ],
    lastPublicationId: null,
    publishedAt: null,
    draftDirty: true,
    duplicatedFrom: null,
    demo: true,
    ...base,
  };
}

/**
 * Cria o estado inicial do modo memória.
 * @param {Date} agora
 */
export function criarSeed(agora = new Date()) {
  const hoje = hojeISO(agora);
  const media = midias();
  const mediaById = Object.fromEntries(media.map((m) => [m.id, m]));

  const inicioAtual = somarDias(hoje, -75);
  const fimAtual = somarDias(hoje, 30);
  const inicioMaos = somarDias(fimAtual, 1);
  const fimMaos = somarDias(inicioMaos, 83);
  const inicioRio = somarDias(fimMaos, 11);
  const fimRio = somarDias(inicioRio, 73);

  const exposicoes = [
    exposicao({
      id: "cubatao-entre-a-serra-e-o-mar",
      titleLinesHome: ["Cubatão,", "entre a serra", "e o mar"],
      titleLinesHero: ["Cubatão, entre", "a serra e o mar"],
      subtitle: "Fotografias 1950–2020",
      curator: "Helena Prado",
      startDate: inicioAtual,
      endDate: fimAtual,
      homeImage: { mediaId: "manguezal-estuario-1984" },
      heroImage: { mediaId: "manguezal-estuario-1984" },
      synopsisLead:
        "Setenta anos de imagens contam como uma cidade se formou entre a Serra do Mar, os manguezais e o maior polo industrial do país.",
      synopsisBody:
        "Reunindo fotografias de acervos públicos e de famílias moradoras, a mostra percorre a chegada das primeiras fábricas, as vilas operárias, a crise ambiental dos anos 1980 e a recuperação da Mata Atlântica. As imagens revelam o cotidiano de quem construiu a cidade e a paisagem que resistiu.",
      photos: fotosCubatao,
      sponsors: [
        {
          key: "cubatao-g1",
          label: "Realização",
          logos: [{ key: "cubatao-l1", mediaId: "prefeitura-cubatao" }],
        },
        {
          key: "cubatao-g2",
          label: "Apoio",
          logos: [
            { key: "cubatao-l2", mediaId: "secretaria-cultura" },
            { key: "cubatao-l3", mediaId: "lei-incentivo" },
          ],
        },
        {
          key: "cubatao-g3",
          label: "Patrocínio",
          logos: [
            { key: "cubatao-l4", mediaId: "patrocinador-a" },
            { key: "cubatao-l5", mediaId: "patrocinador-b" },
          ],
        },
      ],
      publicacoes: [
        [inicioAtual, "08:45", MARCOS],
        [somarDias(hoje, -17), "09:10", ANA],
        [somarDias(hoje, -13), "14:32", ANA],
      ],
    }),
    exposicao({
      id: "maos-que-constroem",
      titleLinesHome: ["Mãos que", "constroem"],
      titleLinesHero: ["Mãos que constroem"],
      subtitle: "Ofícios e trabalho em Cubatão",
      curator: "Paulo Teixeira",
      startDate: inicioMaos,
      endDate: fimMaos,
      homeImage: { mediaId: "oficina-caldeiraria-1975" },
      heroImage: { mediaId: "oficina-caldeiraria-1975" },
      photos: fotosDemo("maos", 8, ["oficina-caldeiraria-1975"]),
      publicacoes: [[somarDias(hoje, -10), "16:05", ANA]],
    }),
    exposicao({
      id: "o-rio-e-a-cidade",
      titleLinesHome: ["O rio", "e a cidade"],
      titleLinesHero: ["O rio e a cidade"],
      subtitle: "Do planalto ao estuário",
      curator: "Helena Prado",
      startDate: inicioRio,
      endDate: fimRio,
      homeImage: { mediaId: "rio-cubatao-nascente" },
      heroImage: { mediaId: "rio-cubatao-nascente" },
      photos: fotosDemo("rio", 5, ["rio-cubatao-nascente"], 3),
    }),
    ...[
      [
        "memoria-ferroviaria",
        ["Memória", "ferroviária"],
        "2025-08-10",
        "2025-11-30",
        9,
        ["locomotiva-1950", "estacao-ferroviaria-1992"],
        "Ana Lúcia Reis",
      ],
      [
        "vozes-da-vila-parisi",
        ["Vozes da", "Vila Parisi"],
        "2025-03-02",
        "2025-07-20",
        7,
        ["vila-parisi-1982"],
        "Coletivo Olhar Cubatão",
      ],
      [
        "paisagens-quimicas",
        ["Paisagens", "químicas"],
        "2024-09-15",
        "2024-12-15",
        12,
        ["refinaria-turno-1971"],
        "Marcos Lima",
      ],
      [
        "carnaval-de-rua",
        ["Carnaval de rua,", "1960–1990"],
        "2024-02-01",
        "2024-04-30",
        10,
        ["bloco-centro-1968"],
        "Helena Prado",
      ],
      [
        "serra-do-mar-caminhos",
        ["Serra do Mar:", "caminhos"],
        "2023-08-12",
        "2023-11-10",
        8,
        ["serra-do-mar-1958", "mata-atlantica-2019"],
        "Paulo Teixeira",
      ],
      [
        "retratos-de-bairro",
        ["Retratos", "de bairro"],
        "2023-03-04",
        "2023-06-30",
        14,
        ["retrato-jardim-casqueiro"],
        "Ana Lúcia Reis",
      ],
      [
        "cubatao-1949",
        ["Cubatão, 1949"],
        "2022-04-09",
        "2022-07-31",
        6,
        ["serra-do-mar-1958"],
        "Acervo Histórico Municipal",
      ],
      [
        "fauna-do-manguezal",
        ["Fauna do", "manguezal"],
        "2022-09-05",
        "2022-12-18",
        11,
        ["manguezal-estuario-1984"],
        "Rita Sampaio",
      ],
    ].map(([id, linhas, startDate, endDate, n, ids, curator]) =>
      exposicao({
        id,
        titleLinesHome: linhas,
        titleLinesHero: [linhas.join(" ")],
        subtitle: "Exposição demonstrativa",
        curator,
        startDate,
        endDate,
        homeImage: { mediaId: ids[0] },
        heroImage: { mediaId: ids[0] },
        photos: fotosDemo(id, n, ids),
        publicacoes: [[somarDias(startDate, -1), "17:00", ANA]],
      }),
    ),
  ];

  const exhibitions = {};
  const publications = {};
  const outras = [];
  for (const { publicacoes = [], ...ex } of exposicoes) {
    const pubs = publicacoes.map(([data, hora, autor], i) => {
      const { payload } = toPublicationPayload(ex, {
        mediaById,
        settings: SETTINGS_DEMO,
        demo: true,
      });
      return {
        id: `${ex.id}-pub-${i + 1}`,
        exhibitionId: ex.id,
        payload,
        draft: recorte(ex, CAMPOS_DE_CONTEUDO),
        draftHash: contentHash(recorte(ex, CAMPOS_DE_CONTEUDO)),
        startsAt: inicioDaExposicao(ex.startDate, SETTINGS_DEMO.startTime),
        endsAt: fimDaExposicao(ex.endDate),
        publishedAt: instanteNoFuso(data, hora),
        publishedBy: autor,
        mediaManifest: mediaManifest(payload),
        contentHash: contentHash(payload),
      };
    });
    const ultima = pubs.at(-1);
    const completo = {
      ...ex,
      lastPublicationId: ultima?.id ?? null,
      publishedAt: ultima?.publishedAt ?? null,
      draftDirty: !ultima,
      createdAt: instanteNoFuso(somarDias(ex.startDate || hoje, -30), "10:00"),
      createdBy: ANA,
      updatedAt: ultima?.publishedAt ?? agora,
      updatedBy: ANA,
    };
    exhibitions[ex.id] = completo;
    publications[ex.id] = pubs;
    if (ultima) outras.push(completo);
  }
  for (const ex of Object.values(exhibitions))
    Object.assign(ex, derivedFields(ex, { mediaById, outras }));

  const ultimaAtual = publications["cubatao-entre-a-serra-e-o-mar"].at(-1);
  let offlineDesde = instanteNoFuso(hoje, "08:12");
  if (offlineDesde > agora) offlineDesde = new Date(offlineDesde - DIA);
  const exibindo = (pub) => ({
    exhibitionId: pub.exhibitionId,
    publicationId: pub.id,
    publishedAt: pub.publishedAt,
    title: pub.payload.title,
    homeImage: pub.payload.homeImage?.src,
  });

  const panels = {
    "EE-SALA01": {
      id: "EE-SALA01",
      name: "Sala 01 · Painel principal",
      location: "Espaço Expositivo, Sala 01",
      isPrimary: true,
      idleSeconds: 90,
      hours: { start: "09:00", end: "18:00" },
      status: {
        lastSeenAt: new Date(agora - 30_000),
        lastSyncAt: ultimaAtual.publishedAt,
        appVersion: "1.0.3",
        resolution: "1080 × 1920 · vertical",
        displaying: exibindo(ultimaAtual),
      },
      lastCommand: null,
    },
    "EE-HALL": {
      id: "EE-HALL",
      name: "Hall de entrada",
      location: "Hall de entrada, térreo",
      isPrimary: false,
      idleSeconds: 60,
      hours: { start: "08:00", end: "20:00" },
      status: {
        lastSeenAt: offlineDesde,
        lastSyncAt: offlineDesde,
        appVersion: "1.0.2",
        resolution: "1080 × 1920 · vertical",
        displaying: exibindo(ultimaAtual),
      },
      lastCommand: null,
    },
  };

  return {
    settings: SETTINGS_DEMO,
    exhibitions,
    publications,
    media: Object.fromEntries(media.map((m) => [m.id, m])),
    panels,
  };
}
