"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Users, Check, Phone } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { demoStore, newId, type DemoReservation } from "@/lib/demo-store";
import { useDemo } from "@/lib/use-demo";
import { PageHeader } from "@/components/layout/page-header";
import { Field, inputClass, DemoNote, PHONE_PATTERN } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang, locale, type Lang } from "@/lib/i18n";

const LUNCH = ["11:30", "12:00", "12:30", "13:00", "13:30"];
const DINNER = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];
const GUESTS = [1, 2, 3, 4, 5, 6, 7, 8];

const pad = (n: number) => String(n).padStart(2, "0");
const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const to12h = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
const longDate = (d: string, lang: Lang) =>
  new Date(`${d}T00:00:00`).toLocaleDateString(locale(lang), { weekday: "long", day: "numeric", month: "long" });

type Errors = Partial<Record<"date" | "time" | "name" | "phone", string>>;

export default function ReservationsPage() {
  const { t, lang } = useLang();
  const { value: now } = useDemo(() => new Date());
  const { value: profile } = useDemo(() => demoStore.profile());

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<DemoReservation | null>(null);

  const nameValue = name ?? profile?.name ?? "";
  const phoneValue = phone ?? profile?.phone ?? "";

  const today = now ? isoDate(now) : "";
  const maxDate = now ? isoDate(new Date(now.getTime() + 60 * 86400000)) : "";
  const isPast = (t: string) => {
    if (!now || date !== today) return false;
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m <= now.getHours() * 60 + now.getMinutes() + 60;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (!date || date < today || date > maxDate) er.date = "Choose a date within the next 60 days.";
    if (!time || isPast(time)) er.time = "Choose an available time.";
    if (nameValue.trim().length < 2) er.name = "Please enter your name.";
    if (!PHONE_PATTERN.test(phoneValue.trim())) er.phone = "Enter a valid phone number, e.g. +855 12 345 678.";
    setErrors(er);
    if (Object.keys(er).length) return;

    const r: DemoReservation = {
      id: newId("RSV"),
      createdAt: new Date().toISOString(),
      date,
      time,
      guests,
      name: nameValue.trim(),
      phone: phoneValue.trim(),
      email: email.trim() || undefined,
      notes: notes.trim() || undefined,
    };
    demoStore.saveReservation(r);
    setConfirmed(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg px-5 py-16 text-center md:py-24">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15">
          <Check className="h-8 w-8 text-gold-dark" />
        </div>
        <h1 className="mt-6 font-heading text-3xl text-forest">{t("Request received")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("Thank you, {name}. Reference {id}", { name: confirmed.name, id: confirmed.id })}</p>
        <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-white text-left">
          {[
            { icon: CalendarDays, label: "Date", value: longDate(confirmed.date, lang) },
            { icon: Clock, label: "Time", value: to12h(confirmed.time) },
            { icon: Users, label: "Guests", value: t(confirmed.guests === 1 ? "{n} guest" : "{n} guests", { n: confirmed.guests }) },
          ].map((r) => (
            <div key={r.label} className="flex items-center gap-3 p-4">
              <r.icon className="h-4 w-4 text-gold-dark" />
              <span className="w-20 text-xs font-medium uppercase tracking-wider text-forest">{t(r.label)}</span>
              <span className="text-sm text-muted-foreground">{r.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">{t("In a live system the restaurant would confirm by phone.")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/account" className="rounded-lg bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-light">
            {t("View in My Account")}
          </Link>
          <button
            onClick={() => {
              setConfirmed(null);
              setDate("");
              setTime("");
              setNotes("");
            }}
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-forest hover:bg-cream"
          >
            {t("Make another booking")}
          </button>
        </div>
        <div className="mt-8">
          <DemoNote>This is a simulated booking — no real reservation has been made.</DemoNote>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader eyebrow={RESTAURANT.fullName} title="Reserve a Table">
        {t("Request a table for lunch or dinner. For groups larger than 8 or private events, please call us.")}
      </PageHeader>

      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 md:px-6 lg:grid-cols-[1fr_300px]">
        <form onSubmit={submit} noValidate className="space-y-8">
          <Field label="Date" htmlFor="date" error={errors.date}>
            <input
              id="date"
              type="date"
              min={today}
              max={maxDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
              aria-invalid={!!errors.date}
              className={inputClass}
            />
          </Field>

          <fieldset>
            <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-forest">{t("Time")}</legend>
            {!date && <p className="mb-3 text-xs text-muted-foreground">{t("Choose a date first.")}</p>}
            {[
              { label: "Lunch", slots: LUNCH },
              { label: "Dinner", slots: DINNER },
            ].map((g) => (
              <div key={g.label} className="mb-4">
                <p className="mb-2 text-[11px] text-muted-foreground">{t(g.label)}</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                  {g.slots.map((t) => {
                    const disabled = !date || isPast(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={disabled}
                        aria-pressed={time === t}
                        onClick={() => setTime(t)}
                        className={cn(
                          "rounded-lg px-2 py-2.5 text-xs font-medium transition-colors",
                          time === t ? "bg-forest text-cream" : "border border-border bg-white text-forest/80 hover:bg-cream",
                          disabled && "cursor-not-allowed opacity-35 hover:bg-white"
                        )}
                      >
                        {to12h(t)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {errors.time && <p className="text-xs text-red-600">{t(errors.time)}</p>}
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-forest">{t("Guests")}</legend>
            <div className="flex flex-wrap gap-2">
              {GUESTS.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={guests === n}
                  onClick={() => setGuests(n)}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium transition-colors",
                    guests === n ? "bg-forest text-cream" : "border border-border bg-white text-forest/80 hover:bg-cream"
                  )}
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" htmlFor="r-name" error={errors.name}>
              <input id="r-name" autoComplete="name" value={nameValue} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={inputClass} />
            </Field>
            <Field label="Phone" htmlFor="r-phone" error={errors.phone}>
              <input
                id="r-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+855 12 345 678"
                value={phoneValue}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={!!errors.phone}
                className={inputClass}
              />
            </Field>
            <Field label="Email (optional)" htmlFor="r-email" className="sm:col-span-2">
              <input id="r-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </Field>
            <Field label="Special requests (optional)" htmlFor="r-notes" className="sm:col-span-2">
              <textarea
                id="r-notes"
                rows={3}
                maxLength={300}
                placeholder={t("Occasion, seating preference, high chair…")}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </Field>
          </div>

          <Button type="submit" className="h-12 w-full bg-forest text-sm text-cream hover:bg-forest-light">
            {t("Request Reservation")}
          </Button>
          <DemoNote>This is a simulated booking — no real reservation will be made.</DemoNote>
        </form>

        <aside className="h-fit space-y-5 rounded-2xl bg-forest p-6 text-cream lg:sticky lg:top-24">
          <h2 className="font-heading text-xl text-white">{t("Good to know")}</h2>
          <ul className="space-y-3 text-sm text-cream/70">
            {RESTAURANT.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 border-b border-cream/10 pb-3">
                <span>{t(h.day)}</span>
                <span className="text-right text-cream/50">{t(h.time)}</span>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-gold hover:underline"
          >
            <Phone className="h-4 w-4" /> {t("Larger group? Call {phone}", { phone: RESTAURANT.phone })}
          </a>
          <p className="text-[11px] leading-relaxed text-cream/40">{t(RESTAURANT.detailsNote)}</p>
        </aside>
      </div>
    </>
  );
}
