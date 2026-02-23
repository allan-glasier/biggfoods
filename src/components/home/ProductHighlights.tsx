"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import StaggerChildren, {
  staggerItem,
} from "@/components/animations/StaggerChildren";
import { products } from "@/data/products";

export default function ProductHighlights() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          title="What We're Smokin'"
          subtitle="Handcrafted in small batches, big on flavour"
        />

        <StaggerChildren className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={staggerItem}
              className="group"
            >
              <div className="flex aspect-square items-center justify-center rounded-lg bg-charcoal-800 transition-colors duration-300 group-hover:bg-charcoal-700">
                <span className="px-4 text-center font-display text-lg text-charcoal-400 uppercase">
                  {product.name}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl text-charcoal-100">
                {product.name}
              </h3>
              <p className="mt-2 text-sm text-charcoal-400">
                {product.description}
              </p>
            </motion.div>
          ))}
        </StaggerChildren>

        <div className="mt-12 text-center">
          <Button href="/menu" variant="secondary" size="lg">
            See Full Menu
          </Button>
        </div>
      </Container>
    </section>
  );
}
