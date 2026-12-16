# Espaço Expositivo Admin

Sistema do painel administrativo do Espaço Expositivo (Centro Cultural de Cubatão), onde a equipe edita a exposição e publica nos totens. É a versão clara e de mesa do sistema do totem: mesmas fontes, mesmo terracota, sem cartões nem cantos arredondados. O totem (escuro, 1080 × 1920) tem documento próprio.

## Princípios
- **Separar com fios e espaço.** Divisórias de 1px em `line`; nada de cartões, sombras ou raios.
- **Preto age, terracota avisa.** `ink` marca a ação principal e a seleção; `accent` só indica estado.
- **Rascunho antes de publicar.** A pré-visualização mostra o rascunho; o totem só muda em 'Publicar no painel'.
- **Desktop.** Largura mínima 1280px. Não há layout móvel.

## Estrutura
| Região | Medida |
|---|---|
| Barra lateral | 232px, fio à direita, padding vertical 32px |
| Cabeçalho | fixo, 32px 56px, fio abaixo |
| Conteúdo | 48px 56px 96px; máx. 860px (formulário) ou 1200px (listas) |
| Pré-visualização | 420px, `surface-panel`, totem a 30% (324 × 576) |
| Arquivo selecionado | 360px, `surface-panel` |

## As 9 telas
| Tela | Layout | Componentes |
|---|---|---|
| 01 Em cartaz · Identificação | 3 colunas | PageHeader, Button, Status, Tabs, Field |
| 02 Em cartaz · Sinopse | 3 colunas | Field com contagem de palavras |
| 03 Em cartaz · Galeria | 3 colunas | PhotoRow, área de envio tracejada |
| 04 Galeria · edição da foto | 3 colunas; 240px (imagem 4:5) + campos | Field, TextAction |
| 05 Em cartaz · Rodapé | 3 colunas | LogoSlot, grupos renomeáveis |
| 06 Programadas | 2 colunas | TimelineBar, lista de 5 colunas, Status |
| 07 Arquivo | 2 colunas, grade mín. 190px | Tabs, busca, card 9:16 |
| 08 Biblioteca de mídia | 3 colunas (detalhe 360px) | Tabs com contador, MediaTile |
| 09 Painéis | 2 colunas | Fact, Status, SegmentedControl, Field |

## Tipografia
Archivo Narrow 600 em maiúsculas para títulos (44 / 28 / 24 / 22 / 20px). Archivo 400 para o resto; 600 só no botão primário. Rótulos 11px, maiúsculas, tracking 0,14em, em `text-muted`. Datas e horas com `tabular-nums`. Fontes do Google Fonts; troque se houver fonte institucional.

## Estados
| Situação | Tratamento |
|---|---|
| Hover | texto vai a `ink`; linha vai a `surface-hover` |
| Foco em campo | fio inferior `ink` |
| Clique no botão | escala 0,97, 180 ms |
| Desabilitado | opacidade 0,35 |
| Publicando | rótulo 'Publicando…' e status correspondente |
| Vazio | frase simples: 'Nenhuma exposição encontrada.' |
| Offline | `accent`, miniatura a 0,35, 'Sem sinal' e instrução de solução |

## Redação
Português do Brasil, tom sereno, sem exclamações nem emoji. Botões com verbo ('Publicar no painel', 'Duplicar como nova'). Separador ' · ', intervalo ' — ', data '14.03.2026'. Erros dizem o que verificar.

## Ícones e marca
Sem biblioteca de ícones; só setas ↑ ↓ ← e '+'. Nenhum logotipo foi fornecido: o nome aparece em texto. Não criar marca provisória.

## Pendências de acessibilidade
- `line` (1,3:1) é fraco como único limite de campos e do SegmentedControl.
- `text-muted` e `accent` ficam abaixo de 4,5:1 sobre `surface-panel` ou `surface-sunken` em parte dos casos.
- O foco por teclado só está desenhado nos campos; botões e abas dependem do padrão do navegador.
- Setas de reordenar têm alvo pequeno (24 × 32px).

Os valores vêm do protótipo atual. Estes itens são recomendações e não foram alterados nas telas.

## Tokens

