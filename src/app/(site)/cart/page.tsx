"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, UtensilsCrossed, QrCode } from "lucide-react";
import { useCart, type OrderType } from "@/lib/cart-context";
import { ORDER_TYPE_LABEL } from "@/lib/demo-store";
import { SegmentedOption, DemoNote } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { useLang, dishName, dishAltName } from "@/lib/i18n";

const ORDER_TYPES: OrderType[] = ["dine-in", "pickup", "delivery"];

export default function CartPage() {
  const { items, hydrated, updateQuantity, updateNotes, removeItem, clearCart, totalItems, orderType, setOrderType, tableNumber } =
    useCart();
  const { t, lang } = useLang();

  const menuHref = orderType === "dine-in" && tableNumber ? `/qr/${tableNumber}` : "/menu";

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-28 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream">
          <ShoppingBag className="h-7 w-7 text-forest/50" />
        </div>
        <h1 className="mt-5 font-heading text-3xl text-forest">{t("Your order is empty")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("Explore the menu and add some Khmer dishes.")}</p>
        <Link
          href={menuHref}
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light"
        >
          {t("Browse Menu")}
        </Link>
      </div>
    );
  }

  const dineInWithoutTable = orderType === "dine-in" && !tableNumber;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 md:px-6">
      <Link href={menuHref} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-forest">
        <ArrowLeft className="h-4 w-4" /> {t("Continue browsing")}
      </Link>

      <h1 className="mt-4 font-heading text-3xl text-forest">{t("Your Order")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {t(totalItems === 1 ? "{n} item" : "{n} items", { n: totalItems })}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {items.map((ci) => (
            <div key={ci.item.id} className="flex gap-4 rounded-2xl border border-border bg-white p-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
                <Image src={ci.item.image} alt={dishName(ci.item, lang)} fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-heading text-base text-forest">{dishName(ci.item, lang)}</h3>
                    {dishAltName(ci.item, lang) && <p className="text-xs text-muted-foreground">{dishAltName(ci.item, lang)}</p>}
                  </div>
                  <button
                    onClick={() => removeItem(ci.item.id)}
                    aria-label={t("Remove {name}", { name: dishName(ci.item, lang) })}
                    className="rounded-full p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <input
                  aria-label={t("Special requests for {name}", { name: dishName(ci.item, lang) })}
                  value={ci.notes ?? ""}
                  maxLength={140}
                  onChange={(e) => updateNotes(ci.item.id, e.target.value)}
                  placeholder={t("Add a request (optional)")}
                  className="mt-2 w-full rounded-lg border border-transparent bg-ivory px-3 py-1.5 text-xs text-forest placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none"
                />
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                    aria-label={t("Decrease {name}", { name: dishName(ci.item, lang) })}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-cream"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{ci.quantity}</span>
                  <button
                    onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                    aria-label={t("Increase {name}", { name: dishName(ci.item, lang) })}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-cream"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-red-600">
            {t("Clear order")}
          </button>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-ivory p-6 lg:sticky lg:top-24">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">{t("How would you like it?")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {ORDER_TYPES.map((t) => (
              <SegmentedOption key={t} active={orderType === t} onClick={() => setOrderType(t)}>
                {ORDER_TYPE_LABEL[t]}
              </SegmentedOption>
            ))}
          </div>

          {orderType === "dine-in" &&
            (tableNumber ? (
              <p className="mt-4 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm text-forest">
                <UtensilsCrossed className="h-4 w-4 text-gold-dark" /> {t("Table {n}", { n: tableNumber.padStart(2, "0") })}
              </p>
            ) : (
              <div className="mt-4 rounded-lg bg-white p-3 text-xs leading-relaxed text-muted-foreground">
                <p className="flex items-center gap-2 font-medium text-forest">
                  <QrCode className="h-4 w-4 text-gold-dark" /> {t("Scan the QR code on your table")}
                </p>
                <p className="mt-1">{t("Dine-in orders are linked to your table. Try the demo table to see how it works.")}</p>
                <Link href="/qr/8" className="mt-2 inline-block font-semibold text-gold-dark underline underline-offset-4">
                  {t("Open demo table 08")}
                </Link>
              </div>
            ))}

          <div className="mt-6 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("Items")}</span>
              <span className="font-medium text-forest">{totalItems}</span>
            </div>
            <p className="mt-2 text-xs italic text-muted-foreground">
              {t("Prices are confirmed in the restaurant — no payment is taken online in this concept.")}
            </p>
          </div>

          <Link
            href="/checkout"
            aria-disabled={dineInWithoutTable}
            onClick={(e) => dineInWithoutTable && e.preventDefault()}
            className={cn(
              "mt-6 flex h-11 w-full items-center justify-center rounded-lg text-sm font-semibold transition-colors",
              dineInWithoutTable
                ? "cursor-not-allowed bg-forest/30 text-cream"
                : "bg-forest text-cream hover:bg-forest-light"
            )}
          >
            {t("Continue to Checkout")}
          </Link>
          <div className="mt-3">
            <DemoNote>Ordering is simulated — nothing is sent to the restaurant.</DemoNote>
          </div>
        </aside>
      </div>
    </div>
  );
}
