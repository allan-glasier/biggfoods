import FadeIn from "@/components/animations/FadeIn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <FadeIn
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <h2 className="text-3xl text-amber sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-charcoal-300 mx-auto">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-20 bg-burnt-orange ${align === "center" ? "mx-auto" : ""}`}
      />
    </FadeIn>
  );
}
