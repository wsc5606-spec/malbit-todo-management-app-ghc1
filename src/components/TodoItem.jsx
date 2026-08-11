import React, { useState } from 'react'
import { Trash2, Check, Pencil } from 'lucide-react'

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const startEditing = () => {
    setEditValue(todo.text)
    setIsEditing(true)
  }

  const finishEditing = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== todo.text) {
      onUpdate(trimmed)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      finishEditing()
    } else if (e.key === 'Escape') {
      setIsEditing(false)
    }
  }

  return (
    <div className="group flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors animate-in">
      <button
        onClick={onToggle}
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
          todo.completed
            ? 'bg-primary-500 border-primary-500'
            : 'border-gray-300 hover:border-primary-400'
        }`}
      >
        {todo.completed && <Check size={14} className="text-white" />}
      </button>
      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={finishEditing}
          autoFocus
          className="flex-1 px-2 py-1 border border-primary-400 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      ) : (
        <span
          onDoubleClick={startEditing}
          className={`flex-1 text-gray-800 cursor-pointer transition-all ${
            todo.completed ? 'line-through text-gray-500' : ''
          }`}
          title="더블클릭하여 수정"
        >
          {todo.text}
        </span>
      )}
      {!isEditing && (
        <>
          <button
            onClick={startEditing}
            className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all"
            aria-label="할일 수정"
          >
            <Pencil size={18} />
          </button>
          <button
            onClick={onDelete}
            className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
            aria-label="할일 삭제"
          >
            <Trash2 size={18} />
          </button>
        </>
      )}
    </div>
  )
}

export default TodoItem
