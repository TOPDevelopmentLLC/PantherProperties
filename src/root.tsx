import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts } from 'react-router'
import ScrollToTop from './components/ScrollToTop'
import './index.css'

// The HTML document shell (this replaces index.html). React Router renders it for every page.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

// Shown in the SPA fallback page (any URL that wasn't prerendered) until the app takes over.
export function HydrateFallback() {
  return null
}

export default function Root() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  )
}
