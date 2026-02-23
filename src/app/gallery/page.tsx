import { createMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import Container from "@/components/ui/Container";

export const metadata = createMetadata({
  title: "Gallery",
  description:
    "Photos from Big G Foods — our products, the smokehouse process, and Saturday mornings at the Old Strathcona Farmers' Market.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A look behind the smoke"
      />
      <Container as="section" className="py-16">
        <PhotoGrid />
      </Container>
    </>
  );
}
