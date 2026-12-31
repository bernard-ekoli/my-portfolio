import { existsSync, statSync } from "node:fs"
import path from "node:path"

import projectConfigJson from "@/content/projects.json"
import type {
  Project,
  ProjectImage,
  ProjectStatus,
  ProjectType,
  ProjectsConfig,
  TechnologyStatus,
} from "@/types/project"

const projectStatuses: ProjectStatus[] = ["live", "in-development"]
const projectTypes: ProjectType[] = ["personal-product", "client-project"]
const technologyStatuses: TechnologyStatus[] = [
  "implemented",
  "current-direction",
  "planned",
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

function validateExternalUrl(value: unknown, field: string, projectId: string) {
  if (value === null) {
    return
  }

  if (typeof value !== "string") {
    throw new Error(`Project "${projectId}" has an invalid ${field}; use a URL or null.`)
  }

  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Project "${projectId}" has an invalid ${field} URL: ${value}`)
  }

  if (!["http:", "https:"].includes(url.protocol) || !url.hostname) {
    throw new Error(`Project "${projectId}" has an invalid ${field} URL: ${value}`)
  }
}

function validateImagePath(image: ProjectImage, projectId: string) {
  if (!image.src.startsWith("/") || image.src.startsWith("//")) {
    throw new Error(`Project "${projectId}" image path must start with a single "/": ${image.src}`)
  }

  const publicDirectory = path.resolve(process.cwd(), "public")
  const resolvedPath = path.resolve(publicDirectory, image.src.slice(1))
  const relativePath = path.relative(publicDirectory, resolvedPath)

  if (
    relativePath.startsWith("..") ||
    path.isAbsolute(relativePath) ||
    !existsSync(resolvedPath) ||
    !statSync(resolvedPath).isFile()
  ) {
    throw new Error(`Project "${projectId}" references a missing public image: ${image.src}`)
  }
}

function validateImage(value: unknown, projectId: string, field: string) {
  if (!isRecord(value)) {
    throw new Error(`Project "${projectId}" has an invalid ${field} image; provide src and alt text.`)
  }

  const src = value.src
  const alt = value.alt
  if (!isNonEmptyString(src) || !isNonEmptyString(alt)) {
    throw new Error(`Project "${projectId}" has an invalid ${field} image; provide src and alt text.`)
  }

  if (value.caption !== undefined && value.caption !== null && typeof value.caption !== "string") {
    throw new Error(`Project "${projectId}" has an invalid ${field} image caption.`)
  }

  const image: ProjectImage = {
    src,
    alt,
    ...(typeof value.caption === "string" ? { caption: value.caption } : {}),
  }
  validateImagePath(image, projectId)
}

function validateTechnology(value: unknown, projectId: string) {
  if (!isRecord(value) || !isNonEmptyString(value.name)) {
    throw new Error(`Project "${projectId}" has an invalid technology entry.`)
  }

  if (!technologyStatuses.some((status) => status === value.status)) {
    throw new Error(`Project "${projectId}" has an invalid technology status.`)
  }
}

function validateOptionalText(value: unknown, field: string, projectId: string) {
  if (value !== undefined && value !== null && typeof value !== "string") {
    throw new Error(`Project "${projectId}" has an invalid caseStudy.${field}; use text or null.`)
  }
}

function validateOptionalTextList(value: unknown, field: string, projectId: string) {
  if (
    value !== undefined &&
    value !== null &&
    (!Array.isArray(value) || !value.every((item) => typeof item === "string"))
  ) {
    throw new Error(`Project "${projectId}" has an invalid caseStudy.${field}; use a text array or null.`)
  }
}

function validateCaseStudy(value: unknown, projectId: string) {
  if (!isRecord(value)) {
    throw new Error(`Project "${projectId}" is missing its caseStudy object.`)
  }

  for (const field of ["overview", "problem", "solution", "currentDevelopmentFocus"]) {
    validateOptionalText(value[field], field, projectId)
  }

  for (const field of [
    "implementedFeatures",
    "plannedFeatures",
    "engineeringDecisions",
    "technicalChallenges",
  ]) {
    validateOptionalTextList(value[field], field, projectId)
  }

  const architecture = value.architecture
  if (architecture !== undefined && architecture !== null) {
    if (
      !isRecord(architecture) ||
      !isNonEmptyString(architecture.label) ||
      !Array.isArray(architecture.details) ||
      !architecture.details.every((detail) => typeof detail === "string")
    ) {
      throw new Error(`Project "${projectId}" has an invalid caseStudy.architecture.`)
    }
  }
}

function validateProject(value: unknown, index: number): asserts value is Project {
  if (!isRecord(value)) {
    throw new Error(`Project at index ${index} must be an object.`)
  }

  const projectId = isNonEmptyString(value.id) ? value.id : `index ${index}`
  const requiredTextFields = [
    "id",
    "slug",
    "name",
    "category",
    "role",
    "description",
  ]

  for (const field of requiredTextFields) {
    if (!isNonEmptyString(value[field])) {
      throw new Error(`Project at ${projectId} is missing required field "${field}".`)
    }
  }

  if (typeof value.published !== "boolean") {
    throw new Error(`Project "${projectId}" is missing the required boolean "published" field.`)
  }

  if (!projectStatuses.some((status) => status === value.status)) {
    throw new Error(`Project "${projectId}" has an invalid development status.`)
  }

  if (!projectTypes.some((type) => type === value.projectType)) {
    throw new Error(`Project "${projectId}" has an invalid projectType.`)
  }

  if (!Array.isArray(value.technologies)) {
    throw new Error(`Project "${projectId}" technologies must be an array.`)
  }
  value.technologies.forEach((technology) => validateTechnology(technology, projectId))

  if (!("image" in value) || (value.image !== null && value.image !== undefined)) {
    validateImage(value.image, projectId, "image")
  }

  if (!Array.isArray(value.gallery)) {
    throw new Error(`Project "${projectId}" gallery must be an array.`)
  }
  value.gallery.forEach((image, imageIndex) => {
    validateImage(image, projectId, `gallery[${imageIndex}]`)
  })

  validateExternalUrl(value.liveUrl, "liveUrl", projectId)
  validateExternalUrl(value.repositoryUrl, "repositoryUrl", projectId)
  if (value.repositories !== undefined) {
    if (!Array.isArray(value.repositories)) {
      throw new Error(`Project "${projectId}" repositories must be an array.`)
    }
    value.repositories.forEach((repository, repositoryIndex) => {
      if (
        !isRecord(repository) ||
        !isNonEmptyString(repository.label) ||
        !isNonEmptyString(repository.url) ||
        typeof repository.private !== "undefined" && typeof repository.private !== "boolean"
      ) {
        throw new Error(`Project "${projectId}" has an invalid repository at index ${repositoryIndex}.`)
      }
      validateExternalUrl(repository.url, `repositories[${repositoryIndex}]`, projectId)
    })
  }
  validateCaseStudy(value.caseStudy, projectId)
}

function validateProjectsConfig(value: unknown): asserts value is ProjectsConfig {
  if (!isRecord(value) || !Array.isArray(value.projects) || !Array.isArray(value.featuredProjects)) {
    throw new Error("content/projects.json must contain featuredProjects and projects arrays.")
  }

  const projects: Project[] = []
  value.projects.forEach((project, index) => {
    validateProject(project, index)
    projects.push(project)
  })
  const ids = new Set<string>()
  const slugs = new Set<string>()
  for (const project of projects) {
    if (ids.has(project.id)) {
      throw new Error(`Duplicate project id "${project.id}" in content/projects.json.`)
    }
    if (slugs.has(project.slug)) {
      throw new Error(`Duplicate project slug "${project.slug}" in content/projects.json.`)
    }
    ids.add(project.id)
    slugs.add(project.slug)
  }

  const featuredIds: string[] = []
  for (const id of value.featuredProjects) {
    if (!isNonEmptyString(id)) {
      throw new Error("featuredProjects must contain project ID strings.")
    }
    featuredIds.push(id)
  }

  const projectsById = new Map(projects.map((project) => [project.id, project]))
  const invalidFeaturedIds = featuredIds.filter((id) => {
    const project = projectsById.get(id)
    return !project || !project.published
  })

  for (const id of invalidFeaturedIds) {
    console.warn(
      `[projects.json] Featured project "${id}" is missing or unpublished and will be skipped.`
    )
  }
}

const projectConfigData: unknown = projectConfigJson
validateProjectsConfig(projectConfigData)

const projectConfig = projectConfigData
const projectsById = new Map(projectConfig.projects.map((project) => [project.id, project]))

export function getPublishedProjects(): Project[] {
  const featuredOrder = new Map(
    projectConfig.featuredProjects.map((id, index) => [id, index])
  )

  return projectConfig.projects
    .filter((project) => project.published)
    .sort(
      (first, second) =>
        (featuredOrder.get(first.id) ?? Number.POSITIVE_INFINITY) -
        (featuredOrder.get(second.id) ?? Number.POSITIVE_INFINITY)
    )
}

export function getFeaturedProjects(): Project[] {
  return projectConfig.featuredProjects
    .slice(0, 3)
    .flatMap((id) => {
      const project = projectsById.get(id)
      return project?.published ? [project] : []
    })
}

export function getProjectRepositories(project: Project) {
  if (project.repositories?.length) {
    return project.repositories
  }

  return project.repositoryUrl
    ? [{ label: "Repository", url: project.repositoryUrl }]
    : []
}

export function getPublishedProjectBySlug(slug: string): Project | undefined {
  return projectConfig.projects.find((project) => project.published && project.slug === slug)
}

export function getPublishedProjectById(id: string): Project | undefined {
  return projectConfig.projects.find((project) => project.published && project.id === id)
}

export function getProjectStatusLabel(status: ProjectStatus): string {
  return status === "live" ? "Live" : "In Development"
}
