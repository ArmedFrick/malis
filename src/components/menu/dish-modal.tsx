"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Minus, X, ShoppingBag } from "lucide-react";
import type { MenuItem } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { useLang, dishName, dishAltName, dishDescription, categoryName } from "@/lib/i18n";

export function DishModal({
  dish,
  onClose,
  onAdd,
}: {
  dish: MenuItem;
  onClose: () => void;
  onAdd: (dish: MenuItem, quantity: number, notes: string) => void;
}) {
  const { t, lang } = useLang();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const category = categoryName(dish.category, lang);
  const alt = dishAltName(dish, lang);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-title"
    >
      <div className="absolute inset-0 bg-forest/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <button
          onClick={onClose}
          aria-label={t("Close")}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-forest shadow-sm hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto">
          <div className="relative aspect-[16/11] shrink-0">
            <Image src={dish.image} alt={dishName(dish, lang)} fill sizes="(max-width: 640px) 100vw, 512px" className="object-cover" />
            {dish.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest">
                {t(dish.badge)}
              </span>
            )}
          </div>

          <div className="p-6">
            {category && <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-dark">{category}</p>}
            <h2 id="dish-title" className="mt-1 font-heading text-2xl text-forest">
              {dishName(dish, lang)}
            </h2>
            {alt && <p className="mt-1 text-sm text-muted-foreground">{alt}</p>}
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{dishDescription(dish, lang)}</p>
            <p className="mt-4 rounded-lg bg-cream px-3 py-2 text-xs text-forest/70">
              {t(dish.priceNote ?? "Price available in restaurant")}
            </p>

            {dish.available ? (
              <div className="mt-5">
                <label htmlFor="dish-notes" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-forest">
                  {t("Special requests")} <span className="normal-case tracking-normal text-muted-foreground">{t("(optional)")}</span>
                </label>
                <textarea
                  id="dish-notes"
                  rows={2}
                  maxLength={140}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("e.g. no peanuts, less spicy")}
                  className={`${inputClass} resize-none`}
                />
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  {t("Please tell staff directly about any allergies — this concept does not list allergen information.")}
                </p>
              </div>
            ) : (
              <p className="mt-5 text-sm font-medium text-forest/70">{t("This dish is currently unavailable.")}</p>
            )}
          </div>
        </div>

        {dish.available && (
          <div className="flex items-center gap-3 border-t border-border bg-white p-4">
            <div className="flex items-center gap-1 rounded-full border border-border p-1">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label={t("Decrease quantity")}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-cream disabled:opacity-30"
                disabled={qty <= 1}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-7 text-center text-sm font-semibold" aria-live="polite">
                {qty}
              </span>
              <button
                onClick={() => setQty(Math.min(20, qty + 1))}
                aria-label={t("Increase quantity")}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-cream"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              onClick={() => onAdd(dish, qty, notes)}
              className="h-11 flex-1 bg-forest text-cream hover:bg-forest-light"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {qty > 1 ? t("Add {n} to Order", { n: qty }) : t("Add to Order")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function AddedToast({ name, onDone }: { name: string; onDone: () => void }) {
  const { t } = useLang();
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [name, onDone]);

  return (
    <div
      role="status"
      className="fixed left-1/2 top-20 z-[70] -translate-x-1/2 rounded-full bg-forest px-5 py-2.5 text-sm text-cream shadow-lg"
    >
      {t("Added")} <span className="font-semibold text-gold">{name}</span> {t("to your order")}
    </div>
  );
}
