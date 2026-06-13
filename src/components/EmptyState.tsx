'use client'

interface EmptyStateProps {
  onCreateTask: () => void
}

export function EmptyState({ onCreateTask }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="text-6xl mb-4">📋</div>
      <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
        No tasks yet
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Create your first task to get started
      </p>
      <button
        onClick={onCreateTask}
        className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
      >
        Create your first task
      </button>
    </div>
  )
}
