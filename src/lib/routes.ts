import { getProjectCaseStudy } from "../data/project-case-studies"
import { projects } from "../data/projects"

export const languages = ["en", "fr", "ar"] as const
export type Language = typeof languages[number]

export function isLanguage(value?: string): value is Language {
  return languages.some((language) => language === value)
}

export function projectPath(language: Language, projectId: string) {
  return `/${language}/projects/${projectId}`
}

export function getProjectRoute(projectId?: string) {
  return projectId && getProjectCaseStudy(projectId)
    ? projects.find((project) => project.id === projectId)
    : undefined
}
