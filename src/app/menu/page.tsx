import { createMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import ProductGrid from "@/components/menu/ProductGrid";
import Container from "@/components/ui/Container";

export const metadata = createMetadata({
  title: "The Menu",
  description:
    "Explore Big G Foods' full lineup — beef jerky, pork jerky, bier sticks, BBQ sauces and rubs. Handcrafted in Edmonton, AB.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <PageHero
        title="The Menu"
        subtitle="Handcrafted jerky, sauces, rubs & more — all made in Edmonton"
      />
      <Container as="section" className="py-16">
        <ProductGrid />
      </Container>
    </>
  );
}
