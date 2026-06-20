interface BadgeProps {
  children: React.ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: "24px",
        padding: "0 10px",
        borderRadius: "var(--radius-sm)",
        border: "1px solid var(--border-metal)",
        fontFamily: "var(--font-label)",
        fontSize: "10px",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "var(--ink-2)",
        background: "transparent",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}
