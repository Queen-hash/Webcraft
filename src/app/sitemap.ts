import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/site"

// Update these dates when the matching page content changes.
const UPDATED_AT = {
  home: new Date("2027-01-01"),
  order: new Date("2027-01-01"),
  demo: new Date("2027-01-01"),
  terms: new Date("2026-12-13"),
  privacy: new Date("2027-01-01"),
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: UPDATED_AT.home,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/order"),
      lastModified: UPDATED_AT.order,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/demo"),
      lastModified: UPDATED_AT.demo,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: UPDATED_AT.terms,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: UPDATED_AT.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
