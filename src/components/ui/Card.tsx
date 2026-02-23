import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = true,
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-charcoal-800 bg-charcoal-900 p-6 ${
        hover
          ? "transition-all duration-300 hover:border-charcoal-600 hover:shadow-lg hover:shadow-amber/5"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
