import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search engines and AI search assistants may read the site. Bots that only collect data to train
// AI models are blocked. (A choice for the client; change here if they prefer otherwise.)
const TRAINING_BOTS = ["GPTBot", "CCBot", "Google-Extended", "ClaudeBot", "anthropic-ai", "Bytespider", "meta-externalagent", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
