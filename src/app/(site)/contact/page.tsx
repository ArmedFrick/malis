"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, Check, CalendarDays } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { PageHeader } from "@/components/layout/page-header";
import { Field, inputClass, DemoNote } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <PageHeader eyebrow={RESTAURANT.fullName} title="Contact Us" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
        <div className="space-y-6">
          {[
            { icon: MapPin, title: "Address", body: <p>{t(RESTAURANT.address)}</p> },
            {
              icon: Phone,
              title: "Phone",
              body: (
                <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="hover:text-forest hover:underline">
                  {RESTAURANT.phone}
                </a>
              ),
            },
            {
              icon: Clock,
              title: "Opening Hours",
              body: RESTAURANT.hours.map((h) => (
                <p key={h.day}>
                  {t(h.day)}: {t(h.time)}
                </p>
              )),
            },
          ].map((row) => (
            <div key={row.title} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                <row.icon className="h-4 w-4 text-gold-dark" />
              </div>
              <div className="text-sm text-muted-foreground">
                <p className="mb-0.5 font-heading text-base text-forest">{t(row.title)}</p>
                {row.body}
              </div>
            </div>
          ))}
          <Link
            href="/reservations"
            className="flex items-center gap-3 rounded-2xl border border-border bg-cream p-4 text-sm text-forest hover:bg-cream/70"
          >
            <CalendarDays className="h-5 w-5 text-gold-dark" />
            {t("Looking to book a table?")} <span className="font-semibold underline underline-offset-4">{t("Reserve online")}</span>
          </Link>
          <p className="text-[11px] leading-relaxed text-muted-foreground">{t(RESTAURANT.detailsNote)}</p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
                <Check className="h-7 w-7 text-gold-dark" />
              </div>
              <h2 className="mt-4 font-heading text-2xl text-forest">{t("Message sent")}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{t("Thanks, {name}. We'll reply to {email}.", { name: form.name.split(" ")[0], email: form.email })}</p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                {t("Send another")}
              </Button>
              <div className="mt-6">
                <DemoNote>This is a simulated form — no message was actually sent.</DemoNote>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const er: Partial<typeof form> = {};
                if (form.name.trim().length < 2) er.name = "Please enter your name.";
                if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email address.";
                if (form.message.trim().length < 10) er.message = "Please write a short message (10+ characters).";
                setErrors(er);
                if (!Object.keys(er).length) setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-heading text-2xl text-forest">{t("Send a message")}</h2>
              <Field label="Name" htmlFor="c-name" error={errors.name}>
                <input id="c-name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} className={inputClass} />
              </Field>
              <Field label="Email" htmlFor="c-email" error={errors.email}>
                <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} className={inputClass} />
              </Field>
              <Field label="Message" htmlFor="c-msg" error={errors.message}>
                <textarea id="c-msg" rows={5} value={form.message} onChange={set("message")} aria-invalid={!!errors.message} className={`${inputClass} resize-none`} />
              </Field>
              <Button type="submit" className="h-11 w-full bg-forest text-cream hover:bg-forest-light">
                {t("Send Message")}
              </Button>
              <DemoNote>Simulated form — messages are not delivered.</DemoNote>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
