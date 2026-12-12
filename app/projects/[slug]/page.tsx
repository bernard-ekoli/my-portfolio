import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Navigation } from "@/components/navigation"
import { ProjectCaseStudy } from "@/components/projects/project-case-study"
import { ProjectNavigation } from "@/components/projects/project-navigation"
import { ProjectStructuredData } from "@/components/seo/structured-data"
import { createPageMetadata } from "@/lib/seo"
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
} from "@/lib/projects"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPublishedProjects().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getPublishedProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return createPageMetadata({
    title: `${project.name} — Project Case Study | Bernard Ekoli`,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: "article",
    ...(project.image
      ? {
          image: {
            path: project.image.src,
            alt: project.image.alt,
          },
        }
      : {}),
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const publishedProjects = getPublishedProjects()
  const projectIndex = publishedProjects.findIndex((entry) => entry.slug === slug)

  if (projectIndex === -1) {
    notFound()
  }

  const project = publishedProjects[projectIndex]
  const previousProject =
    publishedProjects[(projectIndex - 1 + publishedProjects.length) % publishedProjects.length]
  const nextProject = publishedProjects[(projectIndex + 1) % publishedProjects.length]

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-background">
        <ProjectStructuredData project={publishedProjects[projectIndex]} />
        <ProjectCaseStudy project={project} />
        <div className="site-container max-w-5xl pb-16 sm:pb-20">
          <ProjectNavigation
            previousProject={previousProject}
            nextProject={nextProject}
          />
        </div>
      </main>
    </>
  )
}
