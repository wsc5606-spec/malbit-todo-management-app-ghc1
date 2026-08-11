import React, { useState } from 'react'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'
import useTodos from './hooks/useTodos'

function App() {
  const { todos, syncState, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted } = useTodos()
  const [filter, setFilter] = useState('all')

  const totalCount = todos.length
  const completedCount = todos.filter(todo => todo.completed).length

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Header totalCount={totalCount} completedCount={completedCount} syncState={syncState} />
        <div className="space-y-6 mt-8">
          <TodoInput onAddTodo={addTodo} />
          {todos.length > 0 ? (
            <TodoList
              todos={filteredTodos}
              filter={filter}
              onFilterChange={setFilter}
              completedCount={completedCount}
              onToggleTodo={toggleTodo}
              onUpdateTodo={updateTodo}
              onDeleteTodo={deleteTodo}
              onClearCompleted={clearCompleted}
            />
          ) : (
            <EmptyState />
          )}
        </div>
        <footer className="mt-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} SimpleTask. 모든 권리 보유.
        </footer>
      </div>
    </div>
  )
}

export default App
