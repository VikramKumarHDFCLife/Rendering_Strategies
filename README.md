# Next.js Rendering Strategies Demo

This project demonstrates the four main rendering strategies in Next.js using the App Router:

- **CSR** (Client-Side Rendering)
- **SSR** (Server-Side Rendering)
- **SSG** (Static Site Generation)
- **ISR** (Incremental Static Regeneration)

## 🚀 Getting Started

### Prerequisites
- Node.js 16.8 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Rendering_Strategies
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Pages and Rendering Strategies

### 1. Home Page (`/`)
- Overview of all rendering strategies
- Navigation to individual demo pages
- Observation instructions

### 2. CSR - Client-Side Rendering (`/todos-csr`)
- **Behavior**: Data fetched on the client side after page load
- **Key Features**:
  - Fast initial page load
  - Loading states visible
  - Data fetched after hydration
  - Good for dynamic, user-specific content

### 3. SSR - Server-Side Rendering (`/todos-ssr`)
- **Behavior**: Data fetched on server for every request
- **Key Features**:
  - SEO-friendly (complete HTML)
  - Fresh data on every request
  - No loading states needed
  - Slower initial response due to server processing

### 4. SSG - Static Site Generation (`/todos-ssg`)
- **Behavior**: Data fetched at build time, static HTML served
- **Key Features**:
  - Fastest page loads
  - Perfect for CDN caching
  - Data is static until rebuild
  - Best for content that doesn't change often

### 5. ISR - Incremental Static Regeneration (`/todos-isr`)
- **Behavior**: Static generation with periodic regeneration (every 10 seconds)
- **Key Features**:
  - Fast like SSG
  - Data can be updated periodically
  - Stale-while-revalidate strategy
  - Best of both SSG and SSR

## 🔍 Observation Tasks

### 1. Compare Timestamps
- Open each page and record the timestamps
- Refresh pages multiple times
- Notice which timestamps change and when

### 2. View Page Source
- Right-click → "View Page Source" on each page
- **CSR**: Minimal HTML, no todos in initial markup
- **SSR/SSG/ISR**: Complete HTML with todos already rendered

### 3. Network Analysis
- Open browser DevTools → Network tab
- **CSR**: API call visible after page load
- **SSR/SSG/ISR**: No API calls from client

### 4. Performance Comparison
- Use DevTools → Lighthouse or Performance tab
- Compare initial load times
- Notice differences in Time to First Contentful Paint (FCP)

## 🏗️ Build and Production

To see true behavior of SSG and ISR, build and run in production mode:

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Build Output Analysis
After running `npm run build`, you'll see:
- **○** (Static): Automatically rendered as static HTML
- **●** (SSG): Automatically generated as static HTML + JSON
- **ƒ** (Dynamic): Server-rendered on demand

## 📁 Project Structure

```
Rendering_Strategies/
├── app/
│   ├── components/
│   │   └── Navigation.tsx      # Navigation component
│   ├── todos-csr/
│   │   └── page.tsx           # CSR implementation
│   ├── todos-ssr/
│   │   └── page.tsx           # SSR implementation
│   ├── todos-ssg/
│   │   └── page.tsx           # SSG implementation
│   ├── todos-isr/
│   │   └── page.tsx           # ISR implementation
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── types/
│   └── todo.ts                # TypeScript interfaces
├── next.config.js             # Next.js configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

## 🛠️ Technical Implementation

### CSR Implementation
```typescript
'use client' // Client component directive
// Uses useEffect to fetch data after component mounts
// Shows loading states while fetching
```

### SSR Implementation
```typescript
// Server component (default in App Router)
// Uses fetch with cache: 'no-store' for fresh data
// Async component that runs on server
```

### SSG Implementation
```typescript
// Server component with default caching
// Uses fetch with cache: 'force-cache'
// Data fetched at build time
```

### ISR Implementation
```typescript
// Server component with revalidation
// Uses fetch with next: { revalidate: 10 }
// Regenerates every 10 seconds
```

## 🎯 Key Learning Points

1. **CSR**: Best for highly dynamic, user-specific content
2. **SSR**: Best for SEO-critical pages needing fresh data
3. **SSG**: Best for static content and maximum performance
4. **ISR**: Best for content that changes occasionally

## 🔧 Configuration Options

### ISR Revalidation
Modify the revalidation time in `/app/todos-isr/page.tsx`:
```typescript
fetch(url, { next: { revalidate: 60 } }) // 60 seconds
```

### SSR Caching
Control SSR caching in `/app/todos-ssr/page.tsx`:
```typescript
fetch(url, { cache: 'no-store' })        // No caching
fetch(url, { cache: 'force-cache' })     // Cache indefinitely
```

## 🐛 Troubleshooting

1. **Build Issues**: Ensure all dependencies are installed with `npm install`
2. **ISR Not Working**: ISR behavior is different in development vs production
3. **Type Errors**: Make sure TypeScript is properly configured

## 📚 Resources

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Next.js Rendering Strategies](https://nextjs.org/docs/app/building-your-application/rendering)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)

## 🤝 Contributing

Feel free to open issues or submit pull requests to improve this demonstration.
