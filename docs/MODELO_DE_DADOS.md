# Modelo de dados — Dashboard Administrativo do Espaço Expositivo

Fonte: `PLANO_IMPLEMENTACAO_DASHBOARD_ADMINISTRATIVO.md` (revisão 3, aprovado), seção 4. Este documento é a versão viva: muda junto com o código.

- Tipos em JSDoc: `src/domain/types.js`.
- Regras (status, validação, publicação, duplicação): `src/domain/*.js`, com testes.
- O conteúdo publicado segue o contrato do app do painel (`espaco-expositivo/domain/normalize`).

## Estrutura de dados

### 1 Entidades

| Entidade                         | Coleção                                                   | Quem grava                                   | Quem lê                                                 |
| -------------------------------- | --------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Administrador                    | `admins/{uid}`                                            | Console do Firebase                          | Dashboard (próprio usuário), regras                     |
| Configuração da instituição      | `settings/institution`                                    | Console (sem tela: PA-25)                    | Dashboard, painel (via publicação)                      |
| Exposição (rascunho + metadados) | `exhibitions/{exhibitionId}`                              | Dashboard                                    | Dashboard                                               |
| Publicação (imutável)            | `exhibitions/{exhibitionId}/publications/{publicationId}` | Dashboard (só criação)                       | Dashboard, painéis                                      |
| Feed do Espaço Expositivo        | `feeds/principal`                                         | Dashboard (ao publicar)                      | Painéis                                                 |
| Mídia                            | `media/{mediaId}` + arquivos no Storage                   | Dashboard                                    | Dashboard (painéis usam as URLs gravadas na publicação) |
| Painel (cadastro e configuração) | `panels/{panelId}`                                        | Dashboard (configuração); console (cadastro) | Dashboard, o próprio painel                             |
| Estado do painel                 | `panelStatus/{panelId}`                                   | O próprio painel                             | Dashboard                                               |
| Comando ao painel                | `panels/{panelId}/commands/{commandId}`                   | Dashboard (cria), painel (conclui)           | Ambos                                                   |
| Conta de painel                  | `panelAccounts/{uid}`                                     | Console                                      | Regras                                                  |

### 2 Relacionamentos

```
feeds/principal 1 ──── N publications (por janela de datas; todos os painéis seguem este feed)
panels/{panelId} 1 ──── 1 panelStatus/{panelId}
exhibitions/{id} 1 ── N publications (histórico; a mais recente é lastPublicationId)
exhibitions/{id} N ── N media (via photos[].mediaId, homeImage.mediaId, heroImage.mediaId, sponsors[].logos[].mediaId; espelhado em mediaIds[])
exhibitions/{id} ──── duplicatedFrom → exhibitions/{outroId} (opcional)
admins/{uid} ──────── autor de createdBy / updatedBy / publishedBy (uid + nome copiado)
```

### 3 Campos

**`exhibitions/{exhibitionId}`**

