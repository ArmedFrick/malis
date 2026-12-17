"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Plus, Minus, X, ShoppingBag, Flame, Leaf } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [addQty, setAddQty] = useState(1);
  const { addItem, totalItems } = useCart();

  const filteredItems = useMemo(() => {
    let items = MENU_ITEMS;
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

  const openDish = (dish: MenuItem) => {
    setSelectedDish(dish);
    setAddQty(1);
  };

  const handleAdd = (item: MenuItem) => {
    addItem(item, addQty);
    setSelectedDish(null);
    setAddQty(1);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-forest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Our Menu
          </p>
          <h1 className="mt-2 font-heading text-3xl text-white md:text-4xl">
            Authentic Khmer Cuisine
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
              activeCategory === "all"
                ? "bg-forest text-cream"
                : "bg-cream text-forest/60 hover:bg-border"
            }`}
          >
            All
          </button>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                activeCategory === cat.slug
                  ? "bg-forest text-cream"
                  : "bg-cream text-forest/60 hover:bg-border"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => openDish(item)}
              className="group overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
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
                {!item.available && (
                  <div className="absolute inset-0 flex items-center justify-center bg-forest/60">
                    <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-forest">
                      Currently Unavailable
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-forest">{item.name}</h3>
                    {item.nameKh && (
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.nameKh}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {item.spicy && <Flame className="h-3.5 w-3.5 text-red-500" />}
                    {item.vegetarian && <Leaf className="h-3.5 w-3.5 text-green-600" />}
                  </div>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground italic">
                    {item.price
                      ? `$${item.price.toFixed(2)}`
                      : item.priceNote ?? "Price on request"}
                  </span>
                  {item.available && (
                    <span className="rounded-full bg-forest px-3 py-1 text-[10px] font-semibold text-cream">
                      View
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-sm text-muted-foreground">No dishes found matching your search.</p>
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div
            className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
            onClick={() => setSelectedDish(null)}
          />
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl">
            <button
              onClick={() => setSelectedDish(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl sm:rounded-t-3xl">
              <Image
                src={selectedDish.image}
                alt={selectedDish.name}
                fill
                className="object-cover"
              />
              {selectedDish.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest">
                  {selectedDish.badge}
                </span>
              )}
            </div>

            <div className="p-6">
              <h2 className="font-heading text-2xl text-forest">{selectedDish.name}</h2>
              {selectedDish.nameKh && (
                <p className="mt-1 text-sm text-muted-foreground">{selectedDish.nameKh}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {selectedDish.description}
              </p>

              <p className="mt-4 text-xs italic text-muted-foreground">
                {selectedDish.price
                  ? `$${selectedDish.price.toFixed(2)}`
                  : selectedDish.priceNote ?? "Price available in restaurant"}
              </p>

              {selectedDish.available && (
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
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Add to Order
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
