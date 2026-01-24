"use client";

import React from "react";
import { Check, Dumbbell, Users } from "lucide-react";
import { Badge } from "../ui/Badge";
import type { Court } from "@/lib/types";

interface StudioCardProps {
  court: Court;
  selected: boolean;
  onClick: () => void;
}

export function StudioCard({ court, selected, onClick }: StudioCardProps) {
  const isPrivate = court.description.toLowerCase().includes("private");
  const StudioIcon = isPrivate ? Dumbbell : Users;

  return (
    <div
      onClick={onClick}
      style={{
        padding: 20,
        borderRadius: 16,
        border: selected
          ? "2px solid var(--color-primary)"
          : "1px solid var(--border-color)",
        background: selected ? "#F0F7FF" : "white",
        cursor: "pointer",
        transition: "all 0.2s ease",
        boxShadow: selected ? "var(--shadow-md)" : "var(--shadow-sm)",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        <div className="icon-wrapper-sm">
          <StudioIcon size={24} color="var(--color-primary)" />
        </div>
        <div style={{ flex: 1 }}>
          <h3
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: "var(--color-text)",
              marginBottom: 4,
            }}
          >
            {court.name}
          </h3>
          <p
            style={{
              fontSize: 14,
              color: "var(--color-text-secondary)",
              marginBottom: 8,
            }}
          >
            {court.description}
          </p>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Badge>{court.slots?.length || 0} slots</Badge>
            {court.slots && court.slots.length > 0 && (
              <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
                {court.slots[0].start_time} -{" "}
                {court.slots[court.slots.length - 1].end_time}
              </span>
            )}
          </div>
        </div>
        {selected && (
          <div
            style={{
              width: 24,
              height: 24,
              background: "var(--color-primary)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Check size={14} color="white" />
          </div>
        )}
      </div>
    </div>
  );
}
