"use client";

import { MapPin, Clock, Phone, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import TextureOverlay from "@/components/ui/TextureOverlay";
import FadeIn from "@/components/animations/FadeIn";
import { siteConfig } from "@/data/siteConfig";

export default function MarketLocationCard() {
  return (
    <section className="relative py-24 bg-charcoal-900">
      <TextureOverlay variant="wood" />

      <Container className="relative z-10">
        <SectionHeading title="Find Us at the Market" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Map embed */}
          <FadeIn>
            <div className="overflow-hidden rounded-xl border border-charcoal-700 h-full">
              <iframe
                title="Old Strathcona Farmers Market location"
                src="https://maps.google.com/maps?q=Old+Strathcona+Farmers+Market,+Edmonton,+AB&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full invert-[.9] hue-rotate-180"
              />
            </div>
          </FadeIn>

          {/* Market info */}
          <FadeIn delay={0.2}>
            <Card className="h-full flex flex-col">
              <div className="space-y-3 flex-1">
                <a
                  href="https://maps.google.com/?q=Old+Strathcona+Farmers+Market,+Edmonton,+AB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-lg bg-charcoal-800/50 p-4 transition-colors hover:bg-charcoal-800"
                >
                  <MapPin size={20} className="mt-0.5 shrink-0 text-amber" />
                  <div>
                    <p className="font-medium text-charcoal-100">
                      {siteConfig.marketName}
                    </p>
                    <p className="text-sm text-charcoal-400">
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.province}{" "}
                      {siteConfig.address.postalCode}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-lg bg-charcoal-800/50 p-4">
                  <Clock size={20} className="shrink-0 text-amber" />
                  <div>
                    <p className="font-medium text-charcoal-100">Market Hours</p>
                    <p className="text-sm text-charcoal-400 whitespace-pre-line">
                      {siteConfig.marketHours}
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-4 rounded-lg bg-charcoal-800/50 p-4 transition-colors hover:bg-charcoal-800"
                >
                  <Phone size={20} className="shrink-0 text-amber" />
                  <span className="font-medium text-charcoal-100">{siteConfig.phone}</span>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 rounded-lg bg-charcoal-800/50 p-4 transition-colors hover:bg-charcoal-800"
                >
                  <Mail size={20} className="shrink-0 text-amber" />
                  <span className="font-medium text-charcoal-100">{siteConfig.email}</span>
                </a>
              </div>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
