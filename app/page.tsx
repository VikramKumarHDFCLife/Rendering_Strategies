import React from 'react'

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Next.js Rendering Strategies Demo</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">CSR - Client-Side Rendering</h2>
          <p className="mb-4">
            Data is fetched on the client side after the initial page load. The page is rendered in the browser.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Fast initial page load</li>
            <li>Data fetched after hydration</li>
            <li>Good for dynamic content</li>
            <li>SEO challenges</li>
          </ul>
          <a href="/todos-csr" className="text-blue-600 hover:underline">
            View CSR Example →
          </a>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">SSR - Server-Side Rendering</h2>
          <p className="mb-4">
            Data is fetched on the server for every request. HTML is pre-rendered with data.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>SEO friendly</li>
            <li>Fresh data on every request</li>
            <li>Slower initial load</li>
            <li>Server processing required</li>
          </ul>
          <a href="/todos-ssr" className="text-blue-600 hover:underline">
            View SSR Example →
          </a>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">SSG - Static Site Generation</h2>
          <p className="mb-4">
            Data is fetched at build time. Static HTML is generated and served for all requests.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Fastest page loads</li>
            <li>Great for CDN caching</li>
            <li>Data is static until rebuild</li>
            <li>Perfect for content that doesn't change often</li>
          </ul>
          <a href="/todos-ssg" className="text-blue-600 hover:underline">
            View SSG Example →
          </a>
        </div>

        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">ISR - Incremental Static Regeneration</h2>
          <p className="mb-4">
            Static generation with periodic regeneration. Best of both SSG and SSR worlds.
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Fast like SSG</li>
            <li>Data can be updated periodically</li>
            <li>Automatic background regeneration</li>
            <li>Stale-while-revalidate strategy</li>
          </ul>
          <a href="/todos-isr" className="text-blue-600 hover:underline">
            View ISR Example →
          </a>
        </div>
      </div>

      <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Observation Instructions</h3>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Open each page and note the timestamps to compare how often the page updates</li>
          <li>View page source (right-click → View Page Source) to see which pages are fully rendered server-side</li>
          <li>Use browser dev tools to observe network requests and when data is fetched</li>
          <li>Compare initial load speed, data freshness, and rendering behavior across all pages</li>
          <li>Refresh pages multiple times to see caching behavior</li>
        </ol>
      </div>
    </div>
  )
}
