export type Status = 'TODO' | 'IN_PROGRESS' | 'DONE'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Task {
  id: string
  title: string
  description: string | null
  status: Status
  priority: Priority
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export interface TaskFormData {
  title: string
  description: string
  status: Status
  priority: Priority
  dueDate: string
}

export interface TaskFilters {
  status: Status | 'ALL'
  priority: Priority | 'ALL'
  search: string
}
