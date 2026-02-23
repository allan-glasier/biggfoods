import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "amber" | "orange" | "red";
  className?: string;
}

const variants = {
  amber: "bg-amber/20 text-amber-light border-amber/30",
  orange: "bg-burnt-orange/20 text-burnt-orange-light border-burnt-orange/30",
  red: "bg-deep-red/20 text-deep-red-light border-deep-red/30",
};

export default function Badge({
  children,
  variant = "amber",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
