"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, Phone, User, Mail } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { RESTAURANT } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, orderType, setOrderType, totalItems, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  if (totalItems === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-32 text-center">
        <p className="text-sm text-muted-foreground">Your cart is empty.</p>
        <Link href="/menu" className="mt-4 inline-block text-sm font-medium text-gold underline">
          Browse Menu
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = Math.random().toString(36).slice(2, 10).toUpperCase();
    clearCart();
    router.push(`/order/confirmation?id=${orderId}&type=${orderType}`);
  };

  return (
    <>
      <section className="bg-forest py-10">
        <div className="mx-auto max-w-7xl px-6">
          <Link href="/cart" className="inline-flex items-center gap-1 text-xs text-cream/60 hover:text-cream">
            <ArrowLeft className="h-3 w-3" /> Back to Cart
          </Link>
          <h1 className="mt-3 font-heading text-2xl text-white md:text-3xl">Checkout</h1>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-6 py-10">
        {/* Order Type Toggle */}
        <div className="mb-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-forest">Order Type</p>
          <div className="flex gap-2">
            {(["pickup", "delivery"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium capitalize transition-colors ${
                  orderType === type
                    ? "bg-forest text-cream"
                    : "border border-border bg-white text-forest/60 hover:bg-cream"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="mb-8 rounded-xl border border-border bg-white p-5">
          <h2 className="mb-4 text-sm font-semibold text-forest">Order Summary</h2>
          <div className="space-y-3">
            {items.map((ci) => (
              <div key={ci.item.id} className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                  <Image src={ci.item.image} alt={ci.item.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-forest">{ci.item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {ci.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] italic text-muted-foreground">
            Prices are available in the restaurant only — your order total will be confirmed upon {orderType === "pickup" ? "pickup" : "delivery"}.
          </p>
        </div>

        {/* Contact & Details Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-sm font-semibold text-forest">Your Details</h2>

          <div className="relative">
            <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              required
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              required
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          {orderType === "delivery" && (
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 h-4 w-4 text-muted-foreground" />
              <textarea
                required
                placeholder="Delivery Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                className="w-full rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
              />
            </div>
          )}

          {orderType === "pickup" && (
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                required
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full appearance-none rounded-xl border border-border bg-ivory py-3 pl-11 pr-4 text-sm text-forest focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
              >
                <option value="">Select Pickup Time</option>
                <option value="20min">In 20 minutes</option>
                <option value="30min">In 30 minutes</option>
                <option value="45min">In 45 minutes</option>
                <option value="1hr">In 1 hour</option>
              </select>
            </div>
          )}

          <textarea
            placeholder="Special instructions (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
          />

          {orderType === "pickup" && (
            <div className="rounded-xl bg-cream p-4">
              <p className="text-xs font-medium text-forest">Pickup Location</p>
              <p className="mt-1 text-xs text-muted-foreground">{RESTAURANT.address}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{RESTAURANT.phone}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-forest py-3 text-cream hover:bg-forest-light"
          >
            Place {orderType === "pickup" ? "Pickup" : "Delivery"} Order
          </Button>

          <p className="text-center text-[10px] text-muted-foreground">
            This is a simulated order — no real order will be placed.
          </p>
        </form>
      </div>
    </>
  );
}
