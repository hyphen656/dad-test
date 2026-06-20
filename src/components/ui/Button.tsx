"use client";

import { ButtonHTMLAttributes } from "react";

type Variant = "ember" | "primary" | "secondary";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, React.CSSProperties> = {
  ember: { background: "var(--ember)", color: "var(--text-on-ember)", border: "1px solid transparent" },
  primary: { background: "var(--light)", color: "var(--graphite)", border: "1px solid transparent" },
  secondary: { background: "transparent", color: "var(--ink-2)", border: "1px solid var(--border-metal)" },
};

const sizeStyles: Record<Size, React.CSSProperties> = {
  sm: { height: "38px", fontSize: "11px", padding: "0 18px", letterSpacing: "0.14em" },
  md: { height: "46px", fontSize: "12px", padding: "0 22px", letterSpacing: "0.14em" },
  lg: { height: "54px", fontSize: "12px", padding: "0 28px", letterSpacing: "0.16em" },
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = "primary", size = "md", children, className = "", style, ...props }: ButtonProps) {
  const variantClass = `sol-btn sol-btn-${variant}`;
  return (
    <button
      {...props}
      className={`${variantClass} ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-label)",
        textTransform: "uppercase",
        fontWeight: 400,
        cursor: "pointer",
        whiteSpace: "nowrap",
        flexShrink: 0,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
    >
      {children}
    </button>
  );
}
