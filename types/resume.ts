export type ResumeIconName =
  | "file-text"
  | "brain"
  | "layers"
  | "server"
  | "panels-top-left"

export interface Resume {
  id: string
  title: string
  description: string
  filePath: string
  downloadFileName: string
  icon: ResumeIconName
  primary: boolean
  published: boolean
  displayOrder: number
  relevantSkills: string[]
}

export interface ResumeWithAvailability extends Resume {
  available: boolean
}

export interface ResumesConfig {
  resumes: Resume[]
}
