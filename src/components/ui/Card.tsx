import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

export function Card({
  children,
  hover = true,
  padding = "md",
  className = "",
  style,
  ...props
}: CardProps) {
  const paddingStyles = {
    sm: "16px",
    md: "24px",
    lg: "32px",
  };

  return (
    <div
      className={`card ${className}`}
      style={{
        padding: paddingStyles[padding],
        transition: hover ? "all 0.2s ease" : "none",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
