"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TextureOverlay from "@/components/ui/TextureOverlay";
import SmokeEffect from "@/components/animations/SmokeEffect";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal-950 pt-20">
      {/* Background image */}
      <Image
        src="/images/hero-grill.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/60 to-charcoal-950" />
      <div className="absolute inset-0 bg-charcoal-950/40" />

      <SmokeEffect />
      <TextureOverlay variant="grain" opacity={0.04} />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center"
        >
          <h1 className="font-display text-5xl text-amber uppercase tracking-wider sm:text-7xl lg:text-8xl drop-shadow-lg">
            Big G Foods
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-6 max-w-xl text-xl text-charcoal-100 sm:text-2xl drop-shadow-md"
          >
            Premium Artisan Jerky &amp; BBQ
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mt-4 text-sm tracking-widest text-charcoal-300 uppercase drop-shadow-md"
          >
            Since 2012 — Edmonton, AB
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="/menu" variant="primary" size="lg">
              See the Menu
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Find Us
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
