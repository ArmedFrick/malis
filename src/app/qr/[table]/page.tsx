"use client";

import { useEffect, useState, useMemo, useCallback, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, ArrowRight, Languages, Plus, QrCode } from "lucide-react";
import { RESTAURANT, MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { Logo } from "@/components/brand/logo";
import { SegmentedOption } from "@/components/ui/field";
import { DishModal, AddedToast } from "@/components/menu/dish-modal";

const TABLE_COUNT = 12;

export default function QROrderPage({ params }: { params: Promise<{ table: string }> }) {
  const { table } = use(params);
  const tableNo = /^\d{1,2}$/.test(table) && +table >= 1 && +table <= TABLE_COUNT ? String(+table) : null;

  const { addItem, totalItems, setOrderType, setTableNumber } = useCart();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [khmer, setKhmer] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!tableNo) return;
    setOrderType("dine-in");
    setTableNumber(tableNo);
  }, [tableNo, setOrderType, setTableNumber]);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter(
      (i) =>
        i.available &&
        (activeCategory === "all" || i.category === activeCategory) &&
        (!q || i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.nameKh?.includes(q))
    );
  }, [activeCategory, search]);

  const closeDish = useCallback(() => setSelectedDish(null), []);
  const clearToast = useCallback(() => setToast(null), []);

  if (!tableNo) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-forest px-6 text-center">
        <Logo tone="light" className="w-36" />
        <div className="mt-10 rounded-2xl bg-white/5 p-6 ring-1 ring-cream/10">
          <QrCode className="mx-auto h-8 w-8 text-gold" />
          <h1 className="mt-4 font-heading text-2xl text-white">This table code isn&apos;t valid</h1>
          <p className="mt-2 text-sm text-cream/70">Please scan the QR code on your table again, or ask a member of staff.</p>
          <Link href="/menu" className="mt-6 inline-block text-sm font-semibold text-gold underline underline-offset-4">
            View the menu instead
          </Link>
        </div>
      </div>
    );
  }

  const label = tableNo.padStart(2, "0");

  return (
    <div className="min-h-dvh bg-ivory">
      <header className="bg-forest px-5 pb-5 pt-5">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" aria-label="Malis home" className="flex items-center gap-3">
            <Logo variant="emblem" tone="light" className="w-10" priority />
            <span className="leading-none">
              <span className="block font-heading text-lg tracking-[0.18em] text-white">MALIS</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.35em] text-gold">Restaurant</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setKhmer(!khmer)}
              aria-pressed={khmer}
              className="flex items-center gap-1.5 rounded-full border border-cream/20 px-3 py-1.5 text-[11px] font-medium text-cream transition-colors hover:bg-cream/10"
            >
              <Languages className="h-3.5 w-3.5" />
              {khmer ? "ខ្មែរ names on" : "Show ខ្មែរ"}
            </button>
            <Link href="/cart" aria-label={`Your order, ${totalItems} items`} className="relative rounded-full p-2 text-cream hover:bg-cream/10">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-forest">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-5 flex max-w-3xl items-center justify-between rounded-xl bg-cream/10 px-4 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-cream/60">Dining in at</p>
            <p className="font-heading text-2xl text-white">Table {label}</p>
          </div>
          <p className="max-w-[45%] text-right text-[11px] leading-snug text-cream/60">
            Order here — dishes are brought to your table.
          </p>
        </div>

        <div className="relative mx-auto mt-4 max-w-3xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/50" />
          <input
            type="search"
            aria-label="Search dishes"
            placeholder="Search dishes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl bg-cream/10 py-2.5 pl-10 pr-4 text-sm text-cream placeholder:text-cream/50 focus:bg-cream/15 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
      </header>

      <div className="sticky top-0 z-30 border-b border-border bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
          <SegmentedOption active={activeCategory === "all"} onClick={() => setActiveCategory("all")} className="shrink-0">
            All
          </SegmentedOption>
          {MENU_CATEGORIES.map((cat) => (
            <SegmentedOption key={cat.slug} active={activeCategory === cat.slug} onClick={() => setActiveCategory(cat.slug)} className="shrink-0">
              {cat.name}
            </SegmentedOption>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-3xl space-y-3 px-5 pb-32 pt-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedDish(item)}
            className="flex w-full gap-4 rounded-2xl border border-border bg-white p-3 text-left shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
              <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col py-0.5">
              {item.badge && <span className="text-[9px] font-semibold uppercase tracking-wider text-gold-dark">{item.badge}</span>}
              <h3 className="font-heading text-base text-forest">{khmer && item.nameKh ? item.nameKh : item.name}</h3>
              {khmer && item.nameKh && <p className="text-[11px] text-muted-foreground">{item.name}</p>}
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">{item.description}</p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-[10px] italic text-muted-foreground">{item.priceNote}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest text-cream" aria-hidden>
                  <Plus className="h-4 w-4" />
                </span>
              </div>
            </div>
          </button>
        ))}
        {items.length === 0 && <p className="py-16 text-center text-sm text-muted-foreground">No dishes match your search.</p>}

        <p className="pt-6 text-center text-[11px] leading-relaxed text-muted-foreground">
          {RESTAURANT.menuNote} {RESTAURANT.disclaimer}
        </p>
      </main>

      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur-sm">
          <Link href="/cart" className="mx-auto flex max-w-3xl items-center justify-between rounded-xl bg-forest px-5 py-3.5 text-cream">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-bold text-forest">
                {totalItems}
              </span>
              Review order for Table {label}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {selectedDish && (
        <DishModal
          key={selectedDish.id}
          dish={selectedDish}
          showKhmer
          onClose={closeDish}
          onAdd={(dish, qty, notes) => {
            addItem(dish, qty, notes);
            closeDish();
            setToast(dish.name);
          }}
        />
      )}
      {toast && <AddedToast name={toast} onDone={clearToast} />}
    </div>
  );
}
