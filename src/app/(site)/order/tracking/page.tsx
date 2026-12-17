"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, ChefHat, Package, Truck, MapPin, Send, UtensilsCrossed, Search } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { demoStore, formatDate, ORDER_TYPE_LABEL, type DemoOrder } from "@/lib/demo-store";
import { useDemo } from "@/lib/use-demo";
import { PageHeader } from "@/components/layout/page-header";
import { inputClass, DemoNote } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

const STEPS = {
  pickup: [
    { label: "Order received", icon: Check },
    { label: "Preparing", icon: ChefHat },
    { label: "Ready for pickup", icon: Package },
  ],
  delivery: [
    { label: "Order received", icon: Check },
    { label: "Preparing", icon: ChefHat },
    { label: "Out for delivery", icon: Truck },
    { label: "Delivered", icon: MapPin },
  ],
  "dine-in": [
    { label: "Sent to kitchen", icon: Send },
    { label: "Preparing", icon: ChefHat },
    { label: "Served at your table", icon: UtensilsCrossed },
  ],
};

const STEP_MS = 6000;

function Tracker({ order }: { order: DemoOrder }) {
  const steps = STEPS[order.type];
  const elapsed = () => Math.floor((Date.now() - new Date(order.createdAt).getTime()) / STEP_MS);
  const [current, setCurrent] = useState(() => Math.min(elapsed(), steps.length - 1));

  useEffect(() => {
    if (current >= steps.length - 1) return;
    const t = setTimeout(() => setCurrent((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [current, steps.length]);

  const done = current >= steps.length - 1;

  return (
    <>
      <ol className="rounded-2xl border border-border bg-white p-6">
        {steps.map((step, i) => {
          const reached = i <= current;
          return (
            <li key={step.label} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500 ${
                    reached ? "bg-forest text-cream" : "border-2 border-border bg-white text-muted-foreground"
                  }`}
                >
                  <step.icon className="h-4 w-4" />
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-10 w-0.5 transition-colors duration-500 ${i < current ? "bg-forest" : "bg-border"}`} />
                )}
              </div>
              <div className="pt-2">
                <p className={`text-sm font-medium ${reached ? "text-forest" : "text-muted-foreground"}`}>{step.label}</p>
                {i === current && !done && <p className="mt-0.5 animate-pulse text-xs text-gold-dark">In progress…</p>}
                {i === current && done && <p className="mt-0.5 text-xs text-gold-dark">Complete</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 rounded-2xl border border-border bg-ivory p-5 text-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-forest">
          {ORDER_TYPE_LABEL[order.type]} · {formatDate(order.createdAt)}
        </p>
        <ul className="mt-2 space-y-1 text-muted-foreground">
          {order.items.map((i) => (
            <li key={i.id}>
              {i.quantity} × {i.name}
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-border pt-3 text-xs text-muted-foreground">
          {order.type === "pickup" && <>Collect at {RESTAURANT.address}.</>}
          {order.type === "delivery" && <>Delivering to {order.address}.</>}
          {order.type === "dine-in" && <>Table {order.table?.padStart(2, "0")} — ask staff if you need anything.</>}
        </p>
      </div>
    </>
  );
}

function Lookup() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const { value: recent } = useDemo(() => demoStore.orders().slice(0, 5));

  return (
    <div className="space-y-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const id = code.trim().toUpperCase();
          if (demoStore.order(id)) router.push(`/order/tracking?id=${id}`);
          else setError("No order with that number on this device.");
        }}
        className="rounded-2xl border border-border bg-white p-6"
      >
        <label htmlFor="code" className="text-xs font-medium uppercase tracking-wider text-forest">
          Order number
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="code"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError("");
            }}
            placeholder="MLS-123456"
            className={inputClass}
          />
          <Button type="submit" className="h-auto bg-forest px-5 text-cream hover:bg-forest-light">
            <Search className="h-4 w-4" />
            <span className="sr-only">Find order</span>
          </Button>
        </div>
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      </form>

      {recent && recent.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">Recent orders on this device</h2>
          <ul className="mt-3 divide-y divide-border rounded-2xl border border-border bg-white">
            {recent.map((o) => (
              <li key={o.id}>
                <Link href={`/order/tracking?id=${o.id}`} className="flex items-center justify-between p-4 hover:bg-cream/50">
                  <span className="font-mono text-sm font-semibold text-forest">{o.id}</span>
                  <span className="text-xs text-muted-foreground">
                    {ORDER_TYPE_LABEL[o.type]} · {formatDate(o.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function OrderTrackingPage() {
  const id = useSearchParams().get("id");
  const { value: order, ready } = useDemo(() => (id ? demoStore.order(id) : null), [id]);

  return (
    <>
      <PageHeader eyebrow={order ? `Order ${order.id}` : "Orders"} title="Track your order" />
      <div className="mx-auto max-w-lg px-5 py-10">
        {!ready ? (
          <div className="h-64" />
        ) : order ? (
          <Tracker key={order.id} order={order} />
        ) : (
          <>
            {id && (
              <p className="mb-6 rounded-xl bg-cream px-4 py-3 text-sm text-forest">
                We couldn&apos;t find order <strong>{id}</strong> on this device.
              </p>
            )}
            <Lookup />
          </>
        )}
        <div className="mt-8">
          <DemoNote>Simulated tracker — progress advances automatically for demonstration.</DemoNote>
        </div>
      </div>
    </>
  );
}
