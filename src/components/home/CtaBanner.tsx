"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TextureOverlay from "@/components/ui/TextureOverlay";
import FadeIn from "@/components/animations/FadeIn";

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-burnt-orange to-deep-red py-16">
      <TextureOverlay variant="smoke" />

      <Container className="relative z-10">
        <FadeIn className="text-center">
          <h2 className="font-display text-3xl text-white uppercase tracking-wider sm:text-4xl lg:text-5xl">
            Ready to Taste the Smoke?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
            From slow-smoked jerky to competition-style BBQ, every bite is
            crafted with passion. Come find out what the hype is about.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/menu" variant="outline" size="lg" className="border-white bg-white text-amber hover:bg-transparent hover:text-white">
              See the Menu
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:!text-amber"
            >
              Holla at G
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
