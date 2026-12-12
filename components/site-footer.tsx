import Link from "next/link"
import { Github, Mail } from "lucide-react"

import { navigationItems } from "@/content/navigation"
import { profile } from "@/content/profile"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="site-container py-8 sm:py-10">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div className="space-y-1">
              <Link
                href="/#home"
                className="rounded-sm font-semibold tracking-tight text-foreground focus-visible:outline-offset-4"
              >
                Bernard Ekoli
              </Link>
              <p className="text-sm text-muted-foreground">{profile.headline}</p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {navigationItems.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`/#${id}`}
                      className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-offset-4"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-border pt-5 text-sm text-muted-foreground sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Bernard Ekoli</p>
            <div className="flex items-center gap-4">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-sm hover:text-foreground focus-visible:outline-offset-4"
              >
                <Github aria-hidden="true" className="size-4" />
                GitHub
              </a>
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 rounded-sm hover:text-foreground focus-visible:outline-offset-4"
              >
                <Mail aria-hidden="true" className="size-4" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
