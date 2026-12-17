"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { useLang, LanguageSwitch } from "@/lib/i18n";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reservations", label: "Reservations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function CartLink() {
  const { totalItems } = useCart();
  const { t } = useLang();
  return (
    <Link
      href="/cart"
      aria-label={t("Your order, {n} items", { n: totalItems })}
      className="relative rounded-full p-2 text-forest transition-colors hover:bg-cream"
    >
      <ShoppingBag className="h-5 w-5" />
      {totalItems > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest">
          {totalItems}
        </span>
      )}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-6">
        <Link href="/" aria-label="Malis Restaurant home" className="flex items-center gap-3">
          <Logo variant="emblem" className="w-10" priority />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-xl tracking-[0.18em] text-forest">MALIS</span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.35em] text-gold-dark">Restaurant</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-forest",
                  isActive(pathname, link.href)
                    ? "text-forest after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-gold"
                    : "text-forest/60"
                )}
              >
                {t(link.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 lg:gap-2">
          <LanguageSwitch className="mr-1" />
          <Link
            href="/account"
            aria-label={t("Account")}
            className={cn(
              "hidden rounded-full p-2 transition-colors hover:bg-cream lg:block",
              isActive(pathname, "/account") ? "text-forest" : "text-forest/60"
            )}
          >
            <User className="h-5 w-5" />
          </Link>
          <CartLink />
          <Link
            href="/menu"
            className="ml-2 hidden rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-light lg:block"
          >
            {t("Order Now")}
          </Link>
          <button
            className="rounded-full p-2 text-forest hover:bg-cream lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-65px)] overflow-y-auto border-t border-border bg-white px-6 pb-8 lg:hidden">
          <ul className="flex flex-col divide-y divide-border">
            {[...NAV_LINKS, { href: "/account", label: "Account" }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={cn(
                    "block py-4 font-heading text-lg",
                    isActive(pathname, link.href) ? "text-gold-dark" : "text-forest"
                  )}
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/menu"
            className="mt-6 block w-full rounded-lg bg-forest py-3.5 text-center text-sm font-semibold text-cream hover:bg-forest-light"
          >
            {t("Order Now")}
          </Link>
        </div>
      )}
    </header>
  );
}
