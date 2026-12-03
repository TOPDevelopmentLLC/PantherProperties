import { featuredTestimonial, reviewStats } from '../data/reviews'
import StarRating from './StarRating'
import styles from './ReviewHighlights.module.css'

interface ReviewHighlightsProps {
  /** Use 'dark' when placed on a dark (ink) section background. */
  tone?: 'light' | 'dark'
  className?: string
}

export default function ReviewHighlights({ tone = 'light', className }: ReviewHighlightsProps) {
  const classes = [tone === 'dark' ? styles.dark : '', className ?? ''].filter(Boolean).join(' ')

  return (
    <div className={classes || undefined}>
      <div className={styles.statsBar}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{reviewStats.total}</span>
          <span className={styles.statLabel}>Total Reviews</span>
        </div>
        <div className={styles.stat}>
          <span className={`${styles.statValue} ${styles.statStars}`}>
            <StarRating count={reviewStats.airbnbRating} />
          </span>
          <span className={styles.statLabel}>Airbnb Rating</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{reviewStats.superhostRating}</span>
          <span className={styles.statLabel}>Airbnb Superhost Rating</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{reviewStats.mostCommonRating}</span>
          <span className={styles.statLabel}>Most Common Rating</span>
        </div>
      </div>

      <div className={styles.testimonial}>
        <p className={styles.testimonialText}>&ldquo;{featuredTestimonial.text}&rdquo;</p>
        <div className={styles.testimonialMeta}>
          <span className={styles.testimonialStars}>
            <StarRating />
          </span>
          <span>{featuredTestimonial.author}</span>
        </div>
      </div>
    </div>
  )
}
