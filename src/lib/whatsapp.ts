import { EMAIL } from "@/lib/site";
import { formatRand, formatUsd } from "@/lib/price";
import type { Tour } from "@/data/types";

// WhatsApp number in international format, no + or spaces.
export const WHATSAPP_NUMBER = "27738995182";

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject: string, body: string): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// The price as the guest saw it on the site, so Frank knows what they're expecting.
export function priceText(t: Tour): string {
  const unit = t.priceUnit ? ` ${t.priceUnit}` : "";
  const single = t.singleZAR ? `. Single supplement (travelling alone): ${formatRand(t.singleZAR)} per person / about ${formatUsd(t.singleZAR)}` : "";
  return (t.specialZAR
    ? `Special ${formatRand(t.specialZAR)} / about ${formatUsd(t.specialZAR)} (usually ${formatRand(t.fromZAR)})${unit}`
    : `From ${formatRand(t.fromZAR)} / about ${formatUsd(t.fromZAR)}${unit}`) + single;
}

export function tourQuestion(t: Tour): string {
  return [
    `Hi Frank! I have a question about the ${t.name}.`,
    "",
    `Duration: ${t.duration}`,
    `Price shown: ${priceText(t)}`,
    "",
    "My question: ",
  ].join("\n");
}

export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-ZA", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function guestsText(guests: number): string {
  return guests >= 7 ? "7 or more (custom quote)" : String(guests);
}

export interface Enquiry {
  tour: Tour | null; // null = custom tour or not sure yet
  tourLabel?: string; // used when tour is null
  date: string; // yyyy-mm-dd, may be empty
  guests: number;
  pickup: string;
  name: string;
  email: string;
  message?: string;
}

export function enquiryMessage(e: Enquiry, opening: string): string {
  return [
    opening,
    "",
    `Tour: ${e.tour ? e.tour.name : e.tourLabel}`,
    ...(e.tour ? [`Duration: ${e.tour.duration}`, `Price shown: ${priceText(e.tour)}`] : []),
    `Date: ${e.date ? formatLongDate(e.date) : "Flexible"}`,
    `Guests: ${guestsText(e.guests)}`,
    `Pickup: ${e.pickup.trim() || "To be confirmed"}`,
    `Name: ${e.name.trim()}`,
    ...(e.email.trim() ? [`Email: ${e.email.trim()}`] : []),
    ...(e.message?.trim() ? ["", `Message: ${e.message.trim()}`] : []),
    "",
    e.date ? "Is this date available?" : "Could you let me know your availability and price?",
  ].join("\n");
}

export const BOOKING_OPENING = "Hi Frank! I'd like to book a tour.";
export const ENQUIRY_OPENING = "Hi Frank! I'd like to enquire about a tour.";
