"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, CalendarDays, LogOut, ChevronRight, Phone, User, X } from "lucide-react";
import { demoStore, formatDate, ORDER_TYPE_LABEL, type DemoProfile } from "@/lib/demo-store";
import { useDemo } from "@/lib/use-demo";
import { PageHeader } from "@/components/layout/page-header";
import { Field, inputClass, DemoNote, PHONE_PATTERN } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { useLang, locale, orderedDishName } from "@/lib/i18n";

const to12h = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

function SignIn({ onDone }: { onDone: (p: DemoProfile) => void }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const er: typeof errors = {};
        if (name.trim().length < 2) er.name = "Please enter your name.";
        if (!PHONE_PATTERN.test(phone.trim())) er.phone = "Enter a valid phone number.";
        setErrors(er);
        if (Object.keys(er).length) return;
        const p = { name: name.trim(), phone: phone.trim() };
        demoStore.saveProfile(p);
        onDone(p);
      }}
      className="mx-auto max-w-md rounded-2xl border border-border bg-white p-8"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream">
        <User className="h-6 w-6 text-forest" />
      </div>
      <h2 className="mt-4 text-center font-heading text-2xl text-forest">{t("Welcome to Malis")}</h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        {t("Sign in to see your orders and reservations, and to fill in your details faster.")}
      </p>
      <div className="mt-6 space-y-4">
        <Field label="Name" htmlFor="a-name" error={errors.name}>
          <input id="a-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={inputClass} />
        </Field>
        <Field label="Phone" htmlFor="a-phone" error={errors.phone}>
          <input
            id="a-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+855 12 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={!!errors.phone}
            className={inputClass}
          />
        </Field>
      </div>
      <Button type="submit" className="mt-6 h-11 w-full bg-forest text-cream hover:bg-forest-light">
        {t("Continue")}
      </Button>
      <div className="mt-4">
        <DemoNote>Demo sign-in — no password or verification; details stay in this browser.</DemoNote>
      </div>
    </form>
  );
}

export default function AccountPage() {
  const { value: stored, ready } = useDemo(() => demoStore.profile());
  const [profile, setProfile] = useState<DemoProfile | null | undefined>(undefined);
  const [version, setVersion] = useState(0);
  const { value: reservations } = useDemo(() => demoStore.reservations(), [version]);
  const { value: orders } = useDemo(() => demoStore.orders(), [version]);

  const me = profile === undefined ? stored : profile;
  const { t, lang } = useLang();

  return (
    <>
      <PageHeader eyebrow="Malis" title={me ? t("Hello, {name}", { name: me.name.split(" ")[0] }) : "Your Account"} />

      <div className="mx-auto max-w-3xl px-5 py-10 md:px-6">
        {!ready ? (
          <div className="h-64" />
        ) : !me ? (
          <SignIn onDone={setProfile} />
        ) : (
          <div className="space-y-8">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-heading text-lg text-cream">
                {me.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-heading text-lg text-forest">{me.name}</h2>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Phone className="h-3.5 w-3.5 text-gold-dark" /> {me.phone}
                </p>
              </div>
              <button
                onClick={() => {
                  demoStore.signOut();
                  setProfile(null);
                }}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-forest hover:bg-cream"
              >
                <LogOut className="h-3.5 w-3.5" /> {t("Sign out")}
              </button>
            </div>

            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">{t("Reservations")}</h2>
                <Link href="/reservations" className="text-xs font-medium text-gold-dark hover:underline">
                  {t("New reservation")}
                </Link>
              </div>
              {reservations && reservations.length > 0 ? (
                <ul className="mt-3 divide-y divide-border rounded-2xl border border-border bg-white">
                  {reservations.map((r) => (
                    <li key={r.id} className="flex items-center gap-4 p-4">
                      <CalendarDays className="h-5 w-5 shrink-0 text-gold-dark" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-forest">
                          {new Date(`${r.date}T00:00:00`).toLocaleDateString(locale(lang), { weekday: "short", day: "numeric", month: "short" })} ·{" "}
                          {to12h(r.time)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t(r.guests === 1 ? "{n} guest" : "{n} guests", { n: r.guests })} · {r.id}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm(t("Cancel this reservation?"))) {
                            demoStore.cancelReservation(r.id);
                            setVersion((v) => v + 1);
                          }
                        }}
                        className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:bg-red-50 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" /> {t("Cancel")}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  {t("No reservations yet.")}
                </p>
              )}
            </section>

            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-forest">{t("Recent orders")}</h2>
                {orders && orders.length > 0 && (
                  <Link href="/account/orders" className="text-xs font-medium text-gold-dark hover:underline">
                    {t("View all")}
                  </Link>
                )}
              </div>
              {orders && orders.length > 0 ? (
                <ul className="mt-3 divide-y divide-border rounded-2xl border border-border bg-white">
                  {orders.slice(0, 3).map((o) => (
                    <li key={o.id}>
                      <Link href={`/order/tracking?id=${o.id}`} className="flex items-center gap-4 p-4 hover:bg-cream/50">
                        <ShoppingBag className="h-5 w-5 shrink-0 text-gold-dark" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-sm font-semibold text-forest">{o.id}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {t(ORDER_TYPE_LABEL[o.type])} · {formatDate(o.createdAt, lang)} ·{" "}
                            {o.items.map((i) => orderedDishName(i.id, i.name, lang)).join(", ")}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-3 rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  {t("No orders yet.")}{" "}
                  <Link href="/menu" className="font-medium text-gold-dark hover:underline">
                    {t("Browse the menu")}
                  </Link>
                </div>
              )}
            </section>

            <DemoNote>Demo account — orders and reservations are stored only in this browser.</DemoNote>
          </div>
        )}
      </div>
    </>
  );
}
