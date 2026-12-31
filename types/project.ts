export type ProjectStatus = "live" | "in-development"
export type ProjectType = "personal-product" | "client-project"
export type TechnologyStatus = "implemented" | "current-direction" | "planned"

export interface ProjectTechnology {
  name: string
  status: TechnologyStatus
}

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
}

export interface ProjectRepository {
  label: string
  url: string
  private?: boolean
}

export interface ProjectArchitecture {
  label: string
  details: string[]
}

export interface ProjectCaseStudy {
  overview?: string | null
  problem?: string | null
  solution?: string | null
  implementedFeatures?: string[] | null
  plannedFeatures?: string[] | null
  architecture?: ProjectArchitecture | null
  engineeringDecisions?: string[] | null
  technicalChallenges?: string[] | null
  currentDevelopmentFocus?: string | null
}

export interface Project {
  id: string
  slug: string
  name: string
  published: boolean
  status: ProjectStatus
  category: string
  projectType: ProjectType
  role: string
  description: string
  technologies: ProjectTechnology[]
  image: ProjectImage | null
  gallery: ProjectImage[]
  liveUrl: string | null
  repositoryUrl: string | null
  repositories?: ProjectRepository[]
  caseStudy: ProjectCaseStudy
}

export interface ProjectsConfig {
  featuredProjects: string[]
  projects: Project[]
}