| Campo                              | Tipo                                                     | Obrig. | Origem na tela                                                          | Observação                                                                                                                                |
| ---------------------------------- | -------------------------------------------------------- | ------ | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `room`                             | string                                                   | sim    | 01 "Sala"                                                               | Texto exibido ("Sala 01"); uma sala só (PA-15)                                                                                            |
| `title`                            | string                                                   | sim    | 01 (junção das linhas do título da Home, como o cabeçalho do protótipo) | Título "corrido" para cabeçalho, listas e busca                                                                                           |
| `titleLinesHome`                   | string[] (≤ 3)                                           | sim    | 01 "Título na Home"                                                     | Uma linha por quebra                                                                                                                      |
| `titleLinesHero`                   | string[] (≤ 2)                                           | sim    | 01 "Título na tela de Detalhes"                                         | —                                                                                                                                         |
| `subtitle`                         | string                                                   | sim    | 01                                                                      | "Fotografias 1950–2020"                                                                                                                   |
| `curator`                          | string                                                   | não    | 01                                                                      | —                                                                                                                                         |
| `startDate`, `endDate`             | string `AAAA-MM-DD`                                      | sim    | 01 "Início", "Término"                                                  | Data civil em America/Sao_Paulo                                                                                                           |
| `startsAt`, `endsAt`               | Timestamp                                                | sim    | derivados                                                               | Início às 08:00 (PA-10) e fim às 23:59:59 do término                                                                                      |
| `homeImage`, `heroImage`           | `{ mediaId, alt }`                                       | sim    | 01 "Fotografias de abertura"                                            | Home 1080 × 1920; Detalhes 1080 × 1180 (protótipo). `alt` = título da exposição                                                           |
| `synopsisLabel`                    | string                                                   | sim    | 02                                                                      | Padrão "Sobre a exposição"                                                                                                                |
| `synopsisLead`                     | string                                                   | sim    | 02                                                                      | —                                                                                                                                         |
| `synopsisBody`                     | string                                                   | sim    | 02                                                                      | Parágrafos separados por linha em branco                                                                                                  |
| `photos`                           | `{ key, mediaId, title, year, text }[]`                  | ≥ 1    | 03/04                                                                   | Ordem do array = ordem no painel; `key` estável para React e para `?foto=`; `alt` gerado do título e `credit` lido da mídia na publicação |
| `sponsors`                         | `{ key, label, logos: { key, mediaId\|null, alt }[] }[]` | não    | 05                                                                      | `mediaId: null` = slot vazio ("LOGO")                                                                                                     |
| `mediaIds`                         | string[]                                                 | sim    | derivado                                                                | Todas as mídias usadas; mantido pelo repositório a cada gravação                                                                          |
| `searchText`                       | string                                                   | sim    | derivado                                                                | Título + curadoria em minúsculas sem acento, para a busca do Arquivo                                                                      |
| `lastPublicationId`, `publishedAt` | string, Timestamp                                        | não    | 01 "Publicado · 14:32"                                                  | —                                                                                                                                         |
| `draftDirty`                       | boolean                                                  | sim    | 01 (habilita Publicar/Descartar)                                        | Rascunho diferente da última publicação                                                                                                   |
| `issues`                           | `{ errors: number, warnings: number, summary: string }`  | sim    | 06 "Faltam 3 textos de fotografia"                                      | Recalculado a cada gravação, para listas sem carregar o rascunho inteiro                                                                  |
| `duplicatedFrom`                   | string                                                   | não    | 06/07 Duplicar                                                          | —                                                                                                                                         |
| `createdAt/By`, `updatedAt/By`     | Timestamp, `{ uid, name }`                               | sim    | —                                                                       | Auditoria                                                                                                                                 |
| `schemaVersion`                    | number                                                   | sim    | —                                                                       | `1`                                                                                                                                       |

**`exhibitions/{id}/publications/{publicationId}`** (imutável)

| Campo                | Tipo                      | Observação                         |
| -------------------- | ------------------------- | ---------------------------------- |
| `payload`            | objeto `Exhibition` (4.4) | Exatamente o que o painel exibe    |
| `startsAt`, `endsAt` | Timestamp                 | Janela de exibição                 |
| `publishedAt`        | Timestamp (servidor)      | "02.12.2026 · 14:32"               |
| `publishedBy`        | `{ uid, name }`           | "Ana Souza"                        |
| `mediaManifest`      | string[]                  | URLs para o painel guardar offline |
| `contentHash`        | string                    | Detecta publicação sem mudança     |

**`feeds/principal`**

| Campo       | Tipo                                                         | Observação                                          |
| ----------- | ------------------------------------------------------------ | --------------------------------------------------- |
| `items`     | `{ exhibitionId, publicationId, startsAt, endsAt, title }[]` | Publicações vigentes e futuras (as encerradas saem) |
| `updatedAt` | Timestamp                                                    | —                                                   |

**`media/{mediaId}`**

| Campo                                     | Tipo                             | Origem                                           | Observação                                                          |
| ----------------------------------------- | -------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------- |
| `kind`                                    | `'photo'\|'logo'`                | 08 abas                                          | —                                                                   |
| `fileName`                                | string                           | 08 "refinaria-turno-1971.jpg"                    | Nome original                                                       |
| `width`, `height`, `bytes`, `contentType` | number, number, number, string   | 08 "2400 × 3000 px · 2,9 MB" (SVG: "Vetor")      | Do original                                                         |
| `sha256`                                  | string                           | —                                                | Reaproveita arquivos repetidos                                      |
| `paths`                                   | `{ original, display?, thumb? }` | —                                                | Caminhos no Storage                                                 |
| `urls`                                    | `{ original, display?, thumb? }` | —                                                | URLs de download                                                    |
| `credit`                                  | string                           | 04 "Crédito" (editável) e 08 "CRÉDITO" (leitura) | Crédito da imagem, usado em todas as exposições; logos: "—" (PA-13) |
| `uploadedAt`, `uploadedBy`                | Timestamp, `{ uid, name }`       | 08 "enviado em 10.02.2026"                       | —                                                                   |
| `replacedAt`                              | Timestamp                        | 08 Substituir                                    | —                                                                   |

