"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";
import StaggerChildren, {
  staggerItem,
} from "@/components/animations/StaggerChildren";
import LightboxModal from "./LightboxModal";

export default function PhotoGrid() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <StaggerChildren className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {galleryImages.map((image, i) => (
          <motion.div
            key={image.id}
            variants={staggerItem}
            className="mb-4 break-inside-avoid"
          >
            <button
              onClick={() => openLightbox(i)}
              className="group relative w-full overflow-hidden rounded-xl border border-charcoal-800 transition-all duration-300 hover:border-charcoal-600"
            >
              {/* Placeholder for actual images */}
              <div
                className="flex items-center justify-center bg-charcoal-800 p-8 text-charcoal-400 transition-all duration-300 group-hover:brightness-110"
                style={{
                  aspectRatio: `${image.width}/${image.height}`,
                }}
              >
                <span className="text-center text-sm">{image.alt}</span>
              </div>
              <div className="absolute inset-0 bg-charcoal-950/0 transition-all duration-300 group-hover:bg-charcoal-950/20" />
            </button>
          </motion.div>
        ))}
      </StaggerChildren>

      <LightboxModal
        images={galleryImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={goToPrev}
        onNext={goToNext}
      />
    </>
  );
}
