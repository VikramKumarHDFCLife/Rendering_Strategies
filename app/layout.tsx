import React from 'react'
import './globals.css'
import Navigation from './components/Navigation'

export const metadata = {
  title: 'Next.js Rendering Strategies Demo',
  description: 'Demonstration of CSR, SSR, SSG, and ISR in Next.js App Router',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
