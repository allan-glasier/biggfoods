import FadeIn from "@/components/animations/FadeIn";
import Container from "@/components/ui/Container";
import TextureOverlay from "@/components/ui/TextureOverlay";

export default function FounderQuote() {
  return (
    <section className="relative bg-charcoal-900 py-20">
      <TextureOverlay variant="smoke" opacity={0.04} />
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <blockquote>
            <p className="font-display text-2xl leading-relaxed text-charcoal-100 sm:text-3xl lg:text-4xl">
              &ldquo;I don&apos;t make jerky to get rich. I make it because
              every batch is a challenge to be better than the last.&rdquo;
            </p>
            <footer className="mt-6">
              <span className="text-lg font-semibold text-amber">
                — Big G
              </span>
              <span className="ml-2 text-sm text-charcoal-500">
                Founder, Big G Foods
              </span>
            </footer>
          </blockquote>
        </FadeIn>
      </Container>
    </section>
  );
}
