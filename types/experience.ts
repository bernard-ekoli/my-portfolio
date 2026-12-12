export interface ExperienceEntry {
  id: string
  organization: string
  role: string
  startDate: string
  endDate: string | null
  current: boolean
  workArrangement: string | null
  description: string
  responsibilities: string[]
  associatedProjectIds: string[]
  published: boolean
  displayOrder: number
}

export interface ExperienceConfig {
  entries: ExperienceEntry[]
}
