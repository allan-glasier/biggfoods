"use client";

import FlameFlicker from "@/components/animations/FlameFlicker";

interface HeatIndicatorProps {
  level: number;
}

export default function HeatIndicator({ level }: HeatIndicatorProps) {
  if (level === 0) return null;

  return (
    <div
      className="flex flex-row gap-0.5"
      aria-label={`Heat level: ${level} out of 5`}
    >
      {Array.from({ length: level }, (_, i) => (
        <FlameFlicker key={i} size={16} />
      ))}
    </div>
  );
}
