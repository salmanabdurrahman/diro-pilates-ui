"use client";

import React from "react";

interface SkeletonListProps {
  count: number;
  height: number;
}

export function SkeletonList({ count, height }: SkeletonListProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ height, borderRadius: 16 }}
        />
      ))}
    </div>
  );
}
