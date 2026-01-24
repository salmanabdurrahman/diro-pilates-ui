"use client";

import { Card } from "@/components/ui/Card";
import { features } from "@/data/data";

export function FeaturesSection() {
  return (
    <section className="section" style={{ background: "white" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              color: "var(--color-text)",
              marginBottom: 12,
            }}
          >
            Why Choose Diro Pilates?
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
            }}
          >
            The best pilates experience for you
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {features.map((feature) => (
            <Card key={feature.title} padding="lg">
              <div className="icon-wrapper" style={{ marginBottom: 20 }}>
                <feature.icon size={28} color="var(--color-primary)" />
              </div>
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "var(--color-text)",
                  marginBottom: 8,
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
