import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import Card from "@/components/ui/Card";
import FadeIn from "@/components/animations/FadeIn";

export default function ContactInfo() {
  return (
    <FadeIn delay={0.2} className="w-full">
      <Card hover={false} className="h-full flex flex-col">
        <h3 className="font-display text-xl text-amber mb-6">Get in Touch</h3>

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

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href={siteConfig.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex items-center justify-center gap-2 rounded-lg border border-charcoal-700 bg-charcoal-800/50 px-4 py-3 text-sm font-medium text-charcoal-300 transition-colors hover:border-amber/40 hover:text-amber"
          >
            <Facebook size={20} />
            Facebook
          </a>
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center justify-center gap-2 rounded-lg border border-charcoal-700 bg-charcoal-800/50 px-4 py-3 text-sm font-medium text-charcoal-300 transition-colors hover:border-amber/40 hover:text-amber"
          >
            <Instagram size={20} />
            Instagram
          </a>
        </div>
      </Card>
    </FadeIn>
  );
}
