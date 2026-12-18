"use client";

import { useState } from "react";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import PrivacyNote from "@/components/PrivacyNote";
import { tours } from "@/data/tours";
import { ENQUIRY_OPENING, enquiryMessage, guestsText, mailLink, waLink } from "@/lib/whatsapp";
import { formatRand, formatUsd } from "@/lib/price";

const OTHER = ["Not sure yet, please advise", "Custom tour"];

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const input =
  "mt-1.5 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-gold/40";

// General enquiry, like Tusk's contact form: everything Frank needs arrives in one WhatsApp message.
export default function EnquiryForm() {
  const [tourChoice, setTourChoice] = useState(OTHER[0]);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [pickup, setPickup] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);

  const tour = tours.find((t) => t.slug === tourChoice) ?? null;
  const text = () =>
    enquiryMessage({ tour, tourLabel: tourChoice, date, guests, pickup, name, email, message }, ENQUIRY_OPENING);

  const ok = () => {
    if (!name.trim()) {
      setTried(true);
      return false;
    }
    return true;
  };

  return (
    <div id="enquire" className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-[0_20px_50px_-24px_rgba(14,34,64,0.35)] ring-1 ring-black/5 sm:p-8">
      <h2 className="text-2xl font-semibold text-navy">Send an enquiry</h2>
      <p className="mt-1 text-sm text-ink/60">Opens WhatsApp with your details filled in, sent straight to Frank.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-navy sm:col-span-2">
          Which tour?
          <select value={tourChoice} onChange={(e) => setTourChoice(e.target.value)} className={input}>
            {OTHER.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
            {tours.map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.name}: {t.specialZAR ? "special" : "from"} {formatRand(t.specialZAR ?? t.fromZAR)} / {formatUsd(t.specialZAR ?? t.fromZAR)}{t.priceUnit ? ` ${t.priceUnit}` : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Preferred date <span className="font-normal text-ink/50">(optional)</span>
          <input type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} className={input} />
        </label>
        <label className="block text-sm font-medium text-navy">
          Number of guests
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={input}>
            {[1, 2, 3, 4, 5, 6, 7].map((g) => (
              <option key={g} value={g}>{guestsText(g)}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy sm:col-span-2">
          Pickup address <span className="font-normal text-ink/50">(optional)</span>
          <input value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="Hotel or street address" className={input} />
        </label>
        <label className="block text-sm font-medium text-navy">
          Your name
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${input} ${tried && !name.trim() ? "border-red-500" : ""}`} />
        </label>
        <label className="block text-sm font-medium text-navy">
          Email <span className="font-normal text-ink/50">(optional)</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={input} />
        </label>
        <label className="block text-sm font-medium text-navy sm:col-span-2">
          Message <span className="font-normal text-ink/50">(optional)</span>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Anything Frank should know" className={input} />
        </label>
      </div>
      {tried && !name.trim() && <p className="mt-3 text-sm text-red-600">Please add your name.</p>}

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => ok() && window.open(waLink(text()), "_blank", "noopener,noreferrer")}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
        >
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => {
            if (ok()) window.location.href = mailLink(`Tour enquiry: ${tour ? tour.name : tourChoice}`, text());
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-navy ring-1 ring-navy/20 transition hover:bg-cream"
        >
          <MailIcon className="h-4 w-4" /> Send by email
        </button>
      </div>
      <PrivacyNote className="mt-3" />
    </div>
  );
}
