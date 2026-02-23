import HeroSection from "@/components/home/HeroSection";
import ProductHighlights from "@/components/home/ProductHighlights";
import MarketLocationCard from "@/components/home/MarketLocationCard";
import TestimonialSection from "@/components/home/TestimonialSection";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductHighlights />
      <MarketLocationCard />
      <TestimonialSection />
      <CtaBanner />
    </>
  );
}
