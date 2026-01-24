"use client";

import React from "react";

interface EmptyStateProps {
  message: string;
}

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <div
      style={{
        padding: 40,
        textAlign: "center",
        color: "var(--color-text-muted)",
      }}
    >
      {message}
    </div>
  );
}