```css
:root{
  --surface-base: #f6f5f2; /* Fundo da aplicação, barra lateral e cabeçalhos fixos. */
  --surface-panel: #efede7; /* Painel lateral direito (pré-visualização e detalhes do arquivo). */
  --surface-sunken: #ebe8e1; /* Linha selecionada, placeholder de imagem e logo, barra 'Agendada', grade do calendário. */
  --surface-hover: #f0eee9; /* Hover de linha de lista. */
  --ink: #151514; /* Texto principal, botão primário, linha de aba ativa, status Online. */
  --ink-soft: #3a3833; /* Texto longo em campos, nomes em listas secundárias. */
  --text-secondary: #55524b; /* Descrições, itens de menu inativos, ações de texto. */
  --text-muted: #6f6b63; /* Rótulos, ajuda, metadados. 4,9:1 em surface-base; 4,3:1 em surface-sunken (evitar texto essencial ali). */
  --accent: #b95115; /* Só estado: item de menu atual, linha selecionada, rascunho, offline, fora do recomendado. Equivale a oklch(0.56 0.15 45). 4,5:1 em surface-base; 4,2:1 em surface-panel. */
  --on-ink: #f6f5f2; /* Texto sobre ink. */
  --line: #dcd8cf; /* Divisórias e sublinhado de campos. 1,3:1: decorativo, não basta sozinho para delimitar um controle. */
  --media-base: #0f0f0e; /* Fundo da pré-visualização do totem. */
  --media-text: #f1efe8; /* Texto sobre a mídia na pré-visualização. */
  --space-6: 6px;
  --space-8: 8px;
  --space-10: 10px;
  --space-12: 12px;
  --space-16: 16px;
  --space-20: 20px;
  --space-24: 24px;
  --space-28: 28px;
  --space-32: 32px;
  --space-40: 40px;
  --space-48: 48px;
  --space-56: 56px;
  --space-64: 64px;
  --space-72: 72px;
  --space-96: 96px;
  --radius-none: 0px;
  --radius-dot: 50%;
  --sidebar-width: 232px;
  --preview-width: 420px;
  --detail-width: 360px;
  --content-max: 860px;
  --content-max-wide: 1200px;
  --min-width: 1280px;
  --control-height: 48px;
  --target-min: 44px;
  --target-compact: 32px;
  --dur-press: 180ms;
  --dur-state: 200ms;
  --font-display: 'Archivo Narrow', 'Arial Narrow', sans-serif;
  --font-text: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
}
```

## Escala tipográfica

| Estilo | Tamanho / linha / peso | Uso |
|---|---|---|
| page-title | 44px / 0.95 / 600 | Título de página. |
| panel-title | 28px / 1 / 600 | Nome do totem. |
| item-title | 24px / 1 / 600 | Exposição em lista; marca. |
| section-title | 22px / 1.2 / 600 | Título de seção. |
| card-title | 20px / 1.02 / 600 | Card do arquivo. |
| lead-input | 24px / 1.3 / 400 | Campo da frase de abertura. |
| input | 16px / 1.5 / 400 | Valor de campo. |
| list-title | 15px / 1.4 / 400 | Título em linha de foto. |
| body | 14px / 1.6 / 400 | Descrições, menu, abas, fatos. |
| button | 14px / 1.2 / 600 | Botão primário. |
| small | 13px / 1.5 / 400 | Ações de texto, status. |
| caption | 12px / 1.5 / 400 | Ajuda, contadores, créditos. |
| label | 11px / 1.3 / 400 | Rótulos e sobretítulos, em maiúsculas. |

## Componentes

### Button

Botão preto, reto, para a única ação principal de cada tela.

Classe `adm-btn`. Desabilitado: opacidade 0,35 (ex.: 'Publicar no painel' sem alterações). Clique: escala 0,97 em 180 ms. Rótulos: 'Publicar no painel', '+ Nova exposição', 'Enviar arquivos'.

### Fact

Par rótulo e valor sob um fio superior, em grade de três colunas.

Classe `adm-fact`. Usado nos dados de cada totem.

### Field

Campo com rótulo maiúsculo e apenas um fio inferior.

