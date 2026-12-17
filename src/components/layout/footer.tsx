"use client";

import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { Logo } from "@/components/brand/logo";
import { useLang } from "@/lib/i18n";

const LINKS = [
  { href: "/menu", label: "Our Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/order/tracking", label: "Track an Order" },
  { href: "/account", label: "My Account" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" className="w-40" />
            <p className="mt-6 text-sm leading-relaxed text-cream/60">{t("Authentic Cambodian Fine Dining, Phnom Penh.")}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">{t("Explore")}</h4>
            <ul className="mt-4 space-y-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream/60 transition-colors hover:text-gold">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">{t("Opening Hours")}</h4>
            <ul className="mt-4 space-y-3">
              {RESTAURANT.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-2 text-sm text-cream/60">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                  <span>
                    <strong className="font-medium text-cream/80">{t(h.day)}</strong>
                    <br />
                    {t(h.time)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">{t("Visit")}</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2 text-sm text-cream/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                {t(RESTAURANT.address)}
              </li>
              <li>
                <a
                  href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold/60" />
                  {RESTAURANT.phone}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-cream/40">{t(RESTAURANT.detailsNote)}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-8 text-center">
          <p className="text-xs text-cream/40">&copy; 2026 {t("Malis Restaurant concept")}</p>
          <p className="mt-2 text-[11px] text-cream/40">{t(RESTAURANT.disclaimer)}</p>
        </div>
      </div>
    </footer>
  );
}
