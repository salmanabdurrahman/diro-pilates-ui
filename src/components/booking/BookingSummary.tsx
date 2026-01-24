"use client";

import React from "react";
import { format } from "date-fns";
import { Card } from "../ui/Card";
import type { Court, BookingFormData } from "@/lib/types";

interface BookingSummaryProps {
  court: Court | null;
  date: Date | null;
  time: string | null;
  formData: BookingFormData;
}

export function BookingSummary({
  court,
  date,
  time,
  formData,
}: BookingSummaryProps) {
  return (
    <Card padding="lg" hover={false}>
      <h3
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: "var(--color-text)",
          marginBottom: 24,
        }}
      >
        Booking Summary
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Studio */}
        <SummaryItem
          label="Studio"
          value={court?.name}
          placeholder="Not selected"
        />

        {/* Date */}
        <SummaryItem
          label="Date"
          value={date ? format(date, "EEEE, d MMMM yyyy") : null}
          placeholder="Not selected"
        />

        {/* Time */}
        <SummaryItem
          label="Time"
          value={time ? `${time} WIB` : null}
          placeholder="Not selected"
        />

        {/* Name (if filled) */}
        {formData.name && <SummaryItem label="Name" value={formData.name} />}

        {/* Email (if filled) */}
        {formData.email && <SummaryItem label="Email" value={formData.email} />}
      </div>
    </Card>
  );
}

interface SummaryItemProps {
  label: string;
  value: string | null | undefined;
  placeholder?: string;
}

function SummaryItem({ label, value, placeholder = "" }: SummaryItemProps) {
  const hasValue = Boolean(value);

  return (
    <div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "var(--color-text-muted)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          padding: 12,
          background: "var(--color-bg-soft)",
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 500,
          color: hasValue ? "var(--color-text)" : "var(--color-text-muted)",
        }}
      >
        {value || placeholder}
      </div>
    </div>
  );
}
