"use client";

import Link from "next/link";
import { Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { stats } from "@/data/data";

export function HeroSection() {
  return (
    <section
      className="bg-hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: 100,
        paddingBottom: 80,
      }}
    >
      <div className="container" style={{ textAlign: "center" }}>
        {/* Badge */}
        <div className="animate-fade-in-up" style={{ marginBottom: 24 }}>
          <Badge>
            <Award size={14} style={{ marginRight: 6 }} />
            #1 Pilates Studio in Jakarta
          </Badge>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-in-up"
          style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 800,
            color: "var(--color-text)",
            marginBottom: 16,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Transform Your Body,
          <br />
          <span style={{ color: "var(--color-primary)" }}>
            Elevate Your Mind
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up"
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "var(--color-text-secondary)",
            maxWidth: 600,
            margin: "0 auto 32px",
            lineHeight: 1.6,
          }}
        >
          Premium pilates studio with certified instructors and world-class
          Reformer equipment. Start your wellness journey today.
        </p>

        {/* CTA Button */}
        <div className="animate-fade-in-up" style={{ marginBottom: 48 }}>
          <Link href="/booking">
            <Button size="lg">
              Book Your Session
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-in-up"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 48,
            flexWrap: "wrap",
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <stat.icon size={24} color="var(--color-primary)" />
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: "var(--color-text)",
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--color-text-muted)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
