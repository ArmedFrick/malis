import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-heading text-2xl tracking-wide text-white">
              {RESTAURANT.name}
            </h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
              Restaurant
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              {RESTAURANT.description.slice(0, 140)}...
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/menu", label: "Our Menu" },
                { href: "/reservations", label: "Reservations" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/qr/8", label: "QR Ordering" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Opening Hours
            </h4>
            <ul className="mt-4 space-y-3">
              {RESTAURANT.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2 text-sm text-cream/60">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                  <span>
                    <strong className="text-cream/80">{h.day}</strong>
                    <br />
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2 text-sm text-cream/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                {RESTAURANT.address}
              </li>
              <li className="flex items-center gap-2 text-sm text-cream/60">
                <Phone className="h-4 w-4 shrink-0 text-gold/60" />
                {RESTAURANT.phone}
              </li>
              <li className="flex items-center gap-2 text-sm text-cream/60">
                <Mail className="h-4 w-4 shrink-0 text-gold/60" />
                {RESTAURANT.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-8">
          <p className="text-center text-xs text-cream/40">
            &copy; 2026 {RESTAURANT.fullName}. All rights reserved.
          </p>
          <p className="mt-2 text-center text-[10px] text-cream/30">
            {RESTAURANT.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
