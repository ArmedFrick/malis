"use client";

import { useState, useMemo, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, RESTAURANT, type MenuItem } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { PageHeader } from "@/components/layout/page-header";
import { SegmentedOption } from "@/components/ui/field";
import { DishModal, AddedToast } from "@/components/menu/dish-modal";
import { useLang, dishName, dishAltName, dishDescription, categoryName } from "@/lib/i18n";

export default function MenuPage() {
  const router = useRouter();
  const params = useSearchParams();
  const categoryParam = params.get("category");
  const activeCategory = MENU_CATEGORIES.some((c) => c.slug === categoryParam) ? categoryParam! : "all";
  const selectedDish = MENU_ITEMS.find((i) => i.id === params.get("dish")) ?? null;

  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const { addItem, totalItems } = useCart();
  const { t, lang } = useLang();

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (value) next.set(key, value);
      else next.delete(key);
      const qs = next.toString();
      router.replace(qs ? `/menu?${qs}` : "/menu", { scroll: false });
    },
    [params, router]
  );

  const closeDish = useCallback(() => setParam("dish", null), [setParam]);
  const clearToast = useCallback(() => setToast(null), []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter(
      (i) =>
        (activeCategory === "all" || i.category === activeCategory) &&
        (!q ||
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.nameKh?.includes(q) ||
          i.descriptionKh?.includes(q))
    );
  }, [activeCategory, search]);

  const handleAdd = (dish: MenuItem, qty: number, notes: string) => {
    addItem(dish, qty, notes);
    closeDish();
    setToast(dishName(dish, lang));
  };

  return (
    <>
      <PageHeader eyebrow="Our Menu" title="Authentic Khmer Cuisine">
        {t("Browse dishes, choose what you'd like, and order for pickup or delivery — or scan the QR code at your table to order while dining in.")}
      </PageHeader>

      <div className="sticky top-[65px] z-30 border-b border-border bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-5 py-4 md:px-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label={t("Search dishes")}
              placeholder={t("Search dishes, e.g. amok")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory py-2.5 pl-11 pr-10 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label={t("Clear search")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-cream"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
            <SegmentedOption active={activeCategory === "all"} onClick={() => setParam("category", null)} className="shrink-0">
              All
            </SegmentedOption>
            {MENU_CATEGORIES.map((cat) => (
              <SegmentedOption
                key={cat.slug}
                active={activeCategory === cat.slug}
                onClick={() => setParam("category", cat.slug)}
                className="shrink-0"
              >
                {categoryName(cat.slug, lang)}
              </SegmentedOption>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-28 pt-8 md:px-6 md:pb-16">
        <p className="text-xs text-muted-foreground">
          {t(filteredItems.length === 1 ? "{n} dish" : "{n} dishes", { n: filteredItems.length })}
          {search && <> {t("matching “{q}”", { q: search })}</>}
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setParam("dish", item.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={dishName(item, lang)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest">
                    {t(item.badge)}
                  </span>
                )}
                {!item.available && (
                  <div className="absolute inset-0 flex items-center justify-center bg-forest/60">
                    <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-forest">
                      {t("Currently unavailable")}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-lg text-forest">{dishName(item, lang)}</h3>
                {dishAltName(item, lang) && <p className="mt-0.5 text-xs text-muted-foreground">{dishAltName(item, lang)}</p>}
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">{dishDescription(item, lang)}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-[11px] italic text-muted-foreground">{t(item.priceNote ?? "Price available in restaurant")}</span>
                  <span className="rounded-full border border-forest/15 px-3 py-1 text-[11px] font-semibold text-forest transition-colors group-hover:bg-forest group-hover:text-cream">
                    {t("View & add")}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-heading text-xl text-forest">{t("No dishes found")}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t("Try a different word or browse all categories.")}</p>
            <button
              onClick={() => {
                setSearch("");
                setParam("category", null);
              }}
              className="mt-5 text-sm font-medium text-gold-dark underline underline-offset-4"
            >
              {t("Show all dishes")}
            </button>
          </div>
        )}

        <p className="mx-auto mt-12 max-w-2xl text-center text-[11px] leading-relaxed text-muted-foreground">
          {t(RESTAURANT.menuNote)}
        </p>
      </div>

      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur-sm md:hidden">
          <Link
            href="/cart"
            className="flex items-center justify-between rounded-xl bg-forest px-5 py-3.5 text-cream"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-bold text-forest">
                {totalItems}
              </span>
              {t("View your order")}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {selectedDish && <DishModal key={selectedDish.id} dish={selectedDish} onClose={closeDish} onAdd={handleAdd} />}
      {toast && <AddedToast name={toast} onDone={clearToast} />}
    </>
  );
}
