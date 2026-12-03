import { guestReviews } from './guestReviews'
import { properties } from './properties'

export interface Review {
  id: string
  author: string
  /** Guest's hometown as shown on Airbnb; not every guest lists one. */
  location?: string
  date: string
  text: string
  propertySlug: string
}

/** All imported guest reviews, newest first. See scripts/import-reviews.mjs. */
export const reviews: Review[] = guestReviews

/** Review ids shown on the home page, in display order. */
const homeReviewIds = ['pbgh-garden-arlie-2026-08', 'pbgh-east-view-rachel-2026-07', 'tiny-house-roxanne-2026-06']

export const homeReviews: Review[] = homeReviewIds
  .map((id) => reviews.find((review) => review.id === id))
  .filter((review): review is Review => review !== undefined)

export function getReviewsForProperty(slug: string): Review[] {
  return reviews.filter((review) => review.propertySlug === slug)
}

export const featuredTestimonial = {
  text: 'Nick is an excellent host, very proactive, responsive, and helpful! The location is fabulous, within easy walking distance to so many attractions, restaurants and beautiful walking trails. I definitely recommend!',
  author: 'Sarah, Saint Paul, MN — Airbnb',
}

export const reviewStats = {
  /** Sum of every property's Airbnb listing review count (all star ratings). */
  total: properties.reduce((sum, property) => sum + property.reviewCount, 0),
  airbnbRating: 5,
  superhostRating: 4.99,
  mostCommonRating: '5★',
}

export const reviewFilters = [
  { label: 'All Properties', slug: null },
  { label: 'Carriage House Apartment', slug: 'carriage-house-apartment' },
  { label: 'PBGH Sunrise', slug: 'pbgh-sunrise' },
  { label: 'PBGH Garden', slug: 'pbgh-garden' },
  { label: 'PBGH East View', slug: 'pbgh-east-view' },
  { label: 'Tiny House', slug: 'tiny-house' },
  { label: 'PBGH Bakery', slug: 'pbgh-bakery' },
]
