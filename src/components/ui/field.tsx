"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

export const inputClass =
  "w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground/70 transition-colors focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/20 aria-[invalid=true]:border-red-400";

export function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-forest">
        {t(label)}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-red-600">
          {t(error)}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted-foreground">{t(hint)}</p>
      ) : null}
    </div>
  );
}

export function SegmentedOption({
  active,
  onClick,
  children,
  className,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors",
        active ? "bg-forest text-cream" : "border border-border bg-white text-forest/70 hover:bg-cream",
        className
      )}
    >
      {typeof children === "string" ? t(children) : children}
    </button>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  const { t } = useLang();
  return (
    <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
      {typeof children === "string" ? t(children) : children}
    </p>
  );
}

export const PHONE_PATTERN = /^\+?[0-9\s-]{8,16}$/;
