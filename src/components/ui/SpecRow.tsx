interface SpecRowProps {
  label: string;
  value: string;
}

export function SpecRow({ label, value }: SpecRowProps) {
  return (
    <div
      className="sol-spec-row"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "14px 0",
        gap: "24px",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-label)",
          fontSize: "11px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          color: "var(--ink-2)",
          textAlign: "right",
        }}
      >
        {value}
      </span>
    </div>
  );
}
