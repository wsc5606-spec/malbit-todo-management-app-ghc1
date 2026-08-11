import { useState, useEffect, useRef } from 'react'
import { loadTodos, saveTodos } from '../utils/storage'
import { supabase } from '../lib/supabase'

const fromRow = (row) => ({
  id: row.id,
  text: row.text,
  completed: row.completed,
  createdAt: row.created_at,
})

const newId = () =>
  crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`

// 동기화 상태: 'connecting' → 'synced'(클라우드) 또는 'local'(localStorage 전용)
function useTodos() {
  const [todos, setTodos] = useState(() => loadTodos())
  const [syncState, setSyncState] = useState('connecting')
  const syncedRef = useRef(false)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  useEffect(() => {
    let cancelled = false

    const init = async () => {
      try {
        let { data: { session } } = await supabase.auth.getSession()
        if (!session) {
          const { data, error } = await supabase.auth.signInAnonymously()
          if (error) throw error
          session = data.session
        }

        const { data: rows, error } = await supabase
          .from('todos')
          .select('id, text, completed, created_at')
          .order('created_at', { ascending: false })
        if (error) throw error
        if (cancelled) return

        const serverTodos = rows.map(fromRow)
        const serverIds = new Set(serverTodos.map((t) => t.id))
        // 서버에 없는 로컬 할일(오프라인/최초 연동분)은 서버로 올린다
        const localOnly = loadTodos().filter((t) => !serverIds.has(t.id))

        let uploaded = []
        if (localOnly.length > 0) {
          const { data: inserted } = await supabase
            .from('todos')
            .insert(localOnly.map((t) => ({
              text: t.text,
              completed: !!t.completed,
              created_at: t.createdAt || new Date().toISOString(),
            })))
            .select('id, text, completed, created_at')
          if (inserted) uploaded = inserted.map(fromRow)
        }
        if (cancelled) return

        const merged = [...serverTodos, ...uploaded].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )
        syncedRef.current = true
        setTodos(merged)
        setSyncState('synced')
      } catch (error) {
        console.error('Supabase 연결 실패, 로컬 저장으로 전환:', error?.message)
        if (!cancelled) setSyncState('local')
      }
    }

    init()
    return () => {
      cancelled = true
    }
  }, [])

  const persist = (query) => {
    query.then(({ error }) => {
      if (error) console.error('동기화 실패:', error.message)
    })
  }

  const addTodo = (text) => {
    const newTodo = {
      id: newId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos((prev) => [newTodo, ...prev])
    if (syncedRef.current) {
      persist(supabase.from('todos').insert({
        id: newTodo.id,
        text: newTodo.text,
        created_at: newTodo.createdAt,
      }))
    }
  }

  const toggleTodo = (id) => {
    const target = todos.find((todo) => todo.id === id)
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
    if (syncedRef.current && target) {
      persist(supabase.from('todos').update({ completed: !target.completed }).eq('id', id))
    }
  }

  const updateTodo = (id, text) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text } : todo
    ))
    if (syncedRef.current) {
      persist(supabase.from('todos').update({ text }).eq('id', id))
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
    if (syncedRef.current) {
      persist(supabase.from('todos').delete().eq('id', id))
    }
  }

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
    if (syncedRef.current) {
      persist(supabase.from('todos').delete().eq('completed', true))
    }
  }

  return { todos, syncState, addTodo, toggleTodo, updateTodo, deleteTodo, clearCompleted }
}

export default useTodos
