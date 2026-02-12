import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 space-y-3">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">할일 목록</h2>
      <div className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => onToggleTodo(todo.id)}
            onDelete={() => onDeleteTodo(todo.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default TodoList