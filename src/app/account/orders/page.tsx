"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Check, ChefHat } from "lucide-react";

const MOCK_ORDERS = [
  {
    id: "MLS-2026-001",
    date: "December 15, 2026",
    type: "pickup" as const,
    status: "completed" as const,
    items: ["Fish Amok", "Saraman Beef", "Coconut Water"],
    itemCount: 3,
  },
  {
    id: "MLS-2026-002",
    date: "December 10, 2026",
    type: "dine-in" as const,
    status: "completed" as const,
    items: ["Royal Mak Mee", "Loc Lac", "Khmer Red Curry"],
    itemCount: 4,
  },
  {
    id: "MLS-2026-003",
    date: "December 5, 2026",
    type: "delivery" as const,
    status: "completed" as const,
    items: ["Fish Amok", "Bai Sach Chrouk"],
    itemCount: 2,
  },
];

const STATUS_CONFIG = {
  completed: { icon: Check, label: "Completed", color: "text-green-600 bg-green-50" },
  preparing: { icon: ChefHat, label: "Preparing", color: "text-gold bg-gold/10" },
  pending: { icon: Clock, label: "Pending", color: "text-muted-foreground bg-cream" },
};

export default function OrderHistoryPage() {
  return (
    <>
      <section className="bg-forest py-10">
        <div className="mx-auto max-w-7xl px-6">
          <Link href="/account" className="inline-flex items-center gap-1 text-xs text-cream/60 hover:text-cream">
            <ArrowLeft className="h-3 w-3" /> Account
          </Link>
          <h1 className="mt-3 font-heading text-2xl text-white">Order History</h1>
        </div>
      </section>

      <div className="mx-auto max-w-xl px-6 py-10">
        <div className="space-y-3">
          {MOCK_ORDERS.map((order) => {
            const status = STATUS_CONFIG[order.status];
            const Icon = status.icon;
            return (
              <div
                key={order.id}
                className="rounded-xl border border-border bg-white p-5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-wider text-forest">
                      #{order.id}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium ${status.color}`}>
                    <Icon className="h-3 w-3" />
                    {status.label}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {order.items.slice(0, 2).join(", ")}
                    {order.items.length > 2 && ` +${order.items.length - 2} more`}
                  </p>
                  <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px] font-medium capitalize text-forest/60">
                    {order.type.replace("-", " ")}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/order/tracking?id=${order.id}&type=${order.type}`}
                    className="rounded-lg border border-border px-3 py-1.5 text-[10px] font-medium text-forest hover:bg-cream"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/menu"
                    className="rounded-lg bg-forest px-3 py-1.5 text-[10px] font-medium text-cream hover:bg-forest-light"
                  >
                    Reorder
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[10px] text-muted-foreground">
          This is simulated order history — no real orders are stored.
        </p>
      </div>
    </>
  );
}
