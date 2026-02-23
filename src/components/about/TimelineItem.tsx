"use client";

import { motion } from "framer-motion";
import { TimelineEvent } from "@/types";

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export default function TimelineItem({ event, index }: TimelineItemProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`relative pl-12 md:pl-0 ${
        isEven ? "md:pr-[calc(50%+2rem)] md:text-right" : "md:pl-[calc(50%+2rem)]"
      }`}
    >
      {/* Dot on the line */}
      <div
        className={`absolute left-3 top-1 h-3 w-3 rounded-full bg-amber md:left-1/2 md:-translate-x-1/2`}
      />
      <div className="rounded-xl border border-charcoal-800 bg-charcoal-900 p-6">
        <span className="font-display text-3xl text-burnt-orange">
          {event.year}
        </span>
        <h3 className="mt-2 font-display text-xl text-charcoal-100">
          {event.title}
        </h3>
        <p className="mt-2 text-sm text-charcoal-400">{event.description}</p>
      </div>
    </motion.div>
  );
}
