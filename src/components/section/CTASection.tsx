"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div
          className="bg-cta"
          style={{
            borderRadius: 24,
            padding: "clamp(40px, 8vw, 64px)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(24px, 4vw, 36px)",
              fontWeight: 700,
              color: "white",
              marginBottom: 16,
            }}
          >
            Ready to Start Your Pilates Journey?
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "rgba(255, 255, 255, 0.9)",
              marginBottom: 32,
              maxWidth: 500,
              margin: "0 auto 32px",
            }}
          >
            Book your first session today and experience the difference.
          </p>
          <Link href="/booking">
            <Button
              style={{
                background: "white",
                color: "var(--color-primary)",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)",
              }}
              size="lg"
            >
              Book Your First Session
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
