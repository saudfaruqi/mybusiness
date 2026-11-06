// app/lib/post-authors.ts
// Authors for blog posts. Kept apart from posts.ts so guide files in
// lib/guides/ can import them without a circular import.
//
// Swap to a named expert (with real credentials) for stronger E-E-A-T on
// money topics: Google rewards a real, accountable author here.

import type { Author } from './posts'

export const TEAM: Author = {
  name: 'The mybusinessdeals Energy Team',
  role: 'Independent business energy brokers',
  bio: 'The mybusinessdeals energy team benchmarks UK business gas and electricity contracts against the whole market.',
}

export const ADVISORS: Author = {
  name: 'The mybusinessdeals advisors',
  role: 'Independent business utilities brokers',
  bio: 'The mybusinessdeals advisors compare business energy, insurance, waste and broadband for UK businesses.',
}
