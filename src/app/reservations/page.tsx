"use client";

import { useState } from "react";
import { CalendarDays, Clock, Users, Check } from "lucide-react";
import { RESTAURANT } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const TIME_SLOTS = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "5:30 PM", "6:00 PM",
  "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM",
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function ReservationsPage() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg px-6 py-32 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <Check className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="mt-6 font-heading text-2xl text-forest">Reservation Confirmed</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Thank you, {name}. Your table for {guests} on {date} at {time} has been reserved.
        </p>
        <p className="mt-6 text-[10px] text-muted-foreground">
          This is a simulated confirmation — no real reservation has been made.
        </p>
        <Button
          className="mt-8 bg-forest text-cream hover:bg-forest-light"
          onClick={() => setConfirmed(false)}
        >
          Make Another Reservation
        </Button>
      </div>
    );
  }

  return (
    <>
      <section className="bg-forest py-12">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            {RESTAURANT.fullName}
          </p>
          <h1 className="mt-2 font-heading text-3xl text-white md:text-4xl">
            Reserve a Table
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-xl px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-forest">
              <CalendarDays className="h-4 w-4 text-gold" /> Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
          </div>

          {/* Time */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-forest">
              <Clock className="h-4 w-4 text-gold" /> Time
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  className={`rounded-lg px-2 py-2.5 text-xs font-medium transition-colors ${
                    time === slot
                      ? "bg-forest text-cream"
                      : "border border-border bg-white text-forest/70 hover:bg-cream"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-forest">
              <Users className="h-4 w-4 text-gold" /> Guests
            </label>
            <div className="flex gap-2">
              {GUEST_OPTIONS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setGuests(n)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                    guests === n
                      ? "bg-forest text-cream"
                      : "border border-border bg-white text-forest/70 hover:bg-cream"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4 pt-2">
            <input
              type="text"
              required
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <input
              type="email"
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
            />
            <textarea
              placeholder="Special requests (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border bg-ivory px-4 py-3 text-sm text-forest placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={!date || !time}
            className="w-full bg-forest py-3 text-cream hover:bg-forest-light disabled:opacity-40"
          >
            Confirm Reservation
          </Button>

          <p className="text-center text-[10px] text-muted-foreground">
            This is a simulated booking — no real reservation will be made.
          </p>
        </form>
      </div>
    </>
  );
}
