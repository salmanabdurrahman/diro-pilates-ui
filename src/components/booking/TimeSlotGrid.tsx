"use client";

import React from "react";
import { Clock } from "lucide-react";
import type { SlotStatus } from "@/lib/types";

interface TimeSlotGridProps {
  slots: SlotStatus[];
  selectedTime: string | null;
  onSelect: (time: string) => void;
  loading: boolean;
}

export function TimeSlotGrid({
  slots,
  selectedTime,
  onSelect,
  loading,
}: TimeSlotGridProps) {
  if (loading) {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
          gap: 12,
        }}
      >
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="skeleton"
            style={{ height: 56, borderRadius: 12 }}
          />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div
        style={{
          padding: 40,
          textAlign: "center",
          color: "var(--color-text-muted)",
        }}
      >
        No time slots available for this date.
      </div>
    );
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
        gap: 12,
      }}
    >
      {slots.map((slot) => {
        const isSelected = selectedTime === slot.time;
        const isBooked = slot.is_booked;

        return (
          <button
            key={slot.time}
            onClick={() => !isBooked && onSelect(slot.time)}
            disabled={isBooked}
            className={`time-slot ${isBooked ? "time-slot-booked" : ""} ${isSelected ? "time-slot-selected" : ""}`}
          >
            <Clock
              size={16}
              style={{
                marginRight: 6,
                display: "inline",
                verticalAlign: "middle",
              }}
            />
            {slot.time}
          </button>
        );
      })}
    </div>
  );
}
