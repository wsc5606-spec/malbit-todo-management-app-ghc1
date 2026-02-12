import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'
import useTodos from './hooks/useTodos'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()

  const totalCount = todos.length
  const completedCount = todos.filter(todo => todo.completed).length

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <Header totalCount={totalCount} completedCount={completedCount} />
          <div className="space-y-6 mt-8">
            <TodoInput onAddTodo={addTodo} />
            {todos.length > 0 ? (
              <TodoList 
                todos={todos} 
                onToggleTodo={toggleTodo} 
                onDeleteTodo={deleteTodo} 
              />
            ) : (
              <EmptyState />
            )}
          </div>
          <footer className="mt-12 text-center text-sm text-gray-500">
            © 2024 SimpleTask. 모든 권리 보유.
          </footer>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App