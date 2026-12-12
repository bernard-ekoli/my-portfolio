import skillsConfigJson from "@/content/skills.json"
import type { SkillCategory, SkillsConfig, SkillIconName } from "@/types/skills"

const allowedIcons: SkillIconName[] = [
  "monitor",
  "server",
  "brain",
  "database",
  "wrench",
  "smartphone",
]

function validateSkillsConfig(value: unknown): asserts value is SkillsConfig {
  if (
    typeof value !== "object" ||
    value === null ||
    !Array.isArray((value as { categories?: unknown }).categories)
  ) {
    throw new Error("content/skills.json must contain a categories array.")
  }

  const ids = new Set<string>()
  for (const [index, category] of (value as { categories: unknown[] }).categories.entries()) {
    if (typeof category !== "object" || category === null) {
      throw new Error(`Skill category at index ${index} must be an object.`)
    }

    const item = category as Record<string, unknown>
    for (const field of ["id", "title", "description", "icon"]) {
      if (typeof item[field] !== "string" || !(item[field] as string).trim()) {
        throw new Error(`Skill category at index ${index} is missing "${field}".`)
      }
    }
    if (ids.has(item.id as string)) {
      throw new Error(`Duplicate skill category id "${item.id}".`)
    }
    ids.add(item.id as string)

    if (!allowedIcons.includes(item.icon as SkillIconName)) {
      throw new Error(`Skill category "${item.id}" has an unsupported icon "${item.icon}".`)
    }
    if (
      !Array.isArray(item.technologies) ||
      !item.technologies.every((technology) => typeof technology === "string")
    ) {
      throw new Error(`Skill category "${item.id}" must contain a technologies array.`)
    }
    if (
      !Array.isArray(item.capabilities) ||
      !item.capabilities.every((capability) => typeof capability === "string")
    ) {
      throw new Error(`Skill category "${item.id}" must contain a capabilities array.`)
    }
    if (typeof item.published !== "boolean") {
      throw new Error(`Skill category "${item.id}" is missing published.`)
    }
    if (typeof item.displayOrder !== "number") {
      throw new Error(`Skill category "${item.id}" is missing displayOrder.`)
    }
  }
}

const skillsConfig = skillsConfigJson as unknown as SkillsConfig
validateSkillsConfig(skillsConfig)

export function getPublishedSkillCategories(): SkillCategory[] {
  return skillsConfig.categories
    .filter((category) => category.published)
    .sort((first, second) => first.displayOrder - second.displayOrder)
}
