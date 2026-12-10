import type { Tour } from "@/data/types";
import type { Faq } from "@/data/faqs";
import { currentPrice } from "@/data/tours";
import { EMAIL, PHONE_TEL, SITE_NAME, SITE_URL, SOCIAL, OWNER } from "@/lib/site";

const BUSINESS_ID = `${SITE_URL}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/site/logo-icon.webp`,
    image: `${SITE_URL}/images/site/table-mountain-sunset-bloubergstrand.webp`,
    telephone: PHONE_TEL,
    email: EMAIL,
    founder: { "@type": "Person", name: OWNER },
    priceRange: "R3,250 - R11,900",
    address: { "@type": "PostalAddress", addressLocality: "Cape Town", addressRegion: "Western Cape", addressCountry: "ZA" },
    areaServed: [
      { "@type": "City", name: "Cape Town" },
      { "@type": "AdministrativeArea", name: "Western Cape" },
    ],
    sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.airbnb],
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
