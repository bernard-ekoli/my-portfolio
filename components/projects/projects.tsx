import { ExternalLink } from "lucide-react"

import { ProjectCard } from "@/components/projects/project-card"
import { getFeaturedProjects } from "@/lib/projects"

export function Projects() {
  const projects = getFeaturedProjects()

  return (
    <section id="projects" className="section-space">
      <div className="site-container">
        <div className="mb-9 max-w-2xl space-y-3 sm:mb-12">
          <h2 className="section-heading text-foreground">Things I&apos;ve built.</h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Personal products, applied AI systems and client applications.
          </p>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="/projects"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View all projects (opens in a new tab)"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-offset-4"
          >
            View all projects
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
