import { createMetadata } from "@/lib/metadata";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import MapEmbed from "@/components/contact/MapEmbed";

export const metadata = createMetadata({
  title: "Holla at G",
  description:
    "Get in touch with Big G Foods. Find us at the Old Strathcona Farmers' Market every Saturday, or send us a message.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Holla at G"
        subtitle="Got questions? Want to place a bulk order? Hit us up."
        compact
      />
      <Container as="section" className="pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex">
            <ContactForm />
          </div>
          <div className="flex">
            <ContactInfo />
          </div>
        </div>
        <div className="mt-8">
          <MapEmbed />
        </div>
      </Container>
    </>
  );
}
