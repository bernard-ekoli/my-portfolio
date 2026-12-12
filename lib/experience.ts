import experienceConfigJson from "@/content/experience.json"
import type { ExperienceConfig, ExperienceEntry } from "@/types/experience"

function validateExperienceConfig(value: unknown): asserts value is ExperienceConfig {
  if (
    typeof value !== "object" ||
    value === null ||
    !Array.isArray((value as { entries?: unknown }).entries)
  ) {
    throw new Error("content/experience.json must contain an entries array.")
  }

  const ids = new Set<string>()
  for (const [index, entry] of (value as { entries: unknown[] }).entries.entries()) {
    if (typeof entry !== "object" || entry === null) {
      throw new Error(`Experience entry at index ${index} must be an object.`)
    }

    const item = entry as Record<string, unknown>
    for (const field of ["id", "organization", "role", "startDate", "description"]) {
      if (typeof item[field] !== "string" || !(item[field] as string).trim()) {
        throw new Error(`Experience entry at index ${index} is missing "${field}".`)
      }
    }
    if (ids.has(item.id as string)) {
      throw new Error(`Duplicate experience id "${item.id}".`)
    }
    ids.add(item.id as string)

    if (typeof item.current !== "boolean") {
      throw new Error(`Experience entry "${item.id}" is missing current.`)
    }
    if (
      item.endDate !== null &&
      (typeof item.endDate !== "string" || !(item.endDate as string).trim())
    ) {
      throw new Error(`Experience entry "${item.id}" has an invalid endDate.`)
    }
    if (
      !Array.isArray(item.responsibilities) ||
      !item.responsibilities.every((responsibility) => typeof responsibility === "string")
    ) {
      throw new Error(`Experience entry "${item.id}" must contain responsibilities.`)
    }
    if (
      !Array.isArray(item.associatedProjectIds) ||
      !item.associatedProjectIds.every((projectId) => typeof projectId === "string")
    ) {
      throw new Error(`Experience entry "${item.id}" must contain associatedProjectIds.`)
    }
    if (typeof item.published !== "boolean") {
      throw new Error(`Experience entry "${item.id}" is missing published.`)
    }
    if (typeof item.displayOrder !== "number") {
      throw new Error(`Experience entry "${item.id}" is missing displayOrder.`)
    }
  }
}

const experienceConfig = experienceConfigJson as unknown as ExperienceConfig
validateExperienceConfig(experienceConfig)

export function getPublishedExperienceEntries(): ExperienceEntry[] {
  return experienceConfig.entries
    .filter((entry) => entry.published)
    .sort((first, second) => first.displayOrder - second.displayOrder)
}
