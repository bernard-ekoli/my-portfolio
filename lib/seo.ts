import type { Metadata } from "next"

import { getSiteUrl } from "@/lib/site-url"

interface PageMetadataOptions {
  title: string
  description: string
  path?: string
  type?: "website" | "article"
  image?: {
    path: string
    alt: string
  }
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  image = {
    path: "/developer-image.png",
    alt: "Bernard Ekoli, Full-Stack & Applied AI Engineer",
  },
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl()
  const canonicalUrl = siteUrl ? new URL(path, `${siteUrl}/`).toString() : undefined
  const imageUrl = siteUrl
    ? new URL(image.path, `${siteUrl}/`).toString()
    : undefined

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type,
      title,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(imageUrl
        ? {
            images: [{ url: imageUrl, alt: image.alt }],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  }
}
