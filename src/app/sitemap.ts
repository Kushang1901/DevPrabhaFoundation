import type { MetadataRoute } from "next";
import { PROJECTS, WORKING_AREAS, GALLERY_IMAGES, FOUNDERS } from "@/data";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dpf.org.in";

function toLocalSitemapImage(img: string): string | null {
  if (!img) return null;
  // Exclude external third-party URLs (e.g. Unsplash URLs with unescaped '&')
  if (img.startsWith("http://") || img.startsWith("https://")) {
    return img.startsWith(BASE_URL) ? img.replace(/&/g, "&amp;") : null;
  }
  const path = img.startsWith("/") ? img : `/${img}`;
  return `${BASE_URL}${path}`.replace(/&/g, "&amp;");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const galleryImgs = GALLERY_IMAGES.map((g) => toLocalSitemapImage(g.src)).filter(
    (u): u is string => Boolean(u)
  );
  const projectImgs = PROJECTS.map((p) => toLocalSitemapImage(p.image)).filter(
    (u): u is string => Boolean(u)
  );
  const activityImgs = WORKING_AREAS.map((a) => toLocalSitemapImage(a.image)).filter(
    (u): u is string => Boolean(u)
  );

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${BASE_URL}/images/logo_title.webp`,
        `${BASE_URL}/images/Aboutus.webp`,
        `${BASE_URL}/images/slider1.webp`,
        `${BASE_URL}/images/medicalcamp.webp`,
      ],
    },
    {
      url: `${BASE_URL}/donate`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${BASE_URL}/images/logo_title.webp`],
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: projectImgs,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${BASE_URL}/images/Aboutus.webp`],
    },
    {
      url: `${BASE_URL}/activities`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: activityImgs,
    },
    {
      url: `${BASE_URL}/join`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.75,
      images: galleryImgs,
    },
    {
      url: `${BASE_URL}/impact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/news`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...FOUNDERS.map((leader) => ({
      url: `${BASE_URL}/leadership/${leader.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
