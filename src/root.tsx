import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, type MetaFunction } from 'react-router'
import ScrollToTop from './components/ScrollToTop'
import { SITE_NAME } from './seo'
import './index.css'

// Each page's own meta export replaces this; it only shows on the SPA fallback page.
export const meta: MetaFunction = () => [{ title: SITE_NAME }]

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
