"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-forest">
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-gold/15 md:h-80 md:w-80"
      />
      <div aria-hidden className="absolute -right-4 -top-4 h-40 w-40 rounded-full border border-gold/10 md:h-56 md:w-56" />
      <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{t(eyebrow)}</p>
        <h1 className="mt-3 font-heading text-3xl text-white md:text-5xl">{t(title)}</h1>
        {children && <div className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/70">{typeof children === "string" ? t(children) : children}</div>}
      </div>
    </section>
  );
}
