import React from 'react'

const TodoStats = ({ todos }) => {
  const totalTasks = todos.length
  const completedTasks = todos.filter(todo => todo.completed).length
  const activeTasks = totalTasks - completedTasks
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-600 text-sm font-semibold mb-2">Total Tasks</p>
        <p className="text-4xl font-bold text-blue-600">{totalTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-600 text-sm font-semibold mb-2">Active</p>
        <p className="text-4xl font-bold text-yellow-600">{activeTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-600 text-sm font-semibold mb-2">Completed</p>
        <p className="text-4xl font-bold text-green-600">{completedTasks}</p>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <p className="text-gray-600 text-sm font-semibold mb-2">Progress</p>
        <div className="flex items-center justify-center">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="4"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke="#10b981"
                strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - completionPercentage / 100)}`}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-700">
              {completionPercentage}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoStats
