import { useState } from 'react'
import StarRating from './StarRating'
import styles from './ReviewCard.module.css'

/** Reviews longer than this are clamped to a few lines with a "Read more" toggle. */
const LONG_REVIEW_CHARS = 300

interface ReviewCardProps {
  author: string
  location?: string
  date: string
  text: string
}

export default function ReviewCard({ author, location, date, text }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > LONG_REVIEW_CHARS

  return (
    <article className={styles.card}>
      <div className={styles.ratingRow}>
        <span className={styles.stars} role="img" aria-label="Rated 5 out of 5 stars">
          <StarRating />
        </span>
      </div>
      <div className={styles.body}>
        <p className={`${styles.text} ${isLong && !expanded ? styles.clamped : ''}`}>&ldquo;{text}&rdquo;</p>
        {isLong && (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>
      <footer className={styles.footer}>
        <span className={styles.avatarFallback} aria-hidden="true">{author.charAt(0)}</span>
        <div>
          <p className={styles.name}>{author}</p>
          <p className={styles.meta}>{location ? `${location} · ${date}` : date}</p>
        </div>
      </footer>
    </article>
  )
}
