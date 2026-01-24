"use client";

import React from "react";

interface StepContentProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}

export function StepContent({ icon: Icon, title, children }: StepContentProps) {
  return (
    <div className="animate-fade-in-up">
      <h2
        style={{
          fontSize: 20,
          fontWeight: 600,
          color: "var(--color-text)",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Icon size={20} />
        {title}
      </h2>
      {children}
    </div>
  );
}
