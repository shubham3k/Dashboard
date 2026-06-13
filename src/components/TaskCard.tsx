'use client'

import { Task, Status, Priority } from '@/lib/types'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

const statusColors: Record<Status, string> = {
  TODO: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  IN_PROGRESS: 'bg-blue-200 text-blue-800 dark:bg-blue-700 dark:text-blue-300',
  DONE: 'bg-green-200 text-green-800 dark:bg-green-700 dark:text-green-300',
}

const priorityColors: Record<Priority, string> = {
  LOW: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-400',
  MEDIUM: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-400',
  HIGH: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-400',
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id)
    }
  }

  const truncateText = (text: string, lines: number) => {
    const lineArray = text.split('\n')
    return lineArray.slice(0, lines).join('\n')
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="mb-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{task.title}</h3>
      </div>

      {task.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {truncateText(task.description, 2)}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
          {task.status.replace('_', ' ')}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.dueDate && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-md transition-colors"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-md transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
