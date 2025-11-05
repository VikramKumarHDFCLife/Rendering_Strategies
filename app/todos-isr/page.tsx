import React from 'react'
import { Todo } from '../../types/todo'

// This function runs at build time and then periodically based on revalidate setting
async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
    next: { revalidate: 10 } // Revalidate every 10 seconds
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch todos')
  }
  
  return response.json()
}

export default async function TodosISR() {
  const generationTime = new Date().toISOString()
  
  try {
    const todos = await fetchTodos()

    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">ISR - Incremental Static Regeneration</h1>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">How ISR Works:</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Combines the benefits of SSG and SSR</li>
            <li>Pages are statically generated at build time</li>
            <li>Content is revalidated in the background at specified intervals</li>
            <li>Users get cached content while fresh content is generated</li>
            <li>Uses "stale-while-revalidate" caching strategy</li>
            <li>Perfect for content that changes occasionally</li>
          </ul>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold mb-2">⚙️ Configuration</h3>
          <p><strong>Revalidation Interval:</strong> 10 seconds</p>
          <p className="text-sm mt-2">
            This page will automatically regenerate in the background every 10 seconds when there are requests.
          </p>
        </div>

        <div className="timestamp">
          <strong>Generation Time:</strong> {generationTime}
          <br />
          <small>This timestamp shows when this page was last generated (updates every 10 seconds with traffic)</small>
        </div>

        <div className="grid gap-4 mt-6">
          <h2 className="text-2xl font-semibold">Todos (Fetched with ISR)</h2>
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
            <li>Fast page loads like SSG, but content can be updated</li>
            <li>Generation time updates every 10 seconds (when there's traffic)</li>
            <li>First user after 10 seconds gets stale content, triggers background regeneration</li>
            <li>Subsequent users get the fresh content</li>
          </ul>
        </div>

        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="font-semibold mb-2">Try This:</h3>
          <ol className="list-decimal pl-6 space-y-1 text-sm">
            <li>Note the current generation time</li>
            <li>Wait for more than 10 seconds</li>
            <li>Refresh the page</li>
            <li>Check if the generation time has updated</li>
            <li>The first request after 10 seconds triggers background regeneration</li>
          </ol>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold mb-2">Production vs Development:</h3>
          <p className="text-sm">
            In development mode, ISR behaves differently. To see true ISR behavior, 
            build and run the production version: <code className="bg-gray-200 px-1 rounded">npm run build && npm start</code>
          </p>
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">ISR - Incremental Static Regeneration</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error instanceof Error ? error.message : 'An error occurred'}
        </div>
      </div>
    )
  }
}
