"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed, MapPin } from "lucide-react";
import { useCart, type OrderType } from "@/lib/cart-context";
import { RESTAURANT } from "@/lib/constants";
import { demoStore, newId, ORDER_TYPE_LABEL } from "@/lib/demo-store";
import { PageHeader } from "@/components/layout/page-header";
import { Field, inputClass, SegmentedOption, DemoNote, PHONE_PATTERN } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

const PICKUP_TIMES = ["As soon as possible (about 20–30 min)", "In 45 minutes", "In 1 hour", "In 1.5 hours"];

type Errors = Partial<Record<"name" | "phone" | "address" | "pickupTime", string>>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, hydrated, orderType, setOrderType, tableNumber, totalItems, clearCart } = useCart();
  const saved = typeof window !== "undefined" ? demoStore.profile() : null;
  const [name, setName] = useState(saved?.name ?? "");
  const [phone, setPhone] = useState(saved?.phone ?? "");
  const [address, setAddress] = useState("");
  const [pickupTime, setPickupTime] = useState(PICKUP_TIMES[0]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  if (!hydrated) return <div className="min-h-[60vh]" />;

  if (totalItems === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <h1 className="font-heading text-2xl text-forest">Nothing to check out yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Your order is empty.</p>
        <Link href="/menu" className="mt-6 inline-block rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream">
          Browse Menu
        </Link>
      </div>
    );
  }

  const types: OrderType[] = tableNumber ? ["dine-in", "pickup", "delivery"] : ["pickup", "delivery"];
  const effectiveType: OrderType = orderType === "dine-in" && !tableNumber ? "pickup" : orderType;

  const validate = () => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (effectiveType !== "dine-in" && !PHONE_PATTERN.test(phone.trim())) e.phone = "Enter a valid phone number, e.g. +855 12 345 678.";
    if (effectiveType === "delivery" && address.trim().length < 8) e.address = "Please enter a full delivery address.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const id = newId("MLS");
    demoStore.saveOrder({
      id,
      createdAt: new Date().toISOString(),
      type: effectiveType,
      table: effectiveType === "dine-in" ? tableNumber : null,
      name: name.trim(),
      phone: phone.trim(),
      address: effectiveType === "delivery" ? address.trim() : undefined,
      pickupTime: effectiveType === "pickup" ? pickupTime : undefined,
      notes: notes.trim() || undefined,
      items: items.map((ci) => ({ id: ci.item.id, name: ci.item.name, quantity: ci.quantity, notes: ci.notes })),
    });
    clearCart();
    router.push(`/order/confirmation?id=${id}`);
  };

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Confirm your order" />

      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-10 md:px-6 lg:grid-cols-[1fr_340px]">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <Link href="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-forest">
            <ArrowLeft className="h-4 w-4" /> Back to your order
          </Link>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">Order type</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {types.map((t) => (
                <SegmentedOption key={t} active={effectiveType === t} onClick={() => setOrderType(t)}>
                  {ORDER_TYPE_LABEL[t]}
                </SegmentedOption>
              ))}
            </div>
          </section>

          {effectiveType === "dine-in" && (
            <p className="flex items-center gap-2 rounded-xl bg-cream px-4 py-3 text-sm text-forest">
              <UtensilsCrossed className="h-4 w-4 text-gold-dark" />
              Your dishes will be brought to <strong>Table {tableNumber!.padStart(2, "0")}</strong>.
            </p>
          )}

          <section className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">Your details</h2>
            <Field label="Name" htmlFor="name" error={errors.name}>
              <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={inputClass} />
            </Field>
            {effectiveType !== "dine-in" && (
              <Field label="Phone" htmlFor="phone" error={errors.phone} hint="The restaurant may call to confirm your order.">
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+855 12 345 678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={!!errors.phone}
                  className={inputClass}
                />
              </Field>
            )}
            {effectiveType === "delivery" && (
              <Field label="Delivery address" htmlFor="address" error={errors.address} hint="Delivery availability and any fee are confirmed by the restaurant.">
                <textarea
                  id="address"
                  rows={2}
                  autoComplete="street-address"
                  placeholder="House no., street, sangkat, khan"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  aria-invalid={!!errors.address}
                  className={`${inputClass} resize-none`}
                />
              </Field>
            )}
            {effectiveType === "pickup" && (
              <Field label="Pickup time" htmlFor="pickup">
                <select id="pickup" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className={inputClass}>
                  {PICKUP_TIMES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            )}
            <Field label="Order note (optional)" htmlFor="notes">
              <textarea
                id="notes"
                rows={2}
                maxLength={200}
                placeholder={effectiveType === "delivery" ? "e.g. gate code, landmark" : "Anything the kitchen should know"}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </Field>
          </section>

          {effectiveType === "pickup" && (
            <div className="flex gap-3 rounded-xl border border-border bg-white p-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <div className="text-sm">
                <p className="font-medium text-forest">Pickup at {RESTAURANT.fullName}</p>
                <p className="text-muted-foreground">{RESTAURANT.address}</p>
              </div>
            </div>
          )}

          <Button type="submit" disabled={submitting} className="h-12 w-full bg-forest text-sm text-cream hover:bg-forest-light">
            {effectiveType === "dine-in" ? "Send Order to Kitchen" : `Place ${ORDER_TYPE_LABEL[effectiveType]} Order`}
          </Button>
          <DemoNote>This is a simulated order — nothing is sent to the restaurant and no payment is taken.</DemoNote>
        </form>

        <aside className="h-fit rounded-2xl border border-border bg-ivory p-6 lg:sticky lg:top-24">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((ci) => (
              <li key={ci.item.id} className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                  <Image src={ci.item.image} alt="" fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-forest">{ci.item.name}</p>
                  {ci.notes && <p className="truncate text-xs italic text-muted-foreground">“{ci.notes}”</p>}
                </div>
                <span className="text-sm text-muted-foreground">×{ci.quantity}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-border pt-4 text-xs italic text-muted-foreground">
            Prices are confirmed in the restaurant; your total will be given when you{" "}
            {effectiveType === "dine-in" ? "ask for the bill" : effectiveType === "pickup" ? "collect your order" : "receive your order"}.
          </p>
        </aside>
      </div>
    </>
  );
}
