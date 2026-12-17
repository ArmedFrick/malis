"use client";

import { useEffect, useState, useMemo, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Plus, Minus, ShoppingBag, X, Globe } from "lucide-react";
import { RESTAURANT, MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

export default function QROrderPage({ params }: { params: Promise<{ table: string }> }) {
  const { table: tableNumber } = use(params);
  const { addItem, totalItems, setOrderType, setTableNumber } = useCart();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [addQty, setAddQty] = useState(1);
  const [lang, setLang] = useState<"en" | "kh">("en");

  useEffect(() => {
    setOrderType("dine-in");
    setTableNumber(tableNumber);
  }, [tableNumber, setOrderType, setTableNumber]);

  const filteredItems = useMemo(() => {
    let items = MENU_ITEMS.filter((i) => i.available);
    if (activeCategory !== "all") {
      items = items.filter((i) => i.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.nameKh?.includes(q)
      );
    }
    return items;
  }, [activeCategory, search]);

  const handleAdd = (item: MenuItem) => {
    addItem(item, addQty);
    setSelectedDish(null);
    setAddQty(1);
  };

  return (
    <div className="min-h-screen bg-ivory">
      {/* QR Header */}
      <div className="bg-forest px-5 pb-5 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-xl text-white tracking-wide">{RESTAURANT.name}</h1>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-gold">Restaurant</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "kh" : "en")}
              className="flex items-center gap-1 rounded-full border border-cream/20 px-3 py-1.5 text-[10px] font-medium text-cream"
            >
              <Globe className="h-3 w-3" />
              {lang === "en" ? "EN" : "ខ្មែរ"}
            </button>
            <Link href="/cart" className="relative">
              <ShoppingBag className="h-5 w-5 text-cream" />
              {totalItems > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-forest">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg bg-cream/10 px-4 py-2.5">
          <div>
            <p className="text-xs text-cream/60">Table</p>
            <p className="text-lg font-bold text-white">{tableNumber.padStart(2, "0")}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-cream/60">Status</p>
            <p className="text-xs font-medium text-green-400">● Open</p>
          </div>
        </div>

        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/40" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg bg-cream/10 py-2.5 pl-10 pr-4 text-sm text-cream placeholder:text-cream/40 focus:bg-cream/15 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto px-5 py-4 scrollbar-none">
        <button
          onClick={() => setActiveCategory("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
            activeCategory === "all"
              ? "bg-forest text-cream"
              : "bg-white text-forest/60 border border-border"
          }`}
        >
          All
        </button>
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveCategory(cat.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              activeCategory === cat.slug
                ? "bg-forest text-cream"
                : "bg-white text-forest/60 border border-border"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="space-y-3 px-5 pb-28">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => { setSelectedDish(item); setAddQty(1); }}
            className="flex w-full gap-4 rounded-xl border border-border bg-white p-3 text-left shadow-sm"
          >
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
              {item.badge && (
                <span className="absolute left-1 top-1 rounded-full bg-gold px-2 py-0.5 text-[8px] font-semibold uppercase text-forest">
                  {item.badge}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between py-0.5">
              <div>
                <h3 className="text-sm font-semibold text-forest">{item.name}</h3>
                {lang === "kh" && item.nameKh && (
                  <p className="text-xs text-muted-foreground">{item.nameKh}</p>
                )}
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
              </div>
              <p className="text-[10px] italic text-muted-foreground">
                {item.priceNote ?? "Price on request"}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Sticky Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-white px-5 py-3 shadow-lg">
          <Link
            href="/cart"
            className="flex w-full items-center justify-between rounded-xl bg-forest px-5 py-3.5"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest">
                {totalItems}
              </span>
              <span className="text-sm font-semibold text-cream">View Order</span>
            </div>
            <ShoppingBag className="h-5 w-5 text-cream" />
          </Link>
        </div>
      )}

      {/* Dish Modal */}
      {selectedDish && (
        <div className="fixed inset-0 z-50 flex items-end">
          <div
            className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
            onClick={() => setSelectedDish(null)}
          />
          <div className="relative max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white">
            <button
              onClick={() => setSelectedDish(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
              <Image src={selectedDish.image} alt={selectedDish.name} fill className="object-cover" />
            </div>
            <div className="p-6">
              <h2 className="font-heading text-xl text-forest">{selectedDish.name}</h2>
              {selectedDish.nameKh && (
                <p className="mt-1 text-sm text-muted-foreground">{selectedDish.nameKh}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selectedDish.description}
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex items-center gap-3 rounded-full border border-border px-1 py-1">
                  <button
                    onClick={() => setAddQty(Math.max(1, addQty - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-cream"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{addQty}</span>
                  <button
                    onClick={() => setAddQty(addQty + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-cream"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button
                  onClick={() => handleAdd(selectedDish)}
                  className="flex-1 bg-forest text-cream hover:bg-forest-light"
                >
                  Add to Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
