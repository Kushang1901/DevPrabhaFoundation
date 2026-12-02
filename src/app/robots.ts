import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dpf.org.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: ["Googlebot", "Googlebot-Image", "Bingbot"],
        allow: [
          "/",
          "/favicon.ico",
          "/icon-48x48.png",
          "/icon-96x96.png",
          "/icon-192x192.png",
          "/apple-touch-icon.png",
        ],
        disallow: ["/api/"],
      },
      // Explicit permissions for AI / Answer / Generative Engine crawlers (AEO & GEO)
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "Google-Extended",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/llms.txt"],
        disallow: ["/api/"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
