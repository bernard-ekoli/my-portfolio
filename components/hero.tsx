import Image from "next/image"
import { Github, Mail } from "lucide-react"

import { profile } from "@/content/profile"
import { Button } from "@/components/ui/button"
import { getPrimaryResume } from "@/lib/resumes"

export function Hero() {
  const primaryResume = getPrimaryResume()

  return (
    <section id="home" aria-labelledby="hero-heading" className="section-space">
      <div className="site-container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div className="order-1 space-y-6 sm:space-y-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
              {profile.availability}
            </p>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="max-w-3xl text-[clamp(2.75rem,6.5vw,5rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-foreground"
              >
                <span className="block text-lg font-medium leading-normal tracking-normal text-muted-foreground sm:text-xl">
                  {profile.introduction}
                </span>
                {profile.displayName}
              </h1>
              <p className="text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.description}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button size="lg" asChild className="font-medium">
                <a href="#projects">Explore my work</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href={primaryResume.available ? primaryResume.filePath : "#resume"}
                  target={primaryResume.available ? "_blank" : undefined}
                  rel={primaryResume.available ? "noopener noreferrer" : undefined}
                  aria-label={
                    primaryResume.available
                      ? `View ${primaryResume.title} résumé (opens in a new tab)`
                      : "View résumé options"
                  }
                >
                  View résumé
                </a>
              </Button>
            </div>
            <a
              href="#resume"
              className="inline-flex rounded-sm text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-offset-4"
            >
              Browse role-specific résumés
            </a>

            <div role="group" aria-label="Social links" className="flex items-center gap-1">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github aria-hidden="true" className="size-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${profile.links.email}`} aria-label="Email Bernard">
                  <Mail aria-hidden="true" className="size-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="order-2 mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:mx-0 lg:ml-auto lg:max-w-[24rem]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <Image
                src="/developer-image.png"
                alt="Portrait of Bernard Ekoli"
                fill
                priority
                sizes="(max-width: 639px) min(80vw, 18rem), (max-width: 1023px) 20rem, 24rem"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-5 sm:mt-14 sm:flex sm:items-center sm:gap-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:mb-0">
            Core stack
          </p>
          <ul
            aria-label="Core technologies"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-foreground sm:gap-x-7"
          >
            {profile.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
