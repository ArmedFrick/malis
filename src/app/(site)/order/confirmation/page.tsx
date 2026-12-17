"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Clock, MapPin, Package, UtensilsCrossed } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { demoStore, ORDER_TYPE_LABEL } from "@/lib/demo-store";
import { useDemo } from "@/lib/use-demo";
import { DemoNote } from "@/components/ui/field";
import { useLang, orderedDishName } from "@/lib/i18n";

const ETA = { "dine-in": "Usually 15–25 minutes", pickup: "", delivery: "Usually 30–45 minutes" } as const;

export default function OrderConfirmationPage() {
  const id = useSearchParams().get("id") ?? "";
  const { value: order, ready } = useDemo(() => demoStore.order(id), [id]);
  const { t, lang } = useLang();

  if (!ready) return <div className="min-h-[60vh]" />;

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-6 py-28 text-center">
        <h1 className="font-heading text-2xl text-forest">{t("Order not found")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("We couldn't find that order on this device. Demo orders are kept in this browser only.")}
        </p>
        <Link href="/menu" className="mt-6 inline-block rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream">
          {t("Browse Menu")}
        </Link>
      </div>
    );
  }

  const rows = [
    {
      icon: Package,
      label: "Order type",
      value: t(ORDER_TYPE_LABEL[order.type]) + (order.table ? ` · ${t("Table {n}", { n: order.table.padStart(2, "0") })}` : ""),
    },
    { icon: Clock, label: order.type === "pickup" ? "Pickup time" : "Estimated time", value: t(order.pickupTime ?? ETA[order.type]) },
    order.type === "pickup"
      ? { icon: MapPin, label: "Pickup location", value: t(RESTAURANT.address) }
      : order.type === "delivery"
        ? { icon: MapPin, label: "Delivering to", value: order.address ?? "" }
        : { icon: UtensilsCrossed, label: "Served at", value: t("Table {n}", { n: order.table?.padStart(2, "0") ?? "" }) },
  ];

  return (
    <div className="mx-auto max-w-lg px-5 py-16 md:py-24">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
          <Check className="h-8 w-8 text-gold-dark" />
        </div>
        <h1 className="mt-6 font-heading text-3xl text-forest">
          {t(order.type === "dine-in" ? "Sent to the kitchen" : "Order placed")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("Thank you, {name}. Your order number is", { name: order.name })}</p>
        <p className="mt-2 font-mono text-xl font-bold tracking-widest text-forest">{order.id}</p>
      </div>

      <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white">
        {rows.map((r) => (
          <div key={r.label} className="flex items-start gap-3 p-4">
            <r.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-forest">{t(r.label)}</p>
              <p className="text-sm text-muted-foreground">{r.value}</p>
            </div>
          </div>
        ))}
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-forest">{t("Items")}</p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {order.items.map((i) => (
              <li key={i.id}>
                {i.quantity} × {orderedDishName(i.id, i.name, lang)}
                {i.notes && <span className="italic"> — “{i.notes}”</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        href={`/order/tracking?id=${order.id}`}
        className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-forest text-sm font-semibold text-cream hover:bg-forest-light"
      >
        {t("Track Order")}
      </Link>
      <Link
        href={order.type === "dine-in" && order.table ? `/qr/${order.table}` : "/"}
        className="mt-3 block text-center text-sm font-medium text-gold-dark hover:underline"
      >
        {t(order.type === "dine-in" ? "Back to the table menu" : "Back to home")}
      </Link>

      <div className="mt-8">
        <DemoNote>This is a simulated confirmation — no real order has been placed.</DemoNote>
      </div>
    </div>
  );
}
