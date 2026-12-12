import type { MetadataRoute } from "next"

import { getPublishedProjects } from "@/lib/projects"
import { getSiteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  if (!siteUrl) {
    return []
  }

  return [
    { url: new URL("/", `${siteUrl}/`).toString() },
    { url: new URL("/projects", `${siteUrl}/`).toString() },
    ...getPublishedProjects().map(({ slug }) => ({
      url: new URL(`/projects/${slug}`, `${siteUrl}/`).toString(),
    })),
  ]
}
