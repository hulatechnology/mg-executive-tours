import type { Tour } from "@/data/types";
import type { Faq } from "@/data/faqs";
import { currentPrice } from "@/data/tours";
import { reviews } from "@/data/reviews";
import { ADDRESS, EMAIL, PHONE_TEL, SITE_NAME, SITE_URL, SOCIAL, OWNER, TAGLINE } from "@/lib/site";

const BUSINESS_ID = `${SITE_URL}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/site/logo-full.webp`,
    image: `${SITE_URL}/images/site/table-mountain-sunset-bloubergstrand.webp`,
    telephone: PHONE_TEL,
    email: EMAIL,
    slogan: TAGLINE,
    foundingDate: "2024",
    founder: { "@type": "Person", name: OWNER, jobTitle: "Founder and tour guide" },
    priceRange: "R3,250 - R11,850",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${ADDRESS.street}, ${ADDRESS.suburb}`,
      addressLocality: ADDRESS.city,
      addressRegion: "Western Cape",
      postalCode: ADDRESS.postcode,
      addressCountry: "ZA",
    },
    areaServed: [
      { "@type": "City", name: "Cape Town" },
      { "@type": "AdministrativeArea", name: "Western Cape" },
    ],
    sameAs: [SOCIAL.google, SOCIAL.facebook, SOCIAL.instagram, SOCIAL.airbnb],
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: toIsoDate(r.date),
      reviewBody: r.text,
      reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
    })),
  };
}

export function tourSchema(t: Tour) {
  const url = `${SITE_URL}/tours/${t.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: t.name,
    description: t.seoDescription,
    url,
    image: `${SITE_URL}${t.image.src}`,
    touristType: t.categories,
    itinerary: {
      "@type": "ItemList",
      itemListElement: t.highlights.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h })),
    },
    provider: { "@id": BUSINESS_ID },
    offers: {
      "@type": "Offer",
      price: String(currentPrice(t)),
      priceCurrency: "ZAR",
      url,
      availability: "https://schema.org/InStock",
    },
  };
}

// "31 October 2026" -> "2026-10-31"
function toIsoDate(d: string) {
  const parsed = new Date(`${d} 12:00 UTC`);
  return isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}
