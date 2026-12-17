"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Phone, QrCode, ShoppingBag, CalendarDays } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RESTAURANT, MENU_CATEGORIES, FEATURED_ITEMS } from "@/lib/constants";
import { Logo } from "@/components/brand/logo";
import { useLang, dishName, dishAltName, dishDescription, categoryName, categoryDescription } from "@/lib/i18n";

const WAYS = [
  { icon: QrCode, title: "Dine In", desc: "Scan the QR code at your table — try demo table 08", href: "/qr/8" },
  { icon: ShoppingBag, title: "Pickup & Delivery", desc: "Choose dishes now, collect or have them delivered", href: "/menu" },
  { icon: CalendarDays, title: "Reserve", desc: "Request a table for lunch or dinner", href: "/reservations" },
];

export default function HomePage() {
  const { t, lang } = useLang();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:py-32">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t("Phnom Penh · Cambodian Cuisine")}</p>
            <h1 className="mt-6 font-heading text-4xl leading-tight text-white sm:text-5xl md:text-6xl md:leading-[1.08]">
              {t("Authentic Cambodian")}
              <br />
              <span className="italic text-gold-light">{t("Fine Dining")}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/75">{t(RESTAURANT.description)}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className={cn(buttonVariants({ size: "lg" }), "h-12 bg-gold px-8 text-sm font-semibold tracking-wide text-forest hover:bg-gold-light")}
              >
                {t("Explore the Menu")} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/reservations"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 border-cream/30 bg-transparent px-8 text-sm tracking-wide text-cream hover:bg-cream/10 hover:text-cream"
                )}
              >
                {t("Reserve a Table")}
              </Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="relative flex aspect-square w-80 items-center justify-center rounded-full border border-gold/25 lg:w-96">
              <div className="absolute inset-4 rounded-full border border-gold/15" />
              <Logo tone="light" className="w-56 lg:w-64" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Ways to enjoy */}
      <section className="border-b border-border bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {WAYS.map((f) => (
            <Link key={f.title} href={f.href} className="group flex items-center gap-4 px-6 py-6 transition-colors hover:bg-cream">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15">
                <f.icon className="h-5 w-5 text-gold-dark" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-base text-forest">{t(f.title)}</h3>
                <p className="text-xs text-muted-foreground">{t(f.desc)}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-forest/30 transition-transform group-hover:translate-x-1 group-hover:text-gold-dark" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">{t("From the Menu")}</p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">{t("Khmer Classics")}</h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href={`/menu?dish=${item.id}`}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={dishName(item, lang)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">
                    {categoryName(item.category, lang)}
                  </p>
                  <h3 className="mt-1 font-heading text-lg text-forest">{dishName(item, lang)}</h3>
                  {dishAltName(item, lang) && <p className="mt-0.5 text-xs text-muted-foreground">{dishAltName(item, lang)}</p>}
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{dishDescription(item, lang)}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-forest px-8 text-sm tracking-wide text-forest hover:bg-forest hover:text-cream"
              )}
            >
              {t("View Full Menu")} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">{t("Explore")}</p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">{t("Browse by Course")}</h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/menu?category=${cat.slug}`} className="group relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={cat.image}
                    alt={categoryName(cat.slug, lang)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                    <div>
                      <h3 className="font-heading text-xl text-white">{categoryName(cat.slug, lang)}</h3>
                      <p className="mt-1 text-xs text-cream/75">{categoryDescription(cat.slug, lang)}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&h=750&fit=crop"
              alt="Plated dishes on a dining table"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">{t("Khmer Cuisine")}</p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">
              {t("A Celebration of Cambodian Flavours")}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {t("Khmer cooking balances fresh herbs, kroeung spice pastes, coconut, lime and Kampot pepper — from steamed amok to slow-simmered samlor and grilled street favourites.")}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {t("This concept imagines how a guest might explore that cuisine at Malis: browsing the menu, ordering from the table, or booking an evening in Phnom Penh.")}
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold-dark">
              {t("About this concept")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Hours */}
      <section className="bg-forest py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t("Visit")}</p>
            <h2 className="mt-3 font-heading text-3xl text-white md:text-4xl">{t("Hours & Location")}</h2>
            <ul className="mt-10 space-y-4">
              {RESTAURANT.hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between gap-4 border-b border-cream/10 pb-4">
                  <span className="flex items-center gap-3 text-sm font-medium text-cream/85">
                    <Clock className="h-4 w-4 text-gold/70" />
                    {t(h.day)}
                  </span>
                  <span className="text-right text-sm text-cream/60">{t(h.time)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
                <div>
                  <h4 className="text-sm font-medium text-cream/85">{t("Address")}</h4>
                  <p className="mt-0.5 text-sm text-cream/60">{t(RESTAURANT.address)}</p>
                </div>
              </div>
              <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="group flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" />
                <div>
                  <h4 className="text-sm font-medium text-cream/85">{t("Phone")}</h4>
                  <p className="mt-0.5 text-sm text-cream/60 group-hover:text-gold">{RESTAURANT.phone}</p>
                </div>
              </a>
            </div>
            <p className="mt-6 text-[11px] leading-relaxed text-cream/40">{t(RESTAURANT.detailsNote)}</p>
            <Link
              href="/reservations"
              className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 w-fit bg-gold px-8 text-sm font-semibold tracking-wide text-forest hover:bg-gold-light")}
            >
              {t("Reserve a Table")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
