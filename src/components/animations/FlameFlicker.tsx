"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Flame } from "lucide-react";

interface FlameFlickerProps {
  size?: number;
  className?: string;
}

export default function FlameFlicker({
  size = 16,
  className = "",
}: FlameFlickerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <Flame size={size} className={`text-burnt-orange ${className}`} />;
  }

  return (
    <motion.span
      className={`inline-flex ${className}`}
      animate={{
        scale: [1, 1.15, 1, 1.1, 1],
        opacity: [1, 0.8, 1, 0.9, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <Flame size={size} className="text-burnt-orange" />
    </motion.span>
  );
}
