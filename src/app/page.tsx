import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Phone, Star, Utensils, CalendarDays } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RESTAURANT, MENU_CATEGORIES, FEATURED_ITEMS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop"
            alt="Malis Restaurant interior"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              {RESTAURANT.fullName} · Phnom Penh
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-tight text-white md:text-6xl md:leading-[1.1]">
              Authentic Cambodian
              <br />
              Fine Dining
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/70">
              {RESTAURANT.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-gold text-forest font-semibold hover:bg-gold-dark text-sm px-8 tracking-wide"
                )}
              >
                Explore Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/reservations"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-cream/20 text-cream hover:bg-cream/10 text-sm px-8 tracking-wide"
                )}
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Order Strip */}
      <section className="border-b border-border bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            { icon: Utensils, title: "Dine In", desc: "Scan QR at your table", href: "/qr/8" },
            { icon: Clock, title: "Pickup", desc: "Ready when you arrive", href: "/menu" },
            { icon: CalendarDays, title: "Reserve", desc: "Book your table", href: "/reservations" },
          ].map((f) => (
            <Link key={f.title} href={f.href} className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-cream">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <f.icon className="h-5 w-5 text-gold" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-forest">{f.title}</h3>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Our Favorites
            </p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">
              Signature Dishes
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href={`/menu?dish=${item.id}`}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {MENU_CATEGORIES.find(c => c.slug === item.category)?.name}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-forest">
                    {item.name}
                  </h3>
                  {item.nameKh && (
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.nameKh}</p>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-forest text-forest hover:bg-forest hover:text-cream text-sm tracking-wide"
              )}
            >
              View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Explore
            </p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">
              Our Menu
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/menu?category=${cat.slug}`}
                className="group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="font-heading text-xl text-white">{cat.name}</h3>
                    <p className="mt-1 text-xs text-cream/70">{cat.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
              alt="Chef preparing Cambodian cuisine"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Our Story
            </p>
            <h2 className="mt-3 font-heading text-3xl text-forest md:text-4xl">
              A Celebration of
              <br />
              Khmer Cuisine
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Malis is dedicated to preserving and elevating Cambodia&apos;s culinary
              traditions. Our kitchen draws on recipes passed down through
              generations, using the finest local ingredients and traditional
              cooking techniques.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Located on Norodom Boulevard in the heart of Phnom Penh, Malis
              offers an atmosphere where heritage meets contemporary elegance —
              a place where every meal tells the story of Cambodia.
            </p>
            <div className="mt-8 flex items-center gap-8">
              <div>
                <p className="font-heading text-3xl text-gold">20+</p>
                <p className="mt-1 text-xs text-muted-foreground">Years</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-heading text-3xl text-gold">50+</p>
                <p className="mt-1 text-xs text-muted-foreground">Dishes</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="flex items-center gap-1">
                <p className="font-heading text-3xl text-gold">4.8</p>
                <Star className="h-4 w-4 fill-gold text-gold" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours */}
      <section className="bg-forest py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Visit Us
            </p>
            <h2 className="mt-3 font-heading text-3xl text-white md:text-4xl">
              Hours &amp; Location
            </h2>
            <ul className="mt-10 space-y-4">
              {RESTAURANT.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between border-b border-cream/10 pb-4"
                >
                  <span className="text-sm font-medium text-cream/80">{h.day}</span>
                  <span className="text-sm text-cream/50">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                <div>
                  <h4 className="text-sm font-medium text-cream/80">Address</h4>
                  <p className="mt-0.5 text-sm text-cream/50">{RESTAURANT.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold/60" />
                <div>
                  <h4 className="text-sm font-medium text-cream/80">Phone</h4>
                  <p className="mt-0.5 text-sm text-cream/50">{RESTAURANT.phone}</p>
                </div>
              </div>
            </div>
            <Link
              href="/reservations"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-10 w-fit bg-gold text-forest font-semibold hover:bg-gold-dark text-sm tracking-wide"
              )}
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-heading text-3xl text-forest md:text-4xl">
            Ready to Experience Malis?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Browse our menu, place an order for pickup, or reserve your table
            for an unforgettable Cambodian dining experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-gold text-forest font-semibold hover:bg-gold-dark text-sm px-8 tracking-wide"
              )}
            >
              View Menu
            </Link>
            <Link
              href="/reservations"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-forest text-forest hover:bg-forest hover:text-cream text-sm px-8 tracking-wide"
              )}
            >
              Book a Table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