Classe `adm-field`. Foco: fio passa a `ink`. A ajuda fica abaixo; contagem de palavras fica à direita do rótulo e vira `accent` fora do intervalo (abertura até 25, texto curatorial 60–120, texto de foto 30–60).

### LogoSlot

Espaço de logo 160×80 e botão tracejado para adicionar.

Classes `adm-logo` e `adm-add`. Abaixo de cada logo: 'Enviar' e 'Remover'. Envio de fotos usa a mesma borda tracejada em largura total (altura 72px).

### MediaTile

Miniatura 4:5 com nome de arquivo; a selecionada ganha contorno preto de 2px.

Classe `adm-tile` (+ `is-selected`). Grade `repeat(auto-fill,minmax(140px,1fr))`, vão 16px. Logos mostram 'LOGO' sobre `media-base`. No Arquivo, o card usa imagem 9:16, meta, título e ações.

### PageHeader

Cabeçalho fixo com sobretítulo, título condensado, descrição e ação à direita.

Recuo 32px 56px, fundo `surface-base`, fio `line` abaixo. Sobretítulo em `accent` apenas quando indica estado ('Exposição em cartaz · Sala 01').

### PhotoRow

Linha reordenável da galeria: ordem, miniatura, ano, título, crédito e ações.

Classe `adm-photo` (+ `is-selected`: fundo `surface-sunken` e barra `accent` de 3px). As setas ficam a 0,25 de opacidade no primeiro e no último item.

### SegmentedControl

Escolha única entre poucas opções, com a ativa preenchida em preto.

Classe `adm-seg`; marque com `aria-pressed`. Usado em 'Voltar à Home após inatividade'.

### SidebarNav

Menu lateral fixo de 232px com contador por seção.

Classe `adm-nav`; item atual com `aria-current="page"`, que desenha a barra `accent` de 2px. Cabeçalho (instituição, nome, 'Administração') e rodapé (status do painel, usuário, 'Sair') completam a coluna.

### Status

Ponto de 7px mais texto; a cor nunca vai sozinha.

Classe `adm-status` (+ `is-muted` para publicado, `is-warn` para pendente, rascunho ou offline).

### Tabs

Abas sublinhadas para etapas, anos ou tipos.

Classes `adm-tabs` e `adm-tab`; ativa com `aria-selected`. Variações: numerada (01–04 na edição), com contador (biblioteca), simples (arquivo por ano).

### TextAction

Ação secundária só em texto; sublinhada quando é a principal do grupo.

Classe `adm-action` (+ `is-main`). Desabilitada a 0,35, sempre com uma frase explicando ('Arquivos em uso não podem ser excluídos.').

### TimelineBar

Barra do calendário anual: preenchida (em cartaz), tingida (agendada) ou vazada (rascunho).

Classe `adm-bar` + `is-live` ou `is-scheduled`. Posição e largura vêm das datas, sobre grade de 12 meses. O rótulo escrito é obrigatório.

## CSS dos componentes

