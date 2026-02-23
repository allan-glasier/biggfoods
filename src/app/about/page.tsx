import { createMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Timeline from "@/components/about/Timeline";
import FounderQuote from "@/components/about/FounderQuote";
import ValueCards from "@/components/about/ValueCards";

export const metadata = createMetadata({
  title: "Meet Big G",
  description:
    "The story behind Big G Foods — from a backyard hobby in 2012 to Edmonton's favourite artisan jerky vendor at the Old Strathcona Farmers' Market.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Meet Big G"
        subtitle="The story behind Edmonton's favourite jerky"
      />
      <Timeline />
      <FounderQuote />
      <ValueCards />
    </>
  );
}
