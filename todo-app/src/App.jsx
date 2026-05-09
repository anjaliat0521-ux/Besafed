import React, { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import TodoForm from './components/TodoForm'
import TodoFilter from './components/TodoFilter'
import TodoStats from './components/TodoStats'

const App = () => {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos))
      } catch (error) {
        console.error('Error loading todos:', error)
      }
    }
  }, [])

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (todoText, priority = 'medium', dueDate = null) => {
    const newTodo = {
      id: Date.now(),
      text: todoText,
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
    }
    setTodos([newTodo, ...todos])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const updateTodo = (id, updatedTodo) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, ...updatedTodo } : todo
    ))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // Filter and search todos
  let filteredTodos = todos

  if (filter === 'active') {
    filteredTodos = filteredTodos.filter(todo => !todo.completed)
  } else if (filter === 'completed') {
    filteredTodos = filteredTodos.filter(todo => todo.completed)
  }

  if (searchTerm) {
    filteredTodos = filteredTodos.filter(todo =>
      todo.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">📝 My Tasks</h1>
          <p className="text-gray-100 text-lg">Stay organized and productive</p>
        </div>

        {/* Stats */}
        <TodoStats todos={todos} />

        {/* Add Todo Form */}
        <TodoForm onAddTodo={addTodo} />

        {/* Filter and Search */}
        <TodoFilter
          filter={filter}
          searchTerm={searchTerm}
          onFilterChange={setFilter}
          onSearchChange={setSearchTerm}
          onClearCompleted={clearCompleted}
        />

        {/* Todo List */}
        <TodoList
          todos={filteredTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onUpdateTodo={updateTodo}
        />

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center mt-6">
            <p className="text-gray-500 text-lg mb-2">🎉</p>
            <p className="text-gray-600 text-xl font-semibold">
              {searchTerm ? 'No tasks match your search' : filter === 'completed' ? 'No completed tasks yet' : 'No tasks yet'}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="mt-4 text-blue-500 hover:text-blue-700 underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
