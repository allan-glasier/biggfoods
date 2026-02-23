interface TextureOverlayProps {
  variant?: "wood" | "smoke" | "grain";
  opacity?: number;
  className?: string;
}

export default function TextureOverlay({
  variant = "grain",
  opacity = 0.03,
  className = "",
}: TextureOverlayProps) {
  const patterns = {
    wood: `repeating-linear-gradient(
      90deg,
      transparent,
      transparent 2px,
      rgba(139, 90, 43, ${opacity}) 2px,
      rgba(139, 90, 43, ${opacity}) 4px
    )`,
    smoke: `radial-gradient(ellipse at 50% 0%, rgba(255,255,255,${opacity * 2}) 0%, transparent 60%)`,
    grain: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${opacity}'/%3E%3C/svg%3E")`,
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ backgroundImage: patterns[variant] }}
      aria-hidden="true"
    />
  );
}
