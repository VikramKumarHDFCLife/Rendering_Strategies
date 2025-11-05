import React from 'react'
import { Todo } from '../../types/todo'

// This function runs at build time only
async function fetchTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
    cache: 'force-cache' // This will cache the data at build time
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch todos')
  }
  
  return response.json()
}

export default async function TodosSSG() {
  const buildTime = new Date().toISOString()
  
  try {
    const todos = await fetchTodos()

    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">SSG - Static Site Generation</h1>
        
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">How SSG Works:</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>HTML is generated at build time with data fetched during build</li>
            <li>Static HTML files are served for all requests</li>
            <li>Fastest possible page loads (pre-generated content)</li>
            <li>Perfect for CDN caching and global distribution</li>
            <li>Data remains the same until the next build</li>
            <li>Ideal for content that doesn't change frequently</li>
          </ul>
        </div>

        <div className="timestamp">
          <strong>Build Time:</strong> {buildTime}
          <br />
          <small>This timestamp shows when this page was built (remains same until rebuild)</small>
        </div>

        <div className="grid gap-4 mt-6">
          <h2 className="text-2xl font-semibold">Todos (Fetched at Build Time)</h2>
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
            <li>Check Network tab - no API calls at all</li>
            <li>Fastest page loads - content is pre-generated</li>
            <li>Build time remains the same across all page loads</li>
            <li>To see fresh data, you need to rebuild the application</li>
            <li>Run `npm run build` to see a new build time</li>
          </ul>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold mb-2">Try This:</h3>
          <p className="text-sm">
            Refresh this page multiple times and notice the build time never changes. 
            This is because the page was generated once at build time and the same static file is served for all requests.
          </p>
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">SSG - Static Site Generation</h1>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          Error: {error instanceof Error ? error.message : 'An error occurred'}
        </div>
      </div>
    )
  }
}