**`panels/{panelId}`** (ex.: `EE-SALA01`)

| Campo          | Tipo                               | Origem                                                    |
| -------------- | ---------------------------------- | --------------------------------------------------------- |
| `name`         | string                             | "Sala 01 · Painel principal"                              |
| `location`     | string                             | "Espaço Expositivo, Sala 01"                              |
| `isPrimary`    | boolean                            | qual aparece na barra lateral ("Painel · Sala 01", PA-40) |
| `idleSeconds`  | 60 \| 90 \| 120                    | controle segmentado (PA-16)                               |
| `hours`        | `{ start: 'HH:MM', end: 'HH:MM' }` | horário de funcionamento                                  |
| `updatedAt/By` | —                                  | auditoria                                                 |

**`panelStatus/{panelId}`** (gravado pelo painel)

| Campo        | Tipo                                                   |
| ------------ | ------------------------------------------------------ |
| `lastSeenAt` | Timestamp (servidor)                                   |
| `lastSyncAt` | Timestamp                                              |
| `appVersion` | string ("1.0.3")                                       |
| `resolution` | string ("1080 × 1920 · vertical")                      |
| `displaying` | `{ exhibitionId, publicationId, publishedAt } \| null` |
| `mode`       | `'ativo'\|'repouso'`                                   |

**`panels/{panelId}/commands/{commandId}`**: `type` (`sync`|`reload`), `status` (`pending`|`done`|`failed`), `createdAt`, `createdBy`, `doneAt`, `error`.

**`admins/{uid}`**: `name`, `email`, `role` (`admin`), `active`. **`panelAccounts/{uid}`**: `panelId`. **`settings/institution`**: `institution` ("Centro Cultural de Cubatão"), `space` ("Espaço Expositivo"), `startTime` ("08:00").

### 4 Dados compartilhados: o payload publicado

O painel recebe **o mesmo formato que já lê hoje** (`src/domain/types.js` do Espaço Expositivo, `schemaVersion: 1`). Mudança **aditiva** proposta: campo opcional `synopsisLabel` (EE-3). Como o `normalize` ignora campos desconhecidos e completa os ausentes, a versão continua `1`.

| Campo do payload (`Exhibition`)                                    | Vem de                                                                                          |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `id`                                                               | `exhibitionId`                                                                                  |
| `demo`                                                             | `false`                                                                                         |
| `institution`, `space`                                             | `settings/institution`                                                                          |
| `room`                                                             | campo `room` do rascunho ("Sala 01")                                                            |
| `status`                                                           | `"Em cartaz"` (texto fixo do eyebrow; o painel só exibe quando está em cartaz)                  |
| `title`, `titleLinesHome`, `titleLinesHero`, `subtitle`, `curator` | rascunho                                                                                        |
| `period`                                                           | `formatPeriodLong(startDate, endDate)` → "14 mar — 28 jun 2026"                                 |
| `periodShort`                                                      | `formatPeriodShort(startDate, endDate)` → "14.03 — 28.06.2026"                                  |
| `homeImage`, `heroImage`                                           | `{ src: media.urls.display, alt }`                                                              |
| `synopsisLabel` (novo, opcional)                                   | rascunho                                                                                        |
| `synopsisLead`                                                     | rascunho                                                                                        |
| `synopsisBody`                                                     | `splitParagraphs(rascunho.synopsisBody)` → `string[]`                                           |
| `photos[]`                                                         | `{ src: urls.display, thumb: urls.thumb, alt: title, title, year, text, credit: media.credit }` |
| `sponsors[]`                                                       | `{ label, logos: [{ src: urls.original \| undefined, alt }] }`                                  |
| `settings.idleSeconds`                                             | mantido em 90 por compatibilidade; o valor efetivo passa a vir de `panels/{id}` (EE-4)          |

Entre anos diferentes (não previsto no DS): `period` = "01 dez 2026 — 15 fev 2027" (PA-12) e `periodShort` = "01.12.2026 — 15.02.2027".

