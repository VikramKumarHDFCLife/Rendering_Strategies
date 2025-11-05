'use client'

import React, { useState, useEffect } from 'react'
import { Todo } from '../../types/todo'

export default function TodosCSR() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [renderTime, setRenderTime] = useState<string>('')

  useEffect(() => {
    const startTime = new Date().toISOString()
    setRenderTime(startTime)

    const fetchTodos = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
        if (!response.ok) {
          throw new Error('Failed to fetch todos')
        }
        const data = await response.json()
        setTodos(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchTodos()
  }, [])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">CSR - Client-Side Rendering</h1>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-4">Loading todos...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">CSR - Client-Side Rendering</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">CSR - Client-Side Rendering</h1>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">How CSR Works:</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Page loads with minimal HTML from the server</li>
          <li>JavaScript executes in the browser after hydration</li>
          <li>Data is fetched client-side after the component mounts</li>
          <li>Loading states are shown while data is being fetched</li>
          <li>Good for dynamic, user-specific content</li>
        </ul>
      </div>

      <div className="timestamp">
        <strong>Client Render Time:</strong> {renderTime}
        <br />
        <small>This timestamp shows when the component mounted and started fetching data</small>
      </div>

      <div className="grid gap-4 mt-6">
        <h2 className="text-2xl font-semibold">Todos (Fetched Client-Side)</h2>
        {todos.map((todo) => (
          <div key={todo.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">
                  {todo.id}. {todo.title}
                </h3>
                <p className="text-gray-600">User ID: {todo.userId}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  todo.completed
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {todo.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">Observation Notes:</h3>
        <ul className="list-disc pl-6 space-y-1 text-sm">
          <li>View page source - you'll see minimal HTML, no todos in the initial markup</li>
          <li>Check Network tab - API call happens after page load</li>
          <li>Loading spinner shows while data is being fetched</li>
          <li>Each refresh shows the same render time (component remounts)</li>
        </ul>
      </div>
    </div>
  )
}
