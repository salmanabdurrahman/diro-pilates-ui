import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div style={{ marginBottom: 16, width: "100%" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            display: "block",
            marginBottom: 8,
            fontWeight: 500,
            fontSize: 14,
            color: "var(--color-text)",
          }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`input-field ${className}`}
        style={{
          borderColor: error ? "var(--color-accent-error)" : undefined,
          width: "100%",
        }}
        {...props}
      />
      {error && (
        <p
          style={{
            marginTop: 6,
            fontSize: 13,
            color: "var(--color-accent-error)",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}
