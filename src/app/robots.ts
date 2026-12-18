import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Every search engine and AI assistant may read the whole site, so Frank's tours can come up
// in Google, Bing, ChatGPT, Claude, Perplexity, Siri and Gemini answers. (Changed 18 December 2026:
// AI data collectors were blocked before; opened up on request.)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
