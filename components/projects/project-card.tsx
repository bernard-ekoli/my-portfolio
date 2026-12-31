import Link from "next/link"
import { ArrowUpRight, ExternalLink, Github } from "lucide-react"

import type { Project } from "@/types/project"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { getProjectRepositories, getProjectStatusLabel } from "@/lib/projects"
import { ProjectPreview } from "@/components/projects/project-preview"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const repositories = getProjectRepositories(project)
  const isObeten = project.id === "obeten"
  const technologies = isObeten
    ? ["Next.js", "Python", "FastAPI", "Groq LLM integration"]
    : project.technologies.slice(0, 4).map((technology) => technology.name)

  return (
    <div className="project-card-shell">
      <Card className="project-card h-full overflow-hidden p-0">
        <ProjectPreview project={project} />
        <CardHeader className="gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted-foreground">{project.category}</p>
            <Badge variant={project.status === "live" ? "default" : "secondary"}>
              {getProjectStatusLabel(project.status)}
            </Badge>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {project.name}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>
        </CardHeader>
        <CardContent className="mt-auto space-y-5 px-5 pb-5 sm:px-6 sm:pb-6">
          <div className="flex flex-wrap gap-2" aria-label="Technologies">
            {technologies.map((technology) => (
              <Badge key={technology} variant="outline">
                {technology}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border pt-4">
            <Button asChild size="sm">
              <Link href={`/projects/${project.slug}`}>
                View case study
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            {project.liveUrl && (
              <Button asChild size="sm" variant="outline">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live website
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </Button>
            )}
            {repositories.map((repository) => (
              <Button key={repository.url} asChild size="sm" variant="ghost">
                <a href={repository.url} target="_blank" rel="noopener noreferrer">
                  {repository.label}{repository.private ? " (private)" : ""}
                  <Github aria-hidden="true" className="size-4" />
                </a>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
