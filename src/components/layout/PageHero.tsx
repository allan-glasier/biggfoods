import TextureOverlay from "@/components/ui/TextureOverlay";
import FadeIn from "@/components/animations/FadeIn";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
}

export default function PageHero({ title, subtitle, compact }: PageHeroProps) {
  return (
    <section className={`relative flex items-center justify-center overflow-hidden bg-charcoal-900 ${compact ? "min-h-[25vh]" : "min-h-[40vh]"}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-charcoal-900 to-charcoal-950" />
      <TextureOverlay variant="smoke" opacity={0.05} />
      <FadeIn className="relative z-10 px-4 text-center">
        <h1 className="text-4xl text-amber sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl text-lg text-charcoal-300">
            {subtitle}
          </p>
        )}
      </FadeIn>
    </section>
  );
}
