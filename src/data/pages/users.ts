import { User } from '../../pages/users/types'
import api from '../../services/api'

export type Pagination = {
  page: number
  perPage: number
  total: number
}

export type Sorting = {
  sortBy: keyof User | undefined
  sortingOrder: 'asc' | 'desc' | null
}

export type Filters = {
  isActive: boolean
  search: string
}

export const getUsers = async (filters: Partial<Filters & Pagination & Sorting>) => {
  const { isActive, search } = filters
  const response = await fetch(api.allUsers())
  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`)
  }
  let filteredUsers: User[] = await response.json()

  filteredUsers = filteredUsers.filter((user) => user.active === isActive)

  if (search) {
    filteredUsers = filteredUsers.filter((user) => user.fullname.toLowerCase().includes(search.toLowerCase()))
  }

  const { page = 1, perPage = 10 } = filters || {}
  return {
    data: filteredUsers,
    pagination: {
      page,
      perPage,
      total: filteredUsers.length,
    },
  }
}

export const addUser = async (user: User) => {
  const headers = new Headers()
  headers.append('Content-Type', 'application/json')

  const response = await fetch(api.allUsers(), { method: 'POST', body: JSON.stringify(user), headers })
  if (!response.ok) {
    throw new Error(`Failed to create user: ${response.status} ${response.statusText}`)
  }
  const result = await response.json()

  if (!result.error) {
    return result
  }

  throw new Error(result.error)
}

export const updateUser = async (user: User) => {
  const headers = new Headers()
  headers.append('Content-Type', 'application/json')

  const response = await fetch(api.user(user.id), { method: 'PUT', body: JSON.stringify(user), headers })
  if (!response.ok) {
    throw new Error(`Failed to update user: ${response.status} ${response.statusText}`)
  }
  const result = await response.json()

  if (!result.error) {
    return result
  }

  throw new Error(result.error)
}

export const removeUser = async (user: User) => {
  const response = await fetch(api.user(user.id), { method: 'DELETE' })
  if (!response.ok) {
    throw new Error(`Failed to delete user: ${response.status} ${response.statusText}`)
  }
  return true
}

export const uploadAvatar = async (body: FormData) => {
  const response = await fetch(api.avatars(), { method: 'POST', body, redirect: 'follow' })
  if (!response.ok) {
    throw new Error(`Failed to upload avatar: ${response.status} ${response.statusText}`)
  }
  return response.json()
}
