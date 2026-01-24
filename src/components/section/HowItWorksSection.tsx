"use client";

import { steps } from "@/data/data";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="section"
      style={{ background: "white" }}
    >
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
            Easy Booking Process
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "var(--color-text-secondary)",
            }}
          >
            Just 3 simple steps
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          {steps.map((step) => (
            <div
              key={step.number}
              style={{
                textAlign: "center",
                maxWidth: 280,
                position: "relative",
              }}
            >
              {/* Step Number with Icon */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  background: "var(--color-primary)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  color: "white",
                }}
              >
                <step.icon size={24} />
              </div>

              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--color-text)",
                  marginBottom: 8,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
