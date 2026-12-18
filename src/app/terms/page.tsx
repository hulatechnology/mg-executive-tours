import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { EMAIL, PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Cancellation Policy",
  description: "Booking, payment, cancellation and liability terms for tours with MG Executive Travel & Tours, Cape Town.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms & cancellation"
      title="Terms & Cancellation Policy"
      effective="18 December 2026"
      intro={
        <>
          These terms apply to all tours and services provided by MG Executive Travel &amp; Tours (&ldquo;we&rdquo;, &ldquo;us&rdquo;), Cape
          Town, South Africa. Making a booking with us means you accept these terms.
        </>
      }
      sections={[
        {
          heading: "Bookings and quotes",
          list: [
            "You can enquire through the forms on this website, WhatsApp, phone or email.",
            "A booking is confirmed only once we have confirmed availability and price to you in writing (by email or WhatsApp).",
            "Prices on the website are “from” prices. Your exact quote depends on group size, season and itinerary, and is confirmed at booking. US dollar amounts are a guide only; we quote and charge in South African rand.",
          ],
        },
        {
          heading: "Payment",
          paras: [
            "Payment methods and schedule are confirmed in writing when your booking is confirmed. Unless your booking confirmation says otherwise, full payment is due before the tour departs.",
          ],
        },
        {
          heading: "What is included",
          list: [
            "Private transport in our vehicle and the services of your registered guide.",
            "A light lunch on tours where this is shown on the website or in your quote.",
            "Anything else listed in your booking confirmation.",
          ],
        },
        {
          heading: "What is not included",
          list: [
            "Entrance, conservation and gate fees (for example Table Mountain cableway tickets, Cape of Good Hope and Boulders Beach), unless your quote says otherwise.",
            "Optional activities such as boat cruises, wine tastings and similar extras, unless your quote says otherwise.",
            "Personal expenses, tips and travel insurance.",
          ],
        },
        {
          heading: "Cancellation by you",
          list: [
            "Please cancel as early as possible by phone, WhatsApp or email. As a small private operator, every cancelled departure affects us directly.",
            "Cancellation and refund terms are confirmed in writing with each booking. Where your itinerary includes third-party services (lodges, boat cruises, restaurants), those providers’ cancellation terms also apply.",
            "Amounts already paid to third parties on your behalf may not be refundable.",
          ],
        },
        {
          heading: "Changes or cancellation by us",
          list: [
            "We may adjust itineraries for weather, road closures, animal movements or other reasons beyond our control. We will keep the day’s length and inclusions where possible.",
            "If we have to cancel a tour entirely, we will offer you a new date or a full refund of the amounts you paid us.",
          ],
        },
        {
          heading: "Liability and insurance",
          paras: [
            "We carry the insurance required of a registered tour operator and take all reasonable care for your safety. Tours involve third-party venues, wildlife and outdoor activity, and we cannot accept liability for matters outside our reasonable control. We strongly recommend comprehensive travel insurance that covers cancellation, medical expenses and activities.",
          ],
        },
        {
          heading: "Your responsibilities",
          list: [
            "Be ready at the agreed pickup time. Long delays may shorten the tour.",
            "Follow your guide’s safety instructions at all times, especially around wildlife.",
            "Tell us about any medical or mobility needs before the tour so we can plan for them.",
          ],
        },
        {
          heading: "Governing law",
          paras: ["These terms are governed by the laws of the Republic of South Africa."],
        },
        {
          heading: "Contact",
          paras: [
            <>
              Questions about these terms:{" "}
              <a href={`mailto:${EMAIL}`} className="font-medium text-navy underline underline-offset-4">
                {EMAIL}
              </a>{" "}
              · {PHONE}
            </>,
          ],
        },
      ]}
    />
  );
}
