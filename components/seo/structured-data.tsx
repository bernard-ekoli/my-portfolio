import { profile } from "@/content/profile"
import type { Project } from "@/types/project"
import { getSiteUrl } from "@/lib/site-url"

function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function PortfolioStructuredData() {
  const siteUrl = getSiteUrl()
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Bernard Edet Ekoli",
    jobTitle: profile.headline,
    description: profile.description,
    email: `mailto:${profile.links.email}`,
    sameAs: [profile.links.github],
    ...(siteUrl ? { url: siteUrl } : {}),
  }
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bernard Ekoli — Portfolio",
    description:
      "Portfolio of Bernard Edet Ekoli, Full-Stack & Applied AI Engineer.",
    ...(siteUrl ? { url: siteUrl } : {}),
    creator: { "@type": "Person", name: person.name },
  }

  return (
    <>
      {[person, website].map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
        />
      ))}
    </>
  )
}

export function ProjectStructuredData({ project }: { project: Project }) {
  const siteUrl = getSiteUrl()
  const data = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    author: {
      "@type": "Person",
      name: "Bernard Edet Ekoli",
    },
    ...(siteUrl
      ? { url: new URL(`/projects/${project.slug}`, `${siteUrl}/`).toString() }
      : {}),
    ...(project.technologies.length > 0
      ? { keywords: project.technologies.map(({ name }) => name).join(", ") }
      : {}),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  )
}