### 5 Storage

```
media/{mediaId}/original.{jpg|png|webp|svg}
media/{mediaId}/display.webp        (só fotos)
media/{mediaId}/thumb.webp          (só fotos)
media/{mediaId}/v{n}/…              (versões após "Substituir"; a anterior é mantida enquanto alguma publicação a usar)
```

Metadados personalizados em cada objeto: `mediaId`, `kind`, `uploadedBy`. `Cache-Control: public, max-age=31536000, immutable` (o caminho muda a cada substituição).

### 6 Regras de segurança (esboço; versão final e testes na D19/D20)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    function signedIn() { return request.auth != null; }
    function isAdmin() {
      return signedIn()
        && exists(/databases/$(db)/documents/admins/$(request.auth.uid))
        && get(/databases/$(db)/documents/admins/$(request.auth.uid)).data.active == true;
    }
    function panelOf() { return get(/databases/$(db)/documents/panelAccounts/$(request.auth.uid)).data.panelId; }
    function isPanel(id) { return signedIn() && exists(/databases/$(db)/documents/panelAccounts/$(request.auth.uid)) && panelOf() == id; }
    function isAnyPanel() { return signedIn() && exists(/databases/$(db)/documents/panelAccounts/$(request.auth.uid)); }

    match /admins/{uid}        { allow read: if isAdmin() || (signedIn() && request.auth.uid == uid); allow write: if false; }
    match /panelAccounts/{uid} { allow read, write: if false; }
    match /settings/{doc}      { allow read: if isAdmin() || isAnyPanel(); allow write: if false; }
    match /exhibitions/{id} {
      allow read, create, update: if isAdmin();
      allow delete: if false;                                   // PA-37
      match /publications/{pid} {
        allow read: if isAdmin() || isAnyPanel();
        allow create: if isAdmin();
        allow update, delete: if false;                         // imutável
      }
    }
    match /feeds/{feedId}  { allow read: if isAdmin() || isAnyPanel(); allow write: if isAdmin() && feedId == 'principal'; }
    match /media/{mediaId} { allow read, write: if isAdmin(); }
    match /panels/{panelId} {
      allow read: if isAdmin() || isPanel(panelId);
      allow update: if isAdmin()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['idleSeconds', 'hours', 'updatedAt', 'updatedBy'])
        && request.resource.data.idleSeconds in [60, 90, 120];
      allow create, delete: if false;                           // cadastro pelo console
      match /commands/{cmdId} {
        allow read: if isAdmin() || isPanel(panelId);
        allow create: if isAdmin() && request.resource.data.type in ['sync', 'reload'];
        allow update: if isPanel(panelId)
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status', 'doneAt', 'error']);
      }
    }
    match /panelStatus/{panelId} { allow read: if isAdmin(); allow write: if isPanel(panelId); }
  }
}
```

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isAdmin() {
      return request.auth != null
        && firestore.exists(/databases/(default)/documents/admins/$(request.auth.uid));
    }
    match /media/{mediaId}/{allPaths=**} {
      allow read: if request.auth != null;                      // painéis usam URLs de download (com token)
      allow create, update: if isAdmin()
        && request.resource.size < 30 * 1024 * 1024
        && request.resource.contentType.matches('image/(jpeg|png|webp|svg\\+xml)');
      allow delete: if isAdmin();
    }
  }
}
```

### 7 Índices compostos previstos

| Coleção                            | Campos                                    | Uso                                          |
| ---------------------------------- | ----------------------------------------- | -------------------------------------------- |
| `exhibitions`                      | `startsAt` ↑ (índice simples, automático) | Programadas e validação de sobreposição      |
| `exhibitions`                      | `endsAt` ↓                                | Arquivo (encerradas, mais recentes primeiro) |
| `exhibitions`                      | `mediaIds` (array-contains), `startsAt` ↓ | "USADO EM" ordenado                          |
| `publications` (grupo de coleções) | `publishedAt` ↓                           | Histórico                                    |

### 8 Dados que dependem de definição

| Dado                                            | Pendência |
| ----------------------------------------------- | --------- |
| Texto alternativo e ordem dos logos             | PA-23     |
| Texto e imagem da capa do login                 | PA-42     |
| Instituição e nome do espaço editáveis ou fixos | PA-25     |
