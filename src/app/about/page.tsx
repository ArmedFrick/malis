import Image from "next/image";
import Link from "next/link";
import { RESTAURANT } from "@/lib/constants";

const VALUES = [
  { title: "Khmer Heritage", text: "Recipes rooted in Cambodia's royal and home-cooking traditions." },
  { title: "Local Ingredients", text: "A focus on produce, herbs and spices from Cambodian farms and markets." },
  { title: "Warm Hospitality", text: "A welcoming setting for family meals, celebrations and guests from abroad." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{RESTAURANT.fullName}</p>
          <h1 className="mt-2 font-heading text-3xl text-white md:text-4xl">Our Story</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
            alt="Restaurant dining room"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Cambodian Cuisine</p>
          <h2 className="mt-3 font-heading text-2xl text-forest md:text-3xl">{RESTAURANT.tagline}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{RESTAURANT.description}</p>
          <Link
            href="/menu"
            className="mt-6 inline-flex rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light"
          >
            Explore the Menu
          </Link>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-heading text-lg text-forest">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-6 py-8 text-center text-[10px] text-muted-foreground">
        {RESTAURANT.disclaimer}
      </p>
    </>
  );
}
