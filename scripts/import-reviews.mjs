#!/usr/bin/env node
// Imports Airbnb guest reviews from the "Guest Reviews by Property" markdown export
// and writes src/data/guestReviews.ts.
//
// Usage: node scripts/import-reviews.mjs <path-to-export.md>
//
// Expected export format (one block per review, grouped under "## <Property>" and "### Airbnb"):
//
//   ## PBGH Garden
//   50 of the listing's 61 Airbnb reviews are 5 stars; ...
//   ### Airbnb
//   **Arlie** · Chicago, Illinois · August 2026
//
//   Excellent place. old world charm, spacious. ...
//
// Only "### Airbnb" sections under a known property heading are imported. Booking.com and VRBO
// sections are skipped. The script fails if a property's parsed count does not match the count
// stated in its "N of the listing's M Airbnb reviews" line.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PROPERTY_SLUGS = {
  'Carriage House Apartment': 'carriage-house-apartment',
  'Tiny House': 'tiny-house',
  'PBGH Sunrise': 'pbgh-sunrise',
  'PBGH East View': 'pbgh-east-view',
  'PBGH Bakery': 'pbgh-bakery',
  'PBGH Garden': 'pbgh-garden',
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DATE_RE = new RegExp(`^(${MONTHS.join('|')}) (\\d{4})$`)
const HEADER_RE = /^\*\*(.+?)\*\* · (.+)$/
const STATED_COUNT_RE = /^(\d+) of the listing's (\d+) Airbnb reviews/

const inputPath = process.argv[2]
if (!inputPath) {
  console.error('Usage: node scripts/import-reviews.mjs <path-to-export.md>')
  process.exit(1)
}

const lines = fs.readFileSync(inputPath, 'utf8').split(/\r?\n/)

const reviews = []
const statedCounts = {} // slug -> { included, onListing }
const skippedHeadings = new Set()
let slug = null
let platform = null

for (let i = 0; i < lines.length; i += 1) {
  const line = lines[i].trim()

  if (line.startsWith('## ')) {
    const heading = line.slice(3).trim()
    slug = PROPERTY_SLUGS[heading] ?? null
    platform = null
    if (!slug) skippedHeadings.add(heading)
    continue
  }
  if (line.startsWith('### ')) {
    platform = line.slice(4).trim()
    continue
  }
  if (!slug) continue

  const stated = line.match(STATED_COUNT_RE)
  if (stated) {
    statedCounts[slug] = { included: Number(stated[1]), onListing: Number(stated[2]) }
    continue
  }

  if (platform !== 'Airbnb') continue
  const header = line.match(HEADER_RE)
  if (!header) continue

  const author = header[1].trim()
  const parts = header[2].split(' · ').map((part) => part.trim())
  const date = parts.pop()
  const dateMatch = date.match(DATE_RE)
  if (!dateMatch) throw new Error(`Line ${i + 1}: could not read a "Month YYYY" date in: ${line}`)
  const location = parts.join(' · ') || undefined

  // The review text is the next paragraph (non-empty lines up to a blank line).
  let j = i + 1
  while (j < lines.length && lines[j].trim() === '') j += 1
  const paragraph = []
  while (j < lines.length && lines[j].trim() !== '') {
    paragraph.push(lines[j].trim())
    j += 1
  }
  const text = paragraph
    .join(' ')
    .replace(/\s*\*\(Translated by Airbnb\)\*/, ' (Translated by Airbnb)')
    .replace(/\s{2,}/g, ' ')
    .trim()
  if (!text || HEADER_RE.test(text)) throw new Error(`Line ${i + 1}: review by ${author} has no text`)

  reviews.push({
    author,
    location,
    date,
    sortKey: Number(dateMatch[2]) * 100 + MONTHS.indexOf(dateMatch[1]) + 1,
    text,
    propertySlug: slug,
  })
  i = j - 1
}

// Check every property against the export's own stated counts.
const errors = []
for (const propertySlug of Object.values(PROPERTY_SLUGS)) {
  const parsed = reviews.filter((review) => review.propertySlug === propertySlug).length
  const stated = statedCounts[propertySlug]
  if (!stated) errors.push(`${propertySlug}: no "N of the listing's M Airbnb reviews" line found`)
  else if (stated.included !== parsed) errors.push(`${propertySlug}: parsed ${parsed}, export says ${stated.included}`)
}
if (errors.length) {
  console.error('Review counts do not match the export:\n  ' + errors.join('\n  '))
  process.exit(1)
}

// Newest first; the sort is stable, so reviews from the same month keep the export's order.
reviews.sort((a, b) => b.sortKey - a.sortKey)

const usedIds = new Map()
const slugify = (value) => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
for (const review of reviews) {
  const month = String(review.sortKey % 100).padStart(2, '0')
  const base = `${review.propertySlug}-${slugify(review.author)}-${Math.floor(review.sortKey / 100)}-${month}`
  const count = (usedIds.get(base) ?? 0) + 1
  usedIds.set(base, count)
  review.id = count === 1 ? base : `${base}-${count}`
}

const entries = reviews.map((review) => {
  const fields = [
    `    id: ${JSON.stringify(review.id)},`,
    `    author: ${JSON.stringify(review.author)},`,
    review.location ? `    location: ${JSON.stringify(review.location)},` : null,
    `    date: ${JSON.stringify(review.date)},`,
    `    text: ${JSON.stringify(review.text)},`,
    `    propertySlug: ${JSON.stringify(review.propertySlug)},`,
  ].filter(Boolean)
  return `  {\n${fields.join('\n')}\n  },`
})

const output = `// Generated by scripts/import-reviews.mjs from the "Guest Reviews by Property" export.
// Do not edit by hand: re-run the script with a new export instead.
// 5-star Airbnb reviews only, newest first.
import type { Review } from './reviews'

export const guestReviews: Review[] = [
${entries.join('\n')}
]
`

const outPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data/guestReviews.ts')
fs.writeFileSync(outPath, output)

console.log(`Wrote ${reviews.length} reviews to ${path.relative(process.cwd(), outPath)}`)
for (const [name, propertySlug] of Object.entries(PROPERTY_SLUGS)) {
  const stated = statedCounts[propertySlug]
  console.log(`  ${name}: ${stated.included} imported, ${stated.onListing} on the Airbnb listing`)
}
if (skippedHeadings.size) console.log(`Skipped sections: ${[...skippedHeadings].join('; ')}`)
