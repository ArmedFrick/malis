"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { KM } from "@/lib/i18n-km";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from "@/lib/constants";

export type Lang = "en" | "km";

const STORAGE_KEY = "malis.lang.v1";

type Vars = Record<string, string | number>;

function fill(text: string, vars?: Vars) {
  return vars ? text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`)) : text;
}

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate an English UI string. Missing Khmer entries fall back to English. */
  t: (text: string, vars?: Vars) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "km" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "km" ? "km" : "en";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const t = useCallback(
    (text: string, vars?: Vars) => fill(lang === "km" ? (KM[text] ?? text) : text, vars),
    [lang]
  );

  return <LangContext value={{ lang, setLang, t }}>{children}</LangContext>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}

/** Translatable text for use inside server components. */
export function T({ children, vars }: { children: string; vars?: Vars }) {
  return <>{useLang().t(children, vars)}</>;
}

/* ---------- menu data helpers ---------- */

export function dishName(item: Pick<MenuItem, "name" | "nameKh">, lang: Lang) {
  return lang === "km" && item.nameKh ? item.nameKh : item.name;
}

/** The name in the other language, shown as a small subtitle. */
export function dishAltName(item: Pick<MenuItem, "name" | "nameKh">, lang: Lang) {
  return lang === "km" ? item.name : item.nameKh;
}

export function dishDescription(item: MenuItem, lang: Lang) {
  return lang === "km" && item.descriptionKh ? item.descriptionKh : item.description;
}

/** Name of an ordered dish by id (orders store the English name). */
export function orderedDishName(id: string, fallback: string, lang: Lang) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  return item ? dishName(item, lang) : fallback;
}

export function categoryName(slug: string, lang: Lang) {
  const c = MENU_CATEGORIES.find((x) => x.slug === slug);
  if (!c) return "";
  return lang === "km" ? c.nameKh : c.name;
}

export function categoryDescription(slug: string, lang: Lang) {
  const c = MENU_CATEGORIES.find((x) => x.slug === slug);
  if (!c) return "";
  return lang === "km" ? c.descriptionKh : c.description;
}

export function locale(lang: Lang) {
  return lang === "km" ? "km-KH" : "en-GB";
}

/* ---------- switch ---------- */

export function LanguageSwitch({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const { lang, setLang } = useLang();
  const base = tone === "light" ? "border-cream/25 text-cream/70" : "border-border text-forest/60";
  const active = tone === "light" ? "bg-cream text-forest" : "bg-forest text-cream";
  return (
    <div role="group" aria-label="Language / ភាសា" className={`inline-flex rounded-full border p-0.5 text-[11px] font-semibold ${base} ${className}`}>
      {(
        [
          ["en", "EN"],
          ["km", "ខ្មែរ"],
        ] as const
      ).map(([code, label]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-full px-2.5 py-1 leading-none transition-colors ${lang === code ? active : "hover:opacity-100"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
