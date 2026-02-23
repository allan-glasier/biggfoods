"use client";

import { motion } from "framer-motion";
import { Flame, Heart, Users, Award } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import StaggerChildren, {
  staggerItem,
} from "@/components/animations/StaggerChildren";

const values = [
  {
    icon: Flame,
    title: "Handcrafted",
    description:
      "Every batch is made by hand in small quantities. No shortcuts, no mass production — just honest craft.",
  },
  {
    icon: Heart,
    title: "Made with Passion",
    description:
      "What started as a hobby became a calling. Every product is made with genuine love for the craft.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We're not just selling jerky — we're part of the Edmonton community. Every Saturday, rain or shine.",
  },
  {
    icon: Award,
    title: "Quality Over Everything",
    description:
      "Premium ingredients, real spices, no fillers. We'd rather make less and make it right.",
  },
];

export default function ValueCards() {
  return (
    <Container as="section" className="py-24">
      <SectionHeading title="What We Stand For" />
      <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value) => (
          <motion.div key={value.title} variants={staggerItem}>
            <Card className="text-center h-full">
              <value.icon className="mx-auto mb-4 text-amber" size={32} />
              <h3 className="font-display text-lg text-charcoal-100">
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-charcoal-400">
                {value.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </StaggerChildren>
    </Container>
  );
}
