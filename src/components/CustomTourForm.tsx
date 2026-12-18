"use client";

import { useState } from "react";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import PrivacyNote from "@/components/PrivacyNote";
import { mailLink, waLink } from "@/lib/whatsapp";

const INTERESTS = [
  "Cape Point & penguins",
  "Table Mountain & the city",
  "Wine farms",
  "Safari & wildlife",
  "Whales in Hermanus",
  "Langa & local culture",
  "West Coast & birding",
  "Beaches & scenic drives",
];

const input =
  "mt-1.5 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-gold/40";

export default function CustomTourForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [days, setDays] = useState("1");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("2");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);

  const toggle = (x: string) => setPicked((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]));

  const message = () =>
    [
      "Hi Frank! I'd like a custom tour.",
      "",
      `Days: ${days}`,
      `Dates: ${dates.trim() || "Flexible"}`,
      `Guests: ${guests}`,
      `Interested in: ${picked.length ? picked.join(", ") : "Open to ideas"}`,
      notes.trim() ? `Notes: ${notes.trim()}` : "",
      `Name: ${name.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const ok = () => {
    if (!name.trim()) {
      setTried(true);
      return false;
    }
    return true;
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-[0_20px_50px_-24px_rgba(14,34,64,0.35)] ring-1 ring-black/5 sm:p-8">
      <h2 className="text-2xl font-semibold text-navy">Tell Frank about your trip</h2>
      <p className="mt-1 text-sm text-ink/60">Takes a minute. You&apos;ll get a reply with ideas and a price.</p>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-navy">What would you like to see?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {INTERESTS.map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => toggle(x)}
              aria-pressed={picked.includes(x)}
              className={`rounded-full px-3.5 py-2 text-sm transition ${
                picked.includes(x) ? "bg-navy text-white" : "bg-cream text-navy hover:bg-cream/60 ring-1 ring-black/5"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-medium text-navy">
          How many days?
          <select value={days} onChange={(e) => setDays(e.target.value)} className={input}>
            {["1", "2", "3", "4", "5", "6", "7+"].map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Guests
          <select value={guests} onChange={(e) => setGuests(e.target.value)} className={input}>
            {["1", "2", "3", "4", "5", "6", "7 to 12", "More than 12"].map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Dates
          <input value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. 3 to 6 March" className={input} />
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-navy">
        Anything else? <span className="font-normal text-ink/50">(optional)</span>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Special occasions, mobility needs, places you've heard about..." className={input} />
      </label>
      <label className="mt-4 block text-sm font-medium text-navy">
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${input} ${tried && !name.trim() ? "border-red-500" : ""}`} />
      </label>
      {tried && !name.trim() && <p className="mt-2 text-sm text-red-600">Please add your name.</p>}

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => ok() && window.open(waLink(message()), "_blank", "noopener,noreferrer")}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
        >
          <WhatsAppIcon /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => {
            if (ok()) window.location.href = mailLink("Custom tour request", message());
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
