"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalItems, orderType, setOrderType } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40" />
        <h1 className="mt-4 font-heading text-2xl text-forest">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Explore our menu and add some delicious Khmer dishes.
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link href="/menu" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-forest">
        <ArrowLeft className="h-4 w-4" /> Back to Menu
      </Link>

      <h1 className="mt-4 font-heading text-2xl text-forest">
        Your Order ({totalItems} {totalItems === 1 ? "item" : "items"})
      </h1>

      {/* Order Type */}
      <div className="mt-6 flex gap-2">
        {(["dine-in", "pickup", "delivery"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setOrderType(type)}
            className={`rounded-full px-4 py-2 text-xs font-medium capitalize tracking-wide transition-colors ${
              orderType === type
                ? "bg-forest text-cream"
                : "bg-cream text-forest/60 hover:bg-border"
            }`}
          >
            {type.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="mt-8 space-y-4">
        {items.map((ci) => (
          <div
            key={ci.item.id}
            className="flex gap-4 rounded-xl border border-border bg-white p-4"
          >
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={ci.item.image}
                alt={ci.item.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-forest">{ci.item.name}</h3>
                <p className="text-xs text-muted-foreground italic">
                  {ci.item.price
                    ? `$${ci.item.price.toFixed(2)}`
                    : "Price in restaurant"}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:bg-cream"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold">{ci.quantity}</span>
                  <button
                    onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-border hover:bg-cream"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(ci.item.id)}
                  className="p-1 text-muted-foreground hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 rounded-xl border border-border bg-ivory p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Items</span>
          <span className="font-medium text-forest">{totalItems}</span>
        </div>
        <div className="mt-2 text-xs italic text-muted-foreground">
          Prices are available in the restaurant. This order summary is for item selection only.
        </div>
        <div className="mt-6 flex gap-3">
          <Button
            variant="outline"
            onClick={clearCart}
            className="text-xs"
          >
            Clear Cart
          </Button>
          <Link
            href="/checkout"
            className="flex-1 inline-flex items-center justify-center rounded-md bg-forest px-4 py-2 text-xs font-medium text-cream hover:bg-forest-light"
          >
            Proceed to Checkout
          </Link>
        </div>
        <p className="mt-3 text-center text-[10px] text-muted-foreground">
          Order placement is simulated — no real orders will be sent.
        </p>
      </div>
    </div>
  );
}
