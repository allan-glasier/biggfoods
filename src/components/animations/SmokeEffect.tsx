"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SmokeEffect() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            left: `${20 + i * 25}%`,
            bottom: "10%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            y: [0, -120 - i * 40, -240 - i * 60],
            x: [0, 30 * (i % 2 === 0 ? 1 : -1), 10 * (i % 2 === 0 ? -1 : 1)],
            opacity: [0.6, 0.3, 0],
            scale: [1, 1.5, 2],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: i * 3,
          }}
        />
      ))}
    </div>
  );
}
