"use client";

import { timeline } from "@/data/timeline";
import TimelineItem from "./TimelineItem";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Timeline() {
  return (
    <Container as="section" className="py-24">
      <SectionHeading
        title="The Big G Story"
        subtitle="From a backyard smoker to Edmonton's favourite jerky"
      />
      <div className="relative mx-auto max-w-4xl">
        {/* Center line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-charcoal-700 md:left-1/2 md:-translate-x-px" />
        <div className="space-y-12">
          {timeline.map((event, i) => (
            <TimelineItem key={event.year} event={event} index={i} />
          ))}
        </div>
      </div>
    </Container>
  );
}
