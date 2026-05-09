import React, { useState } from 'react'
import { FiTrash2, FiEdit2, FiCheck } from 'react-icons/fi'

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onUpdate({ text: editText })
      setIsEditing(false)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getDaysUntilDue = (dueDate) => {
    if (!dueDate) return null
    const today = new Date()
    const due = new Date(dueDate)
    const days = Math.ceil((due - today) / (1000 * 60 * 60 * 24))
    return days
  }

  const daysLeft = getDaysUntilDue(todo.dueDate)

  return (
    <div className="todo-enter bg-white rounded-lg shadow-md p-4 flex items-start gap-3 hover:shadow-lg transition">
      {/* Checkbox */}
      <button
        onClick={onToggle}
        className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
          todo.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-green-500'
        }`}
      >
        {todo.completed && <FiCheck className="text-white" size={16} />}
      </button>

      {/* Content */}
      <div className="flex-1">
        {isEditing ? (
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="flex-1 px-3 py-1 border border-blue-500 rounded-lg focus:outline-none"
              autoFocus
            />
            <button
              onClick={handleSaveEdit}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded-lg text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        ) : (
          <p
            className={`text-lg font-medium ${
              todo.completed
                ? 'line-through text-gray-400'
                : 'text-gray-800'
            }`}
          >
            {todo.text}
          </p>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap gap-2 mt-2">
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-semibold border ${
              getPriorityColor(todo.priority)
            }`}
          >
            {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
          </span>

          {todo.dueDate && (
            <span
              className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                daysLeft === 0
                  ? 'bg-red-100 text-red-800'
                  : daysLeft < 0
                  ? 'bg-red-100 text-red-800'
                  : daysLeft <= 1
                  ? 'bg-orange-100 text-orange-800'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              📅 {new Date(todo.dueDate).toLocaleDateString()}
              {daysLeft !== null && (
                <span className="ml-1">
                  {daysLeft < 0
                    ? `(${Math.abs(daysLeft)} days overdue)`
                    : daysLeft === 0
                    ? '(Today)'
                    : `(${daysLeft} days left)`}
                </span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition"
          title="Edit"
        >
          <FiEdit2 size={18} />
        </button>
        <button
          onClick={onDelete}
          className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition"
          title="Delete"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  )
}

export default TodoItem
