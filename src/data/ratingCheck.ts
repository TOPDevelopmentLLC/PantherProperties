import type { Property } from './properties'
import type { Review } from './reviews'

/**
 * The highest average an Airbnb listing can have, given how many of its reviews are 5 stars:
 * every other review is at most 4 stars.
 */
export function maxPossibleRating(fiveStarReviews: number, totalReviews: number): number {
  if (totalReviews <= 0) return 5
  return 5 - (totalReviews - fiveStarReviews) / totalReviews
}

/**
 * Checks each unit's hand-entered rating and review count against the imported reviews, which are
 * every 5-star Airbnb review for that listing (scripts/import-reviews.mjs). Returns one message per
 * problem; an empty list means every unit is consistent.
 *
 * This cannot prove a rating is right (only the Airbnb listing shows that), but it catches a rating
 * that cannot be right, like one value copied across every unit, or a rating left stale after
 * new reviews were imported.
 */
export function findRatingProblems(properties: Property[], fiveStarReviews: Review[]): string[] {
  const problems: string[] = []

  for (const property of properties) {
    const fiveStars = fiveStarReviews.filter((review) => review.propertySlug === property.slug).length
    const total = property.reviewCount

    if (fiveStars > total) {
      problems.push(
        `${property.name}: reviewCount is ${total}, but ${fiveStars} 5-star reviews are imported. ` +
          'Update reviewCount from the Airbnb listing.',
      )
      continue
    }

    const max = maxPossibleRating(fiveStars, total)
    // Airbnb shows two decimals, so allow for rounding up to the next hundredth.
    if (property.rating > max + 0.005) {
      problems.push(
        `${property.name}: rating is ${property.rating.toFixed(2)}, but only ${fiveStars} of its ${total} ` +
          `Airbnb reviews are 5 stars, so its rating can be at most ${max.toFixed(2)}. ` +
          'Copy the rating from the Airbnb listing.',
      )
    }
  }

  return problems
}
