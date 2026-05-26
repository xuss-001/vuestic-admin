import api from '../../services/api'
import { Project } from '../../pages/projects/types'

export type Pagination = {
  page: number
  perPage: number
  total: number
}

export type Sorting = {
  sortBy: 'project_owner' | 'team' | 'created_at'
  sortingOrder: 'asc' | 'desc' | null
}

export const getProjects = async (options: Partial<Sorting> & Pagination) => {
  const response = await fetch(api.allProjects())
  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status} ${response.statusText}`)
  }
  const projects: Project[] = await response.json()

  return {
    data: projects,
    pagination: {
      page: options.page,
      perPage: options.perPage,
      total: projects.length,
    },
  }
}

export const addProject = async (project: Omit<Project, 'id' | 'created_at'>) => {
  const headers = new Headers()
  headers.append('Content-Type', 'application/json')

  const response = await fetch(api.allProjects(), { method: 'POST', body: JSON.stringify(project), headers })
  if (!response.ok) {
    throw new Error(`Failed to create project: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export const updateProject = async (project: Omit<Project, 'created_at'>) => {
  const headers = new Headers()
  headers.append('Content-Type', 'application/json')
  const response = await fetch(api.project(project.id), { method: 'PUT', body: JSON.stringify(project), headers })
  if (!response.ok) {
    throw new Error(`Failed to update project: ${response.status} ${response.statusText}`)
  }
  return response.json()
}

export const removeProject = async (project: Project) => {
  const response = await fetch(api.project(project.id), { method: 'DELETE' })
  if (!response.ok) {
    throw new Error(`Failed to delete project: ${response.status} ${response.statusText}`)
  }
  return true
}
