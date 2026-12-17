"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Clock, MapPin, Package } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") ?? "--------";
  const orderType = searchParams.get("type") ?? "pickup";

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <Check className="h-8 w-8 text-green-600" />
      </div>

      <h1 className="mt-6 font-heading text-2xl text-forest">Order Placed!</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Thank you for your order. Your order number is:
      </p>
      <p className="mt-2 font-mono text-lg font-bold tracking-widest text-forest">#{orderId}</p>

      <div className="mt-8 space-y-4 rounded-xl border border-border bg-white p-6 text-left">
        <div className="flex items-start gap-3">
          <Package className="mt-0.5 h-4 w-4 text-gold" />
          <div>
            <p className="text-xs font-medium text-forest">Order Type</p>
            <p className="text-sm capitalize text-muted-foreground">{orderType}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 text-gold" />
          <div>
            <p className="text-xs font-medium text-forest">Estimated Time</p>
            <p className="text-sm text-muted-foreground">
              {orderType === "pickup" ? "20–30 minutes" : "30–45 minutes"}
            </p>
          </div>
        </div>

        {orderType === "pickup" && (
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-gold" />
            <div>
              <p className="text-xs font-medium text-forest">Pickup Location</p>
              <p className="text-sm text-muted-foreground">{RESTAURANT.address}</p>
            </div>
          </div>
        )}
      </div>

      <Link
        href={`/order/tracking?id=${orderId}&type=${orderType}`}
        className={cn(buttonVariants({ variant: "default" }), "mt-6 w-full bg-forest text-cream hover:bg-forest-light")}
      >
        Track Order
      </Link>

      <Link href="/" className="mt-3 block text-sm text-gold hover:underline">
        Back to Home
      </Link>

      <p className="mt-8 text-[10px] text-muted-foreground">
        This is a simulated confirmation — no real order has been placed.
      </p>
    </div>
  );
}
