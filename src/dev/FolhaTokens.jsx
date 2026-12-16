const CORES = [
  "surface-base",
  "surface-panel",
  "surface-sunken",
  "surface-hover",
  "ink",
  "ink-soft",
  "text-secondary",
  "text-muted",
  "accent",
  "on-ink",
  "line",
  "media-base",
  "media-text",
  "text-muted-on-tint",
  "accent-on-tint",
];
const TIPOS = [
  "page-title",
  "panel-title",
  "item-title",
  "section-title",
  "card-title",
  "lead-input",
  "input",
  "list-title",
  "body",
  "button",
  "small",
  "caption",
  "label",
];

export function FolhaTokens() {
  return (
    <main
      style={{
        padding: "var(--space-48) var(--space-56)",
        display: "grid",
        gap: "var(--space-48)",
      }}
    >
      <h1
        style={{ font: "var(--type-page-title)", textTransform: "uppercase" }}
      >
        Tokens
      </h1>
      <section>
        <h2
          style={{
            font: "var(--type-section-title)",
            textTransform: "uppercase",
          }}
        >
          Cores
        </h2>
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--space-16)",
            marginTop: "var(--space-16)",
          }}
        >
          {CORES.map((c) => (
            <li
              key={c}
              style={{
                display: "grid",
                gap: "var(--space-8)",
                font: "var(--type-caption)",
              }}
            >
              <span
                style={{
                  height: 56,
                  background: `var(--${c})`,
                  border: "1px solid var(--line)",
                }}
              />
              <code>--{c}</code>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2
          style={{
            font: "var(--type-section-title)",
            textTransform: "uppercase",
          }}
        >
          Tipografia
        </h2>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-16)",
            marginTop: "var(--space-16)",
          }}
        >
          {TIPOS.map((t) => (
            <li key={t} style={{ font: `var(--type-${t})` }}>
              {t} — Cubatão, entre a serra e o mar 14.03.2026
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
