import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import type { Project } from "@/types/project"

interface ProjectNavigationProps {
  previousProject: Project
  nextProject: Project
}

export function ProjectNavigation({
  previousProject,
  nextProject,
}: ProjectNavigationProps) {
  return (
    <nav aria-label="Project case studies" className="space-y-6 border-t border-border pt-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to all projects
      </Link>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href={`/projects/${previousProject.slug}`}
          className="group rounded-lg border border-border p-4 transition-colors hover:bg-accent focus-visible:outline-offset-4"
          aria-label={`Previous project: ${previousProject.name}`}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Previous project
          </span>
          <span className="mt-2 flex items-center gap-2 font-medium">
            <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-1" />
            {previousProject.name}
          </span>
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group rounded-lg border border-border p-4 text-left transition-colors hover:bg-accent focus-visible:outline-offset-4 sm:text-right"
          aria-label={`Next project: ${nextProject.name}`}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Next project
          </span>
          <span className="mt-2 flex items-center justify-end gap-2 font-medium">
            {nextProject.name}
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </nav>
  )
}
