import Link from "next/link";
import { Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  services: [
    { label: "Walk-in Closets", href: "/services/walk-in-closets" },
    { label: "Reach-in Closets", href: "/services/reach-in-closets" },
    { label: "Fitted Wardrobes", href: "/services/fitted-wardrobes" },
    { label: "Dressing Rooms", href: "/services/dressing-rooms" },
    { label: "Closet Organisation", href: "/services/closet-organisation" },
    { label: "Free Consultation", href: "/services/design-consultation" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ", href: "/#faq" },
  ],
};

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-brand-espresso text-brand-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-5">
              <div className="h-9 w-9 bg-brand-cream flex items-center justify-center">
                <span className="text-brand-espresso font-display font-bold text-sm">D</span>
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-brand-cream text-lg block">Design</span>
                <span className="font-body text-[10px] tracking-[0.2em] uppercase text-accent-clay">& Supply</span>
              </div>
            </Link>
            <p className="font-body text-sm text-brand-cream/55 leading-relaxed max-w-xs">
              Addis Ababa&apos;s premier custom closet studio. Walk-in closets, fitted wardrobes and dressing rooms built with precision and care.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-9 w-9 bg-brand-cream/10 hover:bg-accent-clay transition-colors duration-200 flex items-center justify-center"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-body font-semibold text-xs tracking-widest uppercase text-brand-cream/35 mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-sm text-brand-cream/65 hover:text-brand-cream transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-body font-semibold text-xs tracking-widest uppercase text-brand-cream/35 mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-sm text-brand-cream/65 hover:text-brand-cream transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body font-semibold text-xs tracking-widest uppercase text-brand-cream/35 mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:hello@designandsupply.com" className="flex items-center gap-3 font-body text-sm text-brand-cream/65 hover:text-brand-cream transition-colors">
                  <Mail className="h-4 w-4 text-accent-clay shrink-0" />
                  hello@designandsupply.com
                </a>
              </li>
              <li>
                <a href="tel:+251911123456" className="flex items-center gap-3 font-body text-sm text-brand-cream/65 hover:text-brand-cream transition-colors">
                  <Phone className="h-4 w-4 text-accent-clay shrink-0" />
                  +251 911 123 456
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 font-body text-sm text-brand-cream/65">
                  <MapPin className="h-4 w-4 text-accent-clay shrink-0 mt-0.5" />
                  Bole Road, Addis Ababa, Ethiopia
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/get-started">
                <Button variant="clay" size="sm" className="gap-2">
                  Book Consultation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-cream/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-body text-brand-cream/25">
            <p>© {new Date().getFullYear()} Design & Supply. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-brand-cream/50 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-brand-cream/50 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
