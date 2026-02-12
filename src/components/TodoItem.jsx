import React from 'react'
import { Trash2, Check } from 'lucide-react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="group flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
      <button
        onClick={onToggle}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-blue-500 border-blue-500'
            : 'border-gray-300 hover:border-blue-400'
        }`}
      >
        {todo.completed && <Check size={14} className="text-white" />}
      </button>
      <span
        className={`flex-1 text-gray-800 transition-all ${
          todo.completed ? 'line-through text-gray-500' : ''
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}

export default TodoItem