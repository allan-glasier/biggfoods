import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/data/siteConfig";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-charcoal-800 bg-charcoal-950">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-2xl text-amber uppercase tracking-wider"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm text-charcoal-400">
              {siteConfig.tagline}
            </p>
            <p className="mt-1 text-sm text-charcoal-500">
              Since {siteConfig.foundedYear}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg text-charcoal-200 mb-4">
              Navigate
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-charcoal-400 transition-colors hover:text-amber"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg text-charcoal-200 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-charcoal-400">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber" />
                <span>
                  {siteConfig.marketName}
                  <br />
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.province}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 text-sm text-charcoal-400 transition-colors hover:text-amber"
                >
                  <Phone size={16} className="text-amber" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-charcoal-400 transition-colors hover:text-amber"
                >
                  <Mail size={16} className="text-amber" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social + Hours */}
          <div>
            <h3 className="font-display text-lg text-charcoal-200 mb-4">
              Market Hours
            </h3>
            <p className="text-sm text-charcoal-400 whitespace-pre-line">{siteConfig.marketHours}</p>
            <div className="mt-4 flex gap-4">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-charcoal-400 transition-colors hover:text-amber"
              >
                <Facebook size={20} />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-charcoal-400 transition-colors hover:text-amber"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-charcoal-800 pt-8 sm:flex-row">
          <p className="text-xs text-charcoal-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-charcoal-500">
            Made with fire in Edmonton, AB
          </p>
        </div>
      </Container>
    </footer>
  );
}
