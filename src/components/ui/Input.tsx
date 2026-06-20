"use client";

import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ label, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        htmlFor={inputId}
        style={{
          fontFamily: "var(--font-label)",
          fontSize: "10px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
        }}
      >
        {label}
      </label>
      <input
        id={inputId}
        {...props}
        style={{
          width: "100%",
          height: "46px",
          padding: "0 14px",
          background: "var(--surface)",
          border: "1px solid var(--border-hairline)",
          borderRadius: "var(--radius-md)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-body)",
          fontSize: "14px",
          outline: "none",
          transition: "border-color var(--dur-fast) var(--ease-standard)",
          ...props.style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--silver)";
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--border-hairline)";
          props.onBlur?.(e);
        }}
      />
    </div>
  );
}
