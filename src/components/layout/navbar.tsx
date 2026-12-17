"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-heading text-2xl tracking-wide text-forest">
            {RESTAURANT.name}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-gold sm:block">
            Restaurant
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-forest/60 transition-colors hover:text-forest"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/account" className="p-2">
            <User className="h-5 w-5 text-forest/60 hover:text-forest" />
          </Link>
          <Link href="/cart" className="relative p-2">
            <ShoppingBag className="h-5 w-5 text-forest" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-forest">
                {totalItems}
              </span>
            )}
          </Link>
          <Link
            href="/menu"
            className="rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-light"
          >
            Order Now
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Link href="/cart" className="relative p-2">
            <ShoppingBag className="h-5 w-5 text-forest" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-forest">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-base font-medium text-forest/70 hover:text-forest"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/menu"
            className="mt-4 block w-full rounded-lg bg-forest py-3 text-center text-sm font-semibold text-cream hover:bg-forest-light"
            onClick={() => setMobileOpen(false)}
          >
            Order Now
          </Link>
        </div>
      )}
    </header>
  );
}
