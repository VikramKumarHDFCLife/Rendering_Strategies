import React from 'react'
import { Todo } from '../../types/todo'

// This function runs on the server for every request
async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
    cache: 'no-store' // This ensures fresh data on every request
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch todos')
  }
  
  return response.json()
}

export default async function TodosSSR() {
  const serverRenderTime = new Date().toISOString()
  
  try {
    const todos = await fetchTodos()

    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">SSR - Server-Side Rendering</h1>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">How SSR Works:</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>HTML is fully rendered on the server for every request</li>
            <li>Data is fetched on the server before sending HTML to client</li>
            <li>Client receives complete HTML with data already included</li>
            <li>No loading states needed - content is immediately visible</li>
            <li>Fresh data on every page request</li>
            <li>SEO-friendly as content is in the initial HTML</li>
          </ul>
        </div>

        <div className="timestamp">
          <strong>Server Render Time:</strong> {serverRenderTime}
          <br />
          <small>This timestamp shows when the server rendered this page (updates on every request)</small>
        </div>

        <div className="grid gap-4 mt-6">
          <h2 className="text-2xl font-semibold">Todos (Fetched Server-Side)</h2>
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
            <li>View page source - you'll see complete HTML with todos already rendered</li>
            <li>Check Network tab - no API calls from the client</li>
            <li>No loading states - content is immediately visible</li>
            <li>Each refresh shows a new server render time</li>
            <li>Slower initial response time due to server processing</li>
          </ul>
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">SSR - Server-Side Rendering</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error instanceof Error ? error.message : 'An error occurred'}
        </div>
      </div>
    )
  }
}
