import type { Config } from '@react-router/dev/config'
import { guestReviews } from './src/data/guestReviews'
import { properties } from './src/data/properties'
import { findRatingProblems } from './src/data/ratingCheck'

export default {
  appDirectory: 'src',
  // Static site on S3 + CloudFront: no server rendering at request time.
  ssr: false,
  // Every page is written to static HTML at build time (build/client/<path>/index.html), so search
  // engines, link previews and AI answer engines see the real content without running JavaScript.
  // "/404" renders the not-found page for CloudFront to serve on missing paths. Any other URL gets
  // build/client/__spa-fallback.html.
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(),
      ...properties.map((property) => `/properties/${property.slug}`),
      '/404',
    ]
  },
  // Fail `npm run build`, and so the deploy (it stops before the S3 sync), when a unit's rating
  // is one its own imported reviews show is impossible. buildEnd only runs for production builds,
  // so `npm run dev` keeps working while the data is being fixed.
  async buildEnd() {
    const ratingProblems = findRatingProblems(properties, guestReviews)
    if (ratingProblems.length > 0) {
      throw new Error(`Unit ratings in src/data/properties.ts need fixing:\n  ${ratingProblems.join('\n  ')}`)
    }
  },
  // Opt in to React Router 8 behavior early, so the upgrade from 7 is a smaller step.
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: true,
    v8_passThroughRequests: true,
    v8_trailingSlashAwareDataRequests: true,
  },
} satisfies Config
