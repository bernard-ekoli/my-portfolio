export type SkillIconName =
  | "monitor"
  | "server"
  | "brain"
  | "database"
  | "wrench"
  | "smartphone"

export interface SkillCategory {
  id: string
  title: string
  description: string
  icon: SkillIconName
  technologies: string[]
  capabilities: string[]
  learningStatus: string | null
  published: boolean
  displayOrder: number
}

export interface SkillsConfig {
  categories: SkillCategory[]
}
