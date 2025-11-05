import React from 'react'
import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold mb-4">Next.js Rendering Strategies Demo</h1>
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="hover:text-blue-200 underline">
            Home
          </Link>
          <Link href="/todos-csr" className="hover:text-blue-200 underline">
            CSR (Client-Side Rendering)
          </Link>
          <Link href="/todos-ssr" className="hover:text-blue-200 underline">
            SSR (Server-Side Rendering)
          </Link>
          <Link href="/todos-ssg" className="hover:text-blue-200 underline">
            SSG (Static Site Generation)
          </Link>
          <Link href="/todos-isr" className="hover:text-blue-200 underline">
            ISR (Incremental Static Regeneration)
          </Link>
        </div>
      </div>
    </nav>
  )
}
