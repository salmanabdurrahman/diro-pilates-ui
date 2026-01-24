import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  const variantClass =
    variant === "default" ? "badge" : `badge badge-${variant}`;

  return <span className={variantClass}>{children}</span>;
}
