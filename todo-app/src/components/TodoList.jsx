import React from 'react'
import TodoItem from './TodoItem'

const TodoList = ({ todos, onToggleTodo, onDeleteTodo, onUpdateTodo }) => {
  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggleTodo(todo.id)}
          onDelete={() => onDeleteTodo(todo.id)}
          onUpdate={(updates) => onUpdateTodo(todo.id, updates)}
        />
      ))}
    </div>
  )
}

export default TodoList
