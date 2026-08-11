import React from 'react'
import { Trash2 } from 'lucide-react'
import TodoItem from './TodoItem'

const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' },
]

function TodoList({
  todos,
  filter,
  onFilterChange,
  completedCount,
  onToggleTodo,
  onUpdateTodo,
  onDeleteTodo,
  onClearCompleted,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">할일 목록</h2>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => onFilterChange(key)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  filter === key
                    ? 'bg-white text-primary-600 font-medium shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {completedCount > 0 && (
            <button
              onClick={onClearCompleted}
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={14} />
              완료 삭제
            </button>
          )}
        </div>
      </div>
      {todos.length > 0 ? (
        <div className="space-y-2">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => onToggleTodo(todo.id)}
              onUpdate={(text) => onUpdateTodo(todo.id, text)}
              onDelete={() => onDeleteTodo(todo.id)}
            />
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-gray-500">
          {filter === 'active' ? '진행중인 할일이 없습니다.' : '완료된 할일이 없습니다.'}
        </p>
      )}
    </div>
  )
}

export default TodoList
