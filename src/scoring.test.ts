import { describe, expect, it } from 'vitest'
import { niches, validateCatalog } from './data'
import { rankNiches, SCORE_WEIGHTS, scoreNiche, toggleComparison } from './scoring'
import { defaultAssessment, parseViewFromHash, sanitizeState } from './state'
import type { Assessment } from './types'

const base: Assessment = {
  category: 'relationships',
  experience: 'some',
  platforms: ['youtube'],
  formats: ['tutorials'],
  riskComfort: 'low'
}

describe('catalog', () => {
  it('contains 36 valid, balanced records', () => expect(validateCatalog()).toEqual([]))
  it('has 12 records in each category', () => {
    expect(niches.filter(n => n.category === 'relationships')).toHaveLength(12)
    expect(niches.filter(n => n.category === 'health')).toHaveLength(12)
    expect(niches.filter(n => n.category === 'wealth')).toHaveLength(12)
  })
})

describe('scoring', () => {
  it('uses weights that total one', () =>
    expect(Object.values(SCORE_WEIGHTS).reduce((a, b) => a + b, 0)).toBeCloseTo(1))

  it('returns bounded scores and stable ordering', () => {
    const r = rankNiches(niches, base)
    expect(r).toHaveLength(36)
    expect(r.every(x => x.overall >= 0 && x.overall <= 100)).toBe(true)
    expect(r[0].overall).toBeGreaterThanOrEqual(r[1].overall)
  })

  it('down-ranks high-risk topics for a low-risk beginner', () => {
    const n = niches.find(x => x.id === 'small-business-literacy')!
    expect(scoreNiche(n, { ...base, experience: 'advanced', riskComfort: 'high' }).overall).toBeGreaterThan(
      scoreNiche(n, { ...base, experience: 'starting', riskComfort: 'low' }).overall
    )
  })

  it('limits comparison selection to three', () => {
    expect(toggleComparison(['a', 'b', 'c'], 'd')).toEqual(['a', 'b', 'c'])
    expect(toggleComparison(['a', 'b'], 'c')).toEqual(['a', 'b', 'c'])
    expect(toggleComparison(['a', 'b'], 'a')).toEqual(['b'])
  })
})

describe('state & routing helpers', () => {
  it('falls back to assessment for empty or unknown hashes', () => {
    expect(parseViewFromHash('')).toBe('assessment')
    expect(parseViewFromHash('#unknown-page')).toBe('assessment')
    expect(parseViewFromHash('#results')).toBe('results')
    expect(parseViewFromHash('#compare')).toBe('compare')
    expect(parseViewFromHash('#methodology')).toBe('methodology')
  })

  it('sanitizes partial or corrupted saved state safely', () => {
    expect(sanitizeState(null)).toEqual({ assessment: defaultAssessment, comparisons: [] })
    const cleaned = sanitizeState({
      assessment: {
        category: 'invalid',
        experience: 'advanced',
        platforms: ['youtube', 'tiktok', 'youtube'],
        formats: [],
        riskComfort: 'high'
      },
      comparisons: [
        'couples-communication',
        'nonexistent-id',
        'sleep-habits',
        'career-after-40',
        'desk-mobility'
      ]
    })
    expect(cleaned.assessment).toEqual({
      category: defaultAssessment.category,
      experience: 'advanced',
      platforms: ['youtube'],
      formats: defaultAssessment.formats,
      riskComfort: 'high'
    })
    expect(cleaned.comparisons).toEqual([
      'couples-communication',
      'sleep-habits',
      'career-after-40'
    ])
  })
})

describe('page routing', () => {
  it('maps real URLs to pages and unknown URLs to not found', async () => {
    const { pageFromPath, pathFor } = await import('./seo')
    expect(pageFromPath('/Niche-Compass/')).toBe('assessment')
    expect(pageFromPath('/Niche-Compass')).toBe('assessment')
    expect(pageFromPath('/Niche-Compass/index.html')).toBe('assessment')
    expect(pageFromPath('/Niche-Compass/matches/')).toBe('results')
    expect(pageFromPath('/Niche-Compass/matches')).toBe('results')
    expect(pageFromPath('/Niche-Compass/compare/index.html')).toBe('compare')
    expect(pageFromPath('/Niche-Compass/methodology/')).toBe('methodology')
    expect(pageFromPath('/Niche-Compass/nope/')).toBe('notfound')
    expect(pageFromPath('/elsewhere/')).toBe('notfound')
    expect(pathFor('results')).toBe('/Niche-Compass/matches/')
  })

  it('gives every page a unique title and description within search-result limits', async () => {
    const { pages, NAV_VIEWS } = await import('./seo')
    const titles = NAV_VIEWS.map(v => pages[v].title)
    const descriptions = NAV_VIEWS.map(v => pages[v].description)
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
    titles.forEach(t => expect(t.length).toBeLessThanOrEqual(65))
    descriptions.forEach(d => expect(d.length).toBeLessThanOrEqual(165))
  })
})
