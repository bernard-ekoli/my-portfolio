import { existsSync, statSync } from "node:fs"
import path from "node:path"

import resumesConfigJson from "@/content/resumes.json"
import type { Resume, ResumesConfig, ResumeWithAvailability } from "@/types/resume"

const allowedIcons = [
  "file-text",
  "brain",
  "layers",
  "server",
  "panels-top-left",
] as const

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

function getPublicFilePath(filePath: string, id: string): string {
  if (!filePath.startsWith("/resumes/") || filePath.includes("\\")) {
    throw new Error(`Resume "${id}" filePath must be a path under /resumes/.`)
  }

  const publicDirectory = path.resolve(process.cwd(), "public")
  const resumesDirectory = path.resolve(publicDirectory, "resumes")
  const resolvedPath = path.resolve(publicDirectory, filePath.slice(1))
  const relativePath = path.relative(resumesDirectory, resolvedPath)
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    throw new Error(`Resume "${id}" filePath is outside the public directory.`)
  }

  return resolvedPath
}

function validateResume(value: unknown, index: number): asserts value is Resume {
  if (!isRecord(value)) {
    throw new Error(`Resume at index ${index} must be an object.`)
  }

  for (const field of [
    "id",
    "title",
    "description",
    "filePath",
    "downloadFileName",
    "icon",
  ]) {
    if (!isNonEmptyString(value[field])) {
      throw new Error(`Resume at index ${index} is missing required field "${field}".`)
    }
  }

  if (!allowedIcons.some((icon) => icon === value.icon)) {
    throw new Error(`Resume "${value.id}" has an unsupported icon "${value.icon}".`)
  }
  if (typeof value.primary !== "boolean" || typeof value.published !== "boolean") {
    throw new Error(`Resume "${value.id}" must define primary and published booleans.`)
  }
  if (typeof value.displayOrder !== "number" || !Number.isFinite(value.displayOrder)) {
    throw new Error(`Resume "${value.id}" must define a numeric displayOrder.`)
  }
  if (
    !Array.isArray(value.relevantSkills) ||
    !value.relevantSkills.every((skill) => typeof skill === "string")
  ) {
    throw new Error(`Resume "${value.id}" relevantSkills must be an array of strings.`)
  }
  if (
    typeof value.downloadFileName !== "string" ||
    path.basename(value.downloadFileName) !== value.downloadFileName
  ) {
    throw new Error(`Resume "${value.id}" downloadFileName must be a filename, not a path.`)
  }

  getPublicFilePath(value.filePath as string, value.id as string)
}

function validateResumesConfig(value: unknown): asserts value is ResumesConfig {
  if (!isRecord(value) || !Array.isArray(value.resumes)) {
    throw new Error("content/resumes.json must contain a resumes array.")
  }

  const ids = new Set<string>()
  const resumes: Resume[] = []
  value.resumes.forEach((resume, index) => {
    validateResume(resume, index)
    if (ids.has(resume.id)) {
      throw new Error(`Duplicate resume id "${resume.id}".`)
    }
    ids.add(resume.id)
    resumes.push(resume)
  })

  const publishedPrimaryCount = resumes.filter(
    (resume) => resume.published && resume.primary
  ).length
  if (publishedPrimaryCount !== 1) {
    throw new Error(
      `content/resumes.json must have exactly one published primary résumé; found ${publishedPrimaryCount}.`
    )
  }
}

const resumesConfig = resumesConfigJson as unknown as ResumesConfig
validateResumesConfig(resumesConfig)

function withAvailability(resume: Resume): ResumeWithAvailability {
  const filePath = getPublicFilePath(resume.filePath, resume.id)
  const available = existsSync(filePath) && statSync(filePath).isFile()

  return { ...resume, available }
}

export function getPublishedResumes(): ResumeWithAvailability[] {
  return resumesConfig.resumes
    .filter((resume) => resume.published)
    .sort((first, second) => first.displayOrder - second.displayOrder)
    .map(withAvailability)
}

export function getPrimaryResume(): ResumeWithAvailability {
  const primary = resumesConfig.resumes.find(
    (resume) => resume.published && resume.primary
  )

  if (!primary) {
    throw new Error("No published primary résumé is configured.")
  }

  return withAvailability(primary)
}
