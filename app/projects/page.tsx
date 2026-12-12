import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Navigation } from "@/components/navigation"
import { ProjectCard } from "@/components/projects/project-card"
import {
  getProjectStatusLabel,
  getPublishedProjects,
} from "@/lib/projects"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Projects | Bernard Ekoli",
  description:
    "Explore published software products and client applications built by Bernard Ekoli.",
  path: "/projects",
})

interface ProjectsPageProps {
  searchParams: Promise<{
    category?: string | string[]
    status?: string | string[]
  }>
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const publishedProjects = getPublishedProjects()
  const categories = [...new Set(publishedProjects.map((project) => project.category))]
  const availableStatuses = [...new Set(publishedProjects.map((project) => project.status))]
  const query = await searchParams
  const requestedCategory =
    typeof query.category === "string" && categories.includes(query.category)
      ? query.category
      : ""
  const requestedStatus =
    typeof query.status === "string" &&
    availableStatuses.some((status) => status === query.status)
      ? query.status
      : ""
  const filteredProjects = publishedProjects.filter(
    (project) =>
      (!requestedCategory || project.category === requestedCategory) &&
      (!requestedStatus || project.status === requestedStatus)
  )

  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-background">
        <section className="section-space">
          <div className="site-container">
            <div className="mb-8 space-y-5">
              <Link
                href="/#home"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to home
              </Link>
              <div className="max-w-2xl space-y-3">
                <h1 className="section-heading text-foreground">Projects</h1>
                <p className="text-base leading-relaxed text-muted-foreground">
                  A collection of published personal products and client applications.
                </p>
                <p className="text-sm text-muted-foreground">
                  {publishedProjects.length} published{" "}
                  {publishedProjects.length === 1 ? "project" : "projects"}
                </p>
              </div>
            </div>

            <form
              action="/projects"
              method="get"
              className="mb-8 flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-end"
            >
              <div className="grid flex-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="project-category" className="text-sm font-medium">
                    Category
                  </label>
                  <select
                    id="project-category"
                    name="category"
                    defaultValue={requestedCategory}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">All categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="project-status" className="text-sm font-medium">
                    Status
                  </label>
                  <select
                    id="project-status"
                    name="status"
                    defaultValue={requestedStatus}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">All statuses</option>
                    {availableStatuses.map((status) => (
                      <option key={status} value={status}>
                        {getProjectStatusLabel(status)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Apply filters
              </button>
            </form>

            <p className="mb-5 text-sm text-muted-foreground">
              Showing {filteredProjects.length} of {publishedProjects.length} published{" "}
              {publishedProjects.length === 1 ? "project" : "projects"}
            </p>

            {filteredProjects.length > 0 ? (
              <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-border bg-card p-6 text-muted-foreground">
                No published projects match these filters.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
