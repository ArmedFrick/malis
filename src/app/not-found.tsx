"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <Logo variant="emblem" className="w-20" />
      <p className="mt-8 text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">{t("Page not found")}</p>
      <h1 className="mt-3 font-heading text-3xl text-forest">{t("This page isn't on the menu")}</h1>
      <p className="mt-3 text-sm text-muted-foreground">{t("The link may be old, or the address mistyped.")}</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light">
          {t("Go home")}
        </Link>
        <Link href="/menu" className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-forest hover:bg-cream">
          {t("View menu")}
        </Link>
      </div>
    </div>
  );
}
