# Espaço Expositivo · Dashboard Administrativo

Painel web (desktop, largura mínima 1280 px) em que a equipe do Centro Cultural de Cubatão edita, revisa e publica o conteúdo dos totens do Espaço Expositivo, agenda as próximas exposições, mantém a biblioteca de mídia e acompanha os painéis.

Stack: React 19 + **JavaScript** + Vite + CSS Modules + CSS Variables. Firebase (Auth, Firestore, Storage) a partir da Etapa D17. Hospedagem na Netlify. Repositório próprio, sem monorepo.

O app dos totens é outro repositório: `ccc-espaco-expositivo`.

## Comandos (PowerShell)

```powershell
npm install
npm run dev       # http://localhost:5174
npm run lint
npm test
npm run build
npm run preview   # http://localhost:4174
```

## Documentação

- `docs/DESIGN_SYSTEM_ADMIN.md` — fonte de verdade visual do Dashboard.
- `docs/DESIGN_SYSTEM_ESPACO_EXPOSITIVO.md` — Design System do totem (vale dentro da pré-visualização).
- `docs/referencias/` — capturas das telas e protótipos do Claude Design.
