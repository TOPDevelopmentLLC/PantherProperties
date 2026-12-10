import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { MetaFunction } from 'react-router'
import { reviews, reviewFilters } from '../data/reviews'
import ReviewCard from '../components/ReviewCard'
import ReviewHighlights from '../components/ReviewHighlights'
import CtaBand from '../components/CtaBand'
import { useHydrated } from '../lib/useHydrated'
import { SITE_NAME, pageMeta } from '../seo'
import styles from './ReviewsPage.module.css'

export const meta: MetaFunction = () =>
  pageMeta({
    title: `Guest Reviews | ${SITE_NAME}`,
    description: "Authentic reviews from our guests on Airbnb, from people who've stayed with us in Pittsburgh's East End.",
  })

const PAGE_SIZE = 9

export default function ReviewsPage() {
  // The property filter lives in the URL (?property=<slug>) so property pages can link straight to it.
  // The prerendered /reviews page always shows every review, so the filter is applied only once
  // the page has hydrated; otherwise a visitor landing on ?property=... would not match the HTML.
  const [searchParams, setSearchParams] = useSearchParams()
  const isHydrated = useHydrated()
  const requestedSlug = isHydrated ? searchParams.get('property') : null
  const activeSlug = reviewFilters.some((filter) => filter.slug === requestedSlug) ? requestedSlug : null
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filteredReviews = useMemo(
    () => (activeSlug ? reviews.filter((review) => review.propertySlug === activeSlug) : reviews),
    [activeSlug],
  )

  const visibleReviews = filteredReviews.slice(0, visibleCount)

  function handleFilter(slug: string | null) {
    setSearchParams(slug ? { property: slug } : {}, { replace: true })
    setVisibleCount(PAGE_SIZE)
  }

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <div>
              <span className={styles.eyebrow}>Guest Experiences</span>
              <h1 className={styles.title}>Guest Reviews</h1>
            </div>
            <p className={styles.subtitle}>
              Authentic reviews from our guests on Airbnb. We've gathered the voices of those who've stayed with us
              in Pittsburgh's East End.
            </p>
          </div>

          <ReviewHighlights className={styles.highlights} />

          <div className={styles.filters} role="tablist" aria-label="Filter reviews by property">
            {reviewFilters.map((filter) => (
              <button
                key={filter.label}
                type="button"
                role="tab"
                aria-selected={activeSlug === filter.slug}
                className={`${styles.filterButton} ${activeSlug === filter.slug ? styles.filterButtonActive : ''}`}
                onClick={() => handleFilter(filter.slug)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {visibleReviews.length > 0 ? (
            <>
              <div className={styles.reviewGrid}>
                {visibleReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    author={review.author}
                    location={review.location}
                    date={review.date}
                    text={review.text}
                  />
                ))}
              </div>

              {visibleCount < filteredReviews.length && (
                <div className={styles.loadMoreWrap}>
                  <button
                    type="button"
                    className={styles.loadMoreButton}
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  >
                    Load More Reviews
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className={styles.emptyState}>No reviews found for this property yet.</p>
          )}
        </div>
      </section>

      <CtaBand
        title="Ready To Find Your Stay?"
        subtitle="Browse properties in Pittsburgh's East End."
        buttonLabel="Find Your Stay"
        to="/properties"
      />
    </>
  )
}
