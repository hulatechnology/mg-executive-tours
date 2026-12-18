import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { EMAIL, OWNER, PHONE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy (POPIA)",
  description: "How MG Executive Travel & Tours handles your personal information under the Protection of Personal Information Act (POPIA).",
  alternates: { canonical: "/privacy" },
};

const mail = (
  <a href={`mailto:${EMAIL}`} className="font-medium text-navy underline underline-offset-4">
    {EMAIL}
  </a>
);

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy policy"
      title="Privacy Policy (POPIA)"
      effective="18 December 2026"
      intro={
        <>
          MG Executive Travel &amp; Tours (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting your
          personal information in line with the Protection of Personal Information Act, 4 of 2013 (POPIA). This policy explains what
          information we receive, why we use it, and the rights you have over it.
        </>
      }
      sections={[
        {
          heading: "Who we are",
          paras: [
            <>
              MG Executive Travel &amp; Tours is a private tour operator based in Cape Town, South Africa, run by {OWNER}. Email: {mail} ·
              Phone: {PHONE}
            </>,
          ],
        },
        {
          heading: "Information we receive",
          list: [
            <>
              <strong>Enquiries and bookings.</strong> The booking and enquiry forms on this website do not store anything. When you press
              send, they open WhatsApp or your email app with your message filled in, and nothing reaches us until you send it from there.
              That message can include your name, email address, the tour, date, number of guests, pickup address and any notes you add.
            </>,
            <>
              <strong>Messages you send us directly</strong> by WhatsApp, phone or email.
            </>,
            <>
              <strong>Server logs.</strong> Our hosting provider keeps standard access logs for security and to keep the website running.
            </>,
          ],
        },
        {
          heading: "Why we use your information",
          list: [
            "To reply to your enquiry, prepare a quote and run your tour, based on the consent you give when you contact us.",
            "To keep the website secure and working.",
            "We do not sell, rent or trade your personal information, and we do not use it for unrelated marketing.",
          ],
        },
        {
          heading: "Who we share it with",
          paras: [
            "Your messages reach us through WhatsApp or email, and those services' own privacy policies apply to them. When your tour includes a third party, such as a lodge, boat cruise or restaurant, we share only the details they need to host you. We share your information with no one else except where the law requires it.",
          ],
        },
        {
          heading: "Storage and retention",
          paras: [
            "We keep your messages only for as long as we need them to handle your enquiry or booking, and then delete them.",
          ],
        },
        {
          heading: "Cookies",
          paras: ["This website does not set tracking or advertising cookies."],
        },
        {
          heading: "Your rights under POPIA",
          paras: [
            <>
              You may ask us at any time to confirm what personal information we hold about you, to correct it, to delete it, or to object
              to how we use it. Email {mail} and we will respond within a reasonable time. You also have the right to lodge a complaint
              with the{" "}
              <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" className="font-medium text-navy underline underline-offset-4">
                Information Regulator of South Africa
              </a>
              .
            </>,
          ],
        },
        {
          heading: "Changes to this policy",
          paras: ["If we change this policy, we will post the updated version on this page with a new effective date."],
        },
        {
          heading: "Questions",
          paras: [<>Any questions about this policy or your information can be sent to {mail}.</>],
        },
      ]}
    />
  );
}
