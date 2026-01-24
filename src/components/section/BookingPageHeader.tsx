"use client";

import React from "react";

interface BookingPageHeaderProps {
  title: string;
  subtitle: string;
}

export function BookingPageHeader({ title, subtitle }: BookingPageHeaderProps) {
  return (
    <section className="bg-hero" style={{ paddingTop: 120, paddingBottom: 40 }}>
      <div className="container" style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: 700,
            color: "var(--color-text)",
            marginBottom: 12,
          }}
        >
          {title}
        </h1>
        <p style={{ fontSize: 18, color: "var(--color-text-secondary)" }}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}
