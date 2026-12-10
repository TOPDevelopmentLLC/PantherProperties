import type { MetaDescriptor } from 'react-router'

export const SITE_NAME = 'Point Breeze Guest House'

interface PageMetaInput {
  title: string
  description: string
  /** Keep the page out of search results (the not-found page). */
  noindex?: boolean
}

/** The tags a route's `meta` export returns: its title, description and, if asked, noindex. */
export function pageMeta({ title, description, noindex }: PageMetaInput): MetaDescriptor[] {
  const tags: MetaDescriptor[] = [{ title }, { name: 'description', content: description }]
  if (noindex) tags.push({ name: 'robots', content: 'noindex' })
  return tags
}

export const notFoundMeta = pageMeta({
  title: `Page not found | ${SITE_NAME}`,
  description: "We couldn't find that page. See our short-term rentals in Squirrel Hill and Point Breeze, Pittsburgh.",
  noindex: true,
})
