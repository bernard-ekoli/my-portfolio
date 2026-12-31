import { ExternalLink, Github } from "lucide-react"

import { getProjectRepositories, getProjectStatusLabel } from "@/lib/projects"
import type { Project, ProjectImage, TechnologyStatus } from "@/types/project"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ProjectGallery } from "@/components/projects/project-gallery"
import { ProjectPreview } from "@/components/projects/project-preview"

interface ProjectCaseStudyProps {
  project: Project
}

function ContentSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4 border-t border-border pt-7 sm:pt-9">
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      {children}
    </section>
  )
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {features.map((feature) => (
        <li
          key={feature}
          className="rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-card-foreground"
        >
          {feature}
        </li>
      ))}
    </ul>
  )
}

function TechnologyGroup({
  label,
  status,
  technologies,
}: {
  label: string
  status: TechnologyStatus
  technologies: Project["technologies"]
}) {
  const matchingTechnologies = technologies.filter((technology) => technology.status === status)

  if (matchingTechnologies.length === 0) {
    return null
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
      <div className="flex flex-wrap gap-2">
        {matchingTechnologies.map((technology) => (
          <Badge key={technology.name} variant="outline">
            {technology.name}
          </Badge>
        ))}
      </div>
    </div>
  )
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const { caseStudy } = project
  const architecture = caseStudy.architecture
  const repositories = getProjectRepositories(project)
  const implementedFeatures =
    caseStudy.implementedFeatures?.filter((feature) => feature.trim()) ?? []
  const plannedFeatures =
    caseStudy.plannedFeatures?.filter((feature) => feature.trim()) ?? []
  const engineeringDecisions =
    caseStudy.engineeringDecisions?.filter((decision) => decision.trim()) ?? []
  const technicalChallenges =
    caseStudy.technicalChallenges?.filter((challenge) => challenge.trim()) ?? []
  const architectureDetails =
    architecture?.details.filter((detail) => detail.trim()) ?? []
  const images = [project.image, ...project.gallery].filter(
    (image): image is ProjectImage => image !== null
  )

  return (
    <article className="section-space">
      <div className="site-container max-w-5xl">
        <header className="space-y-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline">{project.category}</Badge>
              <Badge variant={project.status === "live" ? "default" : "secondary"}>
                {getProjectStatusLabel(project.status)}
              </Badge>
            </div>
            <h1 className="break-words text-4xl font-semibold tracking-tight sm:text-5xl">
              {project.name}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          <div className="grid gap-6 border-y border-border py-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">My role</p>
              <p className="mt-2 text-sm font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Project type</p>
              <p className="mt-2 text-sm font-medium">
                {project.projectType === "personal-product" ? "Personal product" : "Client project"}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Category</p>
              <p className="mt-2 text-sm font-medium">{project.category}</p>
            </div>
          </div>

          {images.length > 0 ? (
            <ProjectGallery project={project} images={images} />
          ) : (
            <ProjectPreview project={project} priority />
          )}

          {(project.liveUrl || repositories.length > 0) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live website
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </Button>
              )}
              {repositories.map((repository) => (
                <Button key={repository.url} asChild variant="outline">
                  <a href={repository.url} target="_blank" rel="noopener noreferrer">
                    {repository.label}{repository.private ? " (private)" : ""}
                    <Github aria-hidden="true" className="size-4" />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </header>

        <div className="mt-12 space-y-9 sm:mt-16 sm:space-y-11">
          {caseStudy.overview?.trim() && (
            <ContentSection title="Project overview">
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {caseStudy.overview}
              </p>
            </ContentSection>
          )}

          {caseStudy.problem?.trim() && (
            <ContentSection title="The problem">
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {caseStudy.problem}
              </p>
            </ContentSection>
          )}

          {caseStudy.solution?.trim() && (
            <ContentSection
              title={project.status === "in-development" ? "Product direction" : "The solution"}
            >
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {caseStudy.solution}
              </p>
            </ContentSection>
          )}

          {implementedFeatures.length > 0 && (
            <ContentSection title="Implemented features">
              <FeatureList features={implementedFeatures} />
            </ContentSection>
          )}

          {plannedFeatures.length > 0 && (
            <ContentSection title="Planned and in-development features">
              <p className="text-sm text-muted-foreground">
                These capabilities are planned or in development and are not presented as completed.
              </p>
              <FeatureList features={plannedFeatures} />
            </ContentSection>
          )}

          {architecture && architectureDetails.length > 0 && (
            <ContentSection title="Technical architecture">
              <p className="text-sm font-medium text-muted-foreground">
                {architecture.label}
              </p>
              <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-muted-foreground">
                {architectureDetails.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </ContentSection>
          )}

          {engineeringDecisions.length > 0 && (
            <ContentSection title="Engineering decisions">
              <FeatureList features={engineeringDecisions} />
            </ContentSection>
          )}

          {technicalChallenges.length > 0 && (
            <ContentSection title="Technical challenges">
              <FeatureList features={technicalChallenges} />
            </ContentSection>
          )}

          {project.technologies.length > 0 && (
            <ContentSection title="Technology stack">
              <div className="space-y-5">
                <TechnologyGroup
                  label="Implemented technologies"
                  status="implemented"
                  technologies={project.technologies}
                />
                <TechnologyGroup
                  label="Current technical direction"
                  status="current-direction"
                  technologies={project.technologies}
                />
                <TechnologyGroup
                  label="Planned integrations"
                  status="planned"
                  technologies={project.technologies}
                />
              </div>
            </ContentSection>
          )}

          {caseStudy.currentDevelopmentFocus?.trim() && (
            <ContentSection title="Current development focus">
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                {caseStudy.currentDevelopmentFocus}
              </p>
            </ContentSection>
          )}

        </div>
      </div>
    </article>
  )
}
