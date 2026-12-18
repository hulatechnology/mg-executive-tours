import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { tours } from "@/data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tours", "/custom-tours", "/about", "/faq", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...tours.map((t) => ({ url: `${SITE_URL}/tours/${t.slug}`, priority: 0.9 })),
  ];
}
