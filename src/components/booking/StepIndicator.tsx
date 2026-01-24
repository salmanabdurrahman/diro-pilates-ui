"use client";

import React from "react";
import {
  Check,
  Building,
  Calendar,
  Clock,
  User,
  LucideIcon,
} from "lucide-react";

type Step = 1 | 2 | 3 | 4;

interface StepConfig {
  num: number;
  label: string;
  icon: LucideIcon;
}

interface StepIndicatorProps {
  currentStep: Step;
}

const steps: StepConfig[] = [
  { num: 1, label: "Studio", icon: Building },
  { num: 2, label: "Date", icon: Calendar },
  { num: 3, label: "Time", icon: Clock },
  { num: 4, label: "Details", icon: User },
];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 8,
        marginBottom: 32,
      }}
    >
      {steps.map((step, index) => (
        <React.Fragment key={step.num}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 600,
                fontSize: 14,
                background:
                  currentStep >= step.num
                    ? "var(--color-primary)"
                    : "var(--color-bg-muted)",
                color:
                  currentStep >= step.num ? "white" : "var(--color-text-muted)",
                transition: "all 0.3s ease",
              }}
            >
              {currentStep > step.num ? (
                <Check size={18} />
              ) : (
                <step.icon size={18} />
              )}
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color:
                  currentStep >= step.num
                    ? "var(--color-text)"
                    : "var(--color-text-muted)",
              }}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              style={{
                flex: 1,
                maxWidth: 80,
                height: 2,
                background:
                  currentStep > step.num
                    ? "var(--color-primary)"
                    : "var(--color-bg-muted)",
                alignSelf: "center",
                marginTop: -24,
                transition: "all 0.3s ease",
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
