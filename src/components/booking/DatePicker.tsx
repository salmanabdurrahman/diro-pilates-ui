"use client";

import React from "react";
import { format, addDays, startOfDay } from "date-fns";

interface DatePickerProps {
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
  daysToShow?: number;
}

export function DatePicker({
  selectedDate,
  onSelect,
  daysToShow = 14,
}: DatePickerProps) {
  const today = startOfDay(new Date());
  const dates = Array.from({ length: daysToShow }, (_, i) => addDays(today, i));

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
        gap: 12,
      }}
    >
      {dates.map((date) => {
        const isSelected =
          selectedDate &&
          format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
        const isToday =
          format(date, "yyyy-MM-dd") === format(today, "yyyy-MM-dd");

        return (
          <button
            key={date.toISOString()}
            onClick={() => onSelect(date)}
            style={{
              padding: "16px 12px",
              borderRadius: 12,
              border: isSelected
                ? "2px solid var(--color-primary)"
                : "1.5px solid var(--border-color)",
              background: isSelected ? "var(--color-primary)" : "white",
              color: isSelected ? "white" : "var(--color-text)",
              cursor: "pointer",
              transition: "all 0.2s ease",
              textAlign: "center",
              position: "relative",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 500, opacity: 0.8 }}>
              {format(date, "EEE")}
            </div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>
              {format(date, "d")}
            </div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>
              {format(date, "MMM")}
            </div>
            {isToday && !isSelected && (
              <div
                style={{
                  position: "absolute",
                  bottom: 4,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "var(--color-primary)",
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
