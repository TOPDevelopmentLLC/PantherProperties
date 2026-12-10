import { Link } from 'react-router-dom'
import type { MetaFunction } from 'react-router'
import { properties } from '../data/properties'
import ReviewHighlights from '../components/ReviewHighlights'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import { SITE_NAME, pageMeta } from '../seo'
import styles from './PropertiesPage.module.css'

export const meta: MetaFunction = () =>
  pageMeta({
    title: `Our Properties | ${SITE_NAME}`,
    description:
      "Individually managed short-term rentals in Squirrel Hill and Point Breeze, in Pittsburgh's East End. " +
      'See the Carriage House Apartment, the Tiny House and the guest house suites.',
  })

export default function PropertiesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroTop}>
            <div>
              <span className={styles.eyebrow}>Pittsburgh's East End</span>
              <h1 className={styles.title}>Our Properties</h1>
            </div>
            <p className={styles.subtitle}>Individually managed short-term rentals in Pittsburgh's East End.</p>
          </div>

          <div className={styles.grid}>
            {properties.map((property) => (
              <Link
                key={property.slug}
                id={property.slug === 'pbgh-sunrise' ? 'guesthouse-bnb' : undefined}
                to={`/properties/${property.slug}`}
                className={styles.card}
              >
                <div className={styles.cardImage}>
                  <img src={property.gridImage ?? property.heroImage} alt={property.name} />
                  <div className={styles.cardLabel}>
                    <p className={styles.cardLocation}>{property.neighborhood}</p>
                    <h2 className={styles.cardName}>{property.name}</h2>
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <p className={styles.cardDescription}>{property.cardDescription}</p>
                  <span className={styles.arrowButton} aria-hidden="true">&rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.reviewsSection}>
        <div className="container">
          <div className={styles.reviewsHeader}>
            <div>
              <span className={styles.eyebrow}>Guest Experiences</span>
              <h2 className={styles.reviewsTitle}>Guest Reviews</h2>
            </div>
            <div>
              <Link to="/reviews" className={styles.viewMoreButton}>
                View More Reviews
              </Link>
              <p className={styles.reviewsCopy}>
                Authentic reviews from our guests on Airbnb. We've gathered the voices of those who've stayed with
                us in Pittsburgh's East End.
              </p>
            </div>
          </div>

          <ReviewHighlights />
        </div>
      </section>

      <Faq />

      <CtaBand
        title="Have Questions Or Need Help Choosing A Property?"
        subtitle="We're happy to help. Reach out by email or phone and we'll get back to you promptly."
        buttonLabel="Explore Properties"
        to="/properties"
      />
    </>
  )
}
