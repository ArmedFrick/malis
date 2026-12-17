"use client";

import { useState } from "react";
import Link from "next/link";
import { User, ShoppingBag, CalendarDays, LogOut, ChevronRight, Phone, Mail } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const MOCK_USER = {
  name: "Sokha Chea",
  email: "sokha.chea@example.com",
  phone: "+855 12 345 678",
  memberSince: "October 2025",
};

const MENU_ITEMS = [
  { icon: ShoppingBag, label: "Order History", href: "/account/orders", count: 3 },
  { icon: CalendarDays, label: "Make a Reservation", href: "/reservations" },
];

export default function AccountPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <>
        <section className="bg-forest py-12">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              {RESTAURANT.name}
            </p>
            <h1 className="mt-2 font-heading text-3xl text-white">Your Account</h1>
          </div>
        </section>

        <div className="mx-auto max-w-md px-6 py-16">
          <div className="rounded-2xl border border-border bg-white p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream">
              <User className="h-7 w-7 text-forest" />
            </div>
            <h2 className="mt-5 font-heading text-xl text-forest">Welcome to Malis</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to view your orders, save favorites, and manage your account.
            </p>

            <Button
              onClick={() => setLoggedIn(true)}
              className="mt-6 w-full bg-forest text-cream hover:bg-forest-light"
            >
              Sign In (Demo)
            </Button>
            <p className="mt-3 text-xs text-muted-foreground">
              Don&apos;t have an account?{" "}
              <button onClick={() => setLoggedIn(true)} className="font-medium text-gold hover:underline">
                Create one
              </button>
            </p>
            <p className="mt-6 text-[10px] text-muted-foreground">
              This is a simulated login — no real authentication is performed.
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="bg-forest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            {RESTAURANT.name}
          </p>
          <h1 className="mt-2 font-heading text-3xl text-white">Your Account</h1>
        </div>
      </section>

      <div className="mx-auto max-w-xl px-6 py-10">
        {/* Profile Card */}
        <div className="rounded-2xl border border-border bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
              <span className="font-heading text-lg">{MOCK_USER.name.split(" ").map(n => n[0]).join("")}</span>
            </div>
            <div>
              <h2 className="font-heading text-lg text-forest">{MOCK_USER.name}</h2>
              <p className="text-xs text-muted-foreground">Member since {MOCK_USER.memberSince}</p>
            </div>
          </div>
          <div className="mt-5 space-y-2 rounded-xl bg-ivory p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Mail className="h-3.5 w-3.5 text-gold" />
              {MOCK_USER.email}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Phone className="h-3.5 w-3.5 text-gold" />
              {MOCK_USER.phone}
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="mt-6 space-y-2">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between rounded-xl border border-border bg-white px-5 py-4 hover:bg-cream/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-gold" />
                <span className="text-sm font-medium text-forest">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count && (
                  <span className="rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold">
                    {item.count}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </div>

        {/* Sign Out */}
        <button
          onClick={() => setLoggedIn(false)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>

        <p className="mt-4 text-center text-[10px] text-muted-foreground">
          This is a simulated account — all data is for demonstration purposes only.
        </p>
      </div>
    </>
  );
}
