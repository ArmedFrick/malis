"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Check } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const inputClass =
  "w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="bg-forest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{RESTAURANT.fullName}</p>
          <h1 className="mt-2 font-heading text-3xl text-white md:text-4xl">Contact Us</h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2">
        <div className="space-y-5">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 text-gold" />
            <div>
              <p className="text-sm font-semibold text-forest">Address</p>
              <p className="text-sm text-muted-foreground">{RESTAURANT.address}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Phone className="mt-0.5 h-5 w-5 text-gold" />
            <div>
              <p className="text-sm font-semibold text-forest">Phone</p>
              <a href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`} className="text-sm text-muted-foreground hover:text-forest">
                {RESTAURANT.phone}
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Mail className="mt-0.5 h-5 w-5 text-gold" />
            <div>
              <p className="text-sm font-semibold text-forest">Email</p>
              <a href={`mailto:${RESTAURANT.email}`} className="text-sm text-muted-foreground hover:text-forest">
                {RESTAURANT.email}
              </a>
            </div>
          </div>
          <div className="flex gap-3">
            <Clock className="mt-0.5 h-5 w-5 text-gold" />
            <div>
              <p className="text-sm font-semibold text-forest">Opening Hours</p>
              {RESTAURANT.hours.map((h) => (
                <p key={h.day} className="text-sm text-muted-foreground">
                  {h.day}: {h.time}
                </p>
              ))}
            </div>
          </div>
          <p className="pt-4 text-[10px] text-muted-foreground">
            Contact details are shown for this concept and may not be current — please verify with the restaurant.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6">
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <Check className="h-7 w-7 text-green-600" />
              </div>
              <h2 className="mt-4 font-heading text-xl text-forest">Message Sent</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                This is a simulated form — no message was actually sent.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                Send Another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-heading text-xl text-forest">Send a Message</h2>
              <input required placeholder="Full Name" className={inputClass} />
              <input required type="email" placeholder="Email" className={inputClass} />
              <textarea required rows={4} placeholder="Your message" className={`${inputClass} resize-none`} />
              <Button type="submit" className="w-full bg-forest text-cream hover:bg-forest-light">
                Send Message
              </Button>
              <p className="text-center text-[10px] text-muted-foreground">
                Simulated form — messages are not delivered.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
