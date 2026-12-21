"use client";

import { useState } from "react";
import Price, { SingleSupplement } from "@/components/Price";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import PrivacyNote from "@/components/PrivacyNote";
import { BOOKING_OPENING, enquiryMessage, mailLink, tourQuestion, waLink } from "@/lib/whatsapp";
import type { Tour } from "@/data/types";

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const input =
  "mt-1.5 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-gold/40";

const GUESTS = [1, 2, 3, 4, 5, 6, 7];

export default function TourBooking({ tour }: { tour: Tour }) {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [pickup, setPickup] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);

  const missing = [!date && "a date", !name.trim() && "your name"].filter(Boolean) as string[];
  const message = () => enquiryMessage({ tour, date, guests, pickup, name, email }, BOOKING_OPENING);

  const send = () => {
    if (missing.length) return setTried(true);
    window.open(waLink(message()), "_blank", "noopener,noreferrer");
  };
  const sendEmail = () => {
    if (missing.length) return setTried(true);
    window.location.href = mailLink(`Booking request: ${tour.name}`, message());
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-24px_rgba(14,34,64,0.35)] ring-1 ring-black/5">
      <div className="border-b border-black/5 pb-5">
        <div className="flex items-end justify-between gap-4">
          <Price tour={tour} size="lg" single={false} />
          <span className="text-right text-xs text-ink/55">
            Up to 6 guests
            <br />
            per vehicle
          </span>
        </div>
        <SingleSupplement tour={tour} className="mt-3" />
      </div>
      <h2 className="mt-5 text-xl font-semibold text-navy">Book this tour</h2>
      <p className="mt-1 text-sm text-ink/60">Send us your details and we&apos;ll confirm your date and price in writing.</p>

      <div className="mt-5 space-y-4">
        <label className="block text-sm font-medium text-navy">
          Date
          <input
            type="date"
            min={todayISO()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${input} ${tried && !date ? "border-red-500" : ""}`}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Number of guests
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={input}>
            {GUESTS.map((g) => (
              <option key={g} value={g}>
                {g === 7 ? "7 or more (custom quote)" : g}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Pickup address
          <input
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Hotel or street address"
            className={input}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Your name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={`${input} ${tried && !name.trim() ? "border-red-500" : ""}`}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          Email <span className="font-normal text-ink/50">(optional, for your written confirmation)</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={input} />
        </label>
      </div>

      {tried && missing.length > 0 && <p className="mt-3 text-sm text-red-600">Please add {missing.join(" and ")}.</p>}

      <button
        type="button"
        onClick={send}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
      >
        <WhatsAppIcon />
        Book on WhatsApp
      </button>
      <button
        type="button"
        onClick={sendEmail}
        className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-navy ring-1 ring-navy/20 transition hover:bg-cream"
      >
        <MailIcon className="h-4 w-4" />
        Book by email instead
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">US dollar prices are a guide. Nothing is final until we confirm in writing.</p>
      <PrivacyNote className="mt-1" />

      <a
        href={waLink(tourQuestion(tour))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block border-t border-black/5 pt-4 text-center text-sm font-semibold text-gold-text underline-offset-4 hover:underline"
      >
        Just have a question? Ask Frank
      </a>
    </div>
  );
}
