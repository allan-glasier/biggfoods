"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import StaggerChildren, {
  staggerItem,
} from "@/components/animations/StaggerChildren";
import { testimonials } from "@/data/testimonials";

export default function TestimonialSection() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading title="What People Are Sayin'" />

        <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={staggerItem}>
              <Card className="h-full">
                <Quote className="mb-4 h-8 w-8 text-amber opacity-60" />
                <p className="italic text-charcoal-200">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-semibold text-amber">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-charcoal-500">
                    {testimonial.location}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </StaggerChildren>
      </Container>
    </section>
  );
}
