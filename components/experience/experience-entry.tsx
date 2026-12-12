import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { getPublishedProjectById } from "@/lib/projects"
import type { ExperienceEntry } from "@/types/experience"

export function ExperienceEntryView({ entry }: { entry: ExperienceEntry }) {
  const associatedProjects = entry.associatedProjectIds
    .map((projectId) => getPublishedProjectById(projectId))
    .filter((project) => project !== undefined)

  const period = entry.current
    ? `${entry.startDate} — Present`
    : entry.endDate
      ? `${entry.startDate} — ${entry.endDate}`
      : entry.startDate

  return (
    <article className="grid gap-5 border-t border-border py-7 md:grid-cols-[14rem_1fr] md:gap-8 md:py-9">
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {period}
        </p>
        {entry.workArrangement && (
          <Badge variant="outline">{entry.workArrangement}</Badge>
        )}
      </div>
      <div className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {entry.role}
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            {entry.organization}
          </p>
        </div>
        <p className="max-w-3xl leading-relaxed text-muted-foreground">
          {entry.description}
        </p>
        {entry.responsibilities.length > 0 && (
          <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-muted-foreground">
            {entry.responsibilities.map((responsibility) => (
              <li key={responsibility} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {responsibility}
              </li>
            ))}
          </ul>
        )}
        {associatedProjects.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {associatedProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {project.name}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
