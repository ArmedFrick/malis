"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, ChefHat, Package, Truck, MapPin } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";

const PICKUP_STEPS = [
  { key: "confirmed", label: "Order Confirmed", icon: Check },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "ready", label: "Ready for Pickup", icon: Package },
];

const DELIVERY_STEPS = [
  { key: "confirmed", label: "Order Confirmed", icon: Check },
  { key: "preparing", label: "Preparing", icon: ChefHat },
  { key: "out", label: "Out for Delivery", icon: Truck },
  { key: "delivered", label: "Delivered", icon: MapPin },
];

export default function OrderTrackingPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") ?? "--------";
  const orderType = searchParams.get("type") ?? "pickup";
  const steps = orderType === "delivery" ? DELIVERY_STEPS : PICKUP_STEPS;
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep >= steps.length - 1) return;
    const timer = setTimeout(() => setCurrentStep((s) => s + 1), 5000);
    return () => clearTimeout(timer);
  }, [currentStep, steps.length]);

  return (
    <>
      <section className="bg-forest py-10">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs text-cream/60">Order #{orderId}</p>
          <h1 className="mt-1 font-heading text-2xl text-white">Track Your Order</h1>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6 py-10">
        {/* Progress Steps */}
        <div className="space-y-0">
          {steps.map((step, i) => {
            const done = i <= currentStep;
            const Icon = step.icon;
            return (
              <div key={step.key} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                      done ? "bg-forest text-cream" : "border-2 border-border bg-white text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className={`h-10 w-0.5 transition-colors ${
                        i < currentStep ? "bg-forest" : "bg-border"
                      }`}
                    />
                  )}
                </div>
                <div className="pt-2">
                  <p className={`text-sm font-medium ${done ? "text-forest" : "text-muted-foreground"}`}>
                    {step.label}
                  </p>
                  {i === currentStep && (
                    <p className="mt-0.5 text-xs text-gold">In progress...</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-10 rounded-xl border border-border bg-white p-5">
          <h2 className="text-sm font-semibold text-forest">
            {orderType === "pickup" ? "Pickup Details" : "Delivery Details"}
          </h2>
          {orderType === "pickup" && (
            <>
              <p className="mt-2 text-xs text-muted-foreground">{RESTAURANT.address}</p>
              <p className="mt-1 text-xs text-muted-foreground">{RESTAURANT.phone}</p>
            </>
          )}
          {orderType === "delivery" && (
            <p className="mt-2 text-xs text-muted-foreground">
              Your order will be delivered to the address you provided.
            </p>
          )}
        </div>

        <Link href="/" className="mt-8 block text-center text-sm text-gold hover:underline">
          Back to Home
        </Link>

        <p className="mt-6 text-center text-[10px] text-muted-foreground">
          This is a simulated tracker — progress advances automatically for demonstration.
        </p>
      </div>
    </>
  );
}