```css
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Archivo+Narrow:wght@500;600&display=swap');
:root{--surface-base:#f6f5f2;--surface-panel:#efede7;--surface-sunken:#ebe8e1;--surface-hover:#f0eee9;--ink:#151514;--ink-soft:#3a3833;--text-secondary:#55524b;--text-muted:#6f6b63;--accent:#b95115;--on-ink:#f6f5f2;--line:#dcd8cf;--media-base:#0f0f0e;--media-text:#f1efe8;}
body{margin:0;padding:20px;background:var(--surface-base);color:var(--ink);font:400 14px/1.6 'Archivo','Helvetica Neue',Arial,sans-serif}
.adm-row{display:flex;flex-wrap:wrap;gap:24px;align-items:center}.adm-col{display:flex;flex-direction:column;gap:8px}
.adm-label{font-size:11px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase;color:var(--text-muted)}.adm-label.is-accent{color:var(--accent)}
.adm-display{font-family:'Archivo Narrow','Arial Narrow',sans-serif;font-weight:600;text-transform:uppercase;line-height:1}
.adm-help{font-size:12px;color:var(--text-muted)}.adm-help.is-warn{color:var(--accent)}
.adm-btn{height:48px;padding:0 24px;border:0;background:var(--ink);color:var(--on-ink);font:600 14px 'Archivo',sans-serif;letter-spacing:.02em;cursor:pointer;transition:transform 180ms,opacity 180ms}
.adm-btn:active{transform:scale(.97)}.adm-btn:disabled{opacity:.35;cursor:default}
.adm-action{min-height:32px;padding:0;border:0;background:none;font:400 13px 'Archivo',sans-serif;color:var(--text-secondary);cursor:pointer}
.adm-action:hover{color:var(--ink)}.adm-action.is-main{text-decoration:underline;text-underline-offset:4px}.adm-action:disabled{opacity:.35}
.adm-field{display:flex;flex-direction:column;gap:8px;min-width:220px}.adm-field input,.adm-field textarea{width:100%;box-sizing:border-box;background:transparent;border:0;border-bottom:1px solid var(--line);font:400 16px/1.5 'Archivo',sans-serif;color:var(--ink);padding:10px 0;outline:none;resize:vertical}
.adm-field input:focus,.adm-field textarea:focus{border-bottom-color:var(--ink)}
.adm-tabs{display:flex;gap:32px;border-bottom:1px solid var(--line)}.adm-tab{display:flex;gap:8px;align-items:baseline;padding:0 0 16px;margin-bottom:-1px;border:0;border-bottom:2px solid transparent;background:none;font:400 14px 'Archivo',sans-serif;color:var(--text-muted);cursor:pointer}
.adm-tab[aria-selected=true]{color:var(--ink);border-bottom-color:var(--ink)}.adm-tab small{font-size:11px}
.adm-nav{width:232px;border-right:1px solid var(--line);display:flex;flex-direction:column}.adm-nav a{position:relative;display:flex;justify-content:space-between;align-items:center;min-height:44px;padding:0 28px;color:var(--text-secondary);text-decoration:none}
.adm-nav a small{font-size:12px;color:var(--text-muted)}.adm-nav a[aria-current]{color:var(--ink)}.adm-nav a[aria-current]::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:2px;background:var(--accent)}
.adm-status{display:flex;align-items:center;gap:8px;font-size:13px}.adm-status::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor}
.adm-status.is-muted{color:var(--text-muted)}.adm-status.is-warn{color:var(--accent)}
.adm-seg{display:inline-flex;border:1px solid var(--line)}.adm-seg button{min-height:40px;padding:0 18px;border:0;background:transparent;font:400 13px 'Archivo',sans-serif;color:var(--ink-soft);cursor:pointer}.adm-seg button[aria-pressed=true]{background:var(--ink);color:var(--on-ink)}
.adm-photo{position:relative;display:grid;grid-template-columns:28px 56px 56px minmax(0,1fr) auto;gap:20px;align-items:center;padding:12px 16px 12px 12px;border-bottom:1px solid var(--line)}
.adm-photo:hover{background:var(--surface-hover)}.adm-photo.is-selected{background:var(--surface-sunken);box-shadow:inset 3px 0 0 var(--accent)}
.adm-thumb{background:var(--surface-sunken);border:1px solid var(--line);box-sizing:border-box}
.adm-fact{display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--line);padding-top:12px;min-width:180px}
.adm-logo{width:160px;height:80px;display:flex;align-items:center;justify-content:center;background:var(--surface-sunken);font-size:12px;letter-spacing:.1em;color:var(--text-muted)}
.adm-add{width:160px;height:80px;border:1px dashed var(--line);background:none;font:400 13px 'Archivo',sans-serif;color:var(--text-secondary);cursor:pointer}.adm-add:hover{color:var(--ink);border-color:var(--text-muted)}
.adm-tile{width:140px;display:flex;flex-direction:column;gap:8px;font-size:12px;color:var(--text-secondary)}.adm-tile div{aspect-ratio:4/5;background:var(--surface-sunken)}.adm-tile.is-selected{outline:2px solid var(--ink);outline-offset:4px}
.adm-bar{display:flex;align-items:center;height:28px;padding:0 10px;box-sizing:border-box;border:1px solid var(--ink);font-size:11px;letter-spacing:.1em;text-transform:uppercase}
.adm-bar.is-live{background:var(--ink);color:var(--on-ink)}.adm-bar.is-scheduled{background:var(--surface-sunken)}
```
