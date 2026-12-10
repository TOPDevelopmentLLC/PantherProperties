import { Link } from 'react-router-dom'
import type { MetaFunction } from 'react-router'
import CtaBand from '../components/CtaBand'
import { notFoundMeta } from '../seo'
import styles from './NotFoundPage.module.css'

export const meta: MetaFunction = () => notFoundMeta

export default function NotFoundPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.eyebrow}>Page not found</span>
          <h1 className={styles.title}>We couldn't find that page</h1>
          <p className={styles.subtitle}>
            The link may be out of date, or the page may have moved. Our properties and guest reviews are a click
            away.
          </p>
          <div className={styles.links}>
            <Link to="/properties" className={styles.primaryLink}>
              See our properties
            </Link>
            <Link to="/" className={styles.secondaryLink}>
              Back to the home page
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Looking for a place to stay in Pittsburgh?"
        subtitle="Short-term stays in Squirrel Hill and Point Breeze."
        buttonLabel="Explore Properties"
        to="/properties"
      />
    </>
  )
}
