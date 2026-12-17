"use client";

import Image from "next/image";
import Link from "next/link";
import { QrCode, ShoppingBag, CalendarDays } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { PageHeader } from "@/components/layout/page-header";
import { Logo } from "@/components/brand/logo";
import { useLang } from "@/lib/i18n";

const FEATURES = [
  { icon: QrCode, title: "Order from the table", text: "Guests scan a QR code, browse in English or with Khmer names, and send dishes to the kitchen." },
  { icon: ShoppingBag, title: "Pickup & delivery", text: "Choose dishes ahead, pick a time to collect, or request delivery to an address in the city." },
  { icon: CalendarDays, title: "Reservations", text: "Request a table for lunch or dinner, and manage bookings from a simple account page." },
];

export default function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader eyebrow={RESTAURANT.fullName} title="About this Concept" />

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
            alt={t("Dining room (illustrative photo)")}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <Logo className="w-36" />
          <h2 className="mt-6 font-heading text-2xl text-forest md:text-3xl">{t(RESTAURANT.tagline)}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t(RESTAURANT.description)}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {t("This website is a student portfolio redesign exploring how a Cambodian fine-dining restaurant could offer digital ordering and reservations. It is not the restaurant's official site.")}
          </p>
          <Link
            href="/menu"
            className="mt-6 inline-flex rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light"
          >
            {t("Explore the Menu")}
          </Link>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-heading text-2xl text-forest md:text-3xl">{t("What the concept includes")}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15">
                  <f.icon className="h-5 w-5 text-gold-dark" />
                </div>
                <h3 className="mt-4 font-heading text-lg text-forest">{t(f.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(f.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-6 py-8 text-center text-[11px] text-muted-foreground">
        {t(RESTAURANT.disclaimer)} {t("Photos are illustrative stock images.")}
      </p>
    </>
  );
}
