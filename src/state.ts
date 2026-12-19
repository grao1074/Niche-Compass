import { niches } from './data'
import type { Assessment, Category, Experience, Platform, RiskComfort } from './types'

export type View = 'assessment' | 'results' | 'compare' | 'methodology'

export const STORAGE_KEY = 'niche-compass-state-v1'

export const VALID_VIEWS: readonly View[] = ['assessment', 'results', 'compare', 'methodology']
export const VALID_CATEGORIES: readonly Category[] = ['relationships', 'health', 'wealth']
export const VALID_EXPERIENCES: readonly Experience[] = ['starting', 'some', 'experienced', 'advanced']
export const VALID_PLATFORMS: readonly Platform[] = ['youtube', 'instagram', 'linkedin']
export const VALID_FORMATS = ['tutorials', 'storytelling', 'shorts', 'explainers', 'interviews'] as const
export const VALID_RISKS: readonly RiskComfort[] = ['low', 'medium', 'high']

export const defaultAssessment: Assessment = {
  category: 'relationships',
  experience: 'some',
  platforms: ['youtube', 'instagram'],
  formats: ['tutorials', 'explainers'],
  riskComfort: 'low'
}

export function parseViewFromHash(hash: string): View {
  const cleaned = hash.replace(/^#/, '')
  return (VALID_VIEWS as readonly string[]).includes(cleaned) ? (cleaned as View) : 'assessment'
}

export function sanitizeState(raw: unknown): { assessment: Assessment; comparisons: string[] } {
  if (!raw || typeof raw !== 'object') {
    return { assessment: defaultAssessment, comparisons: [] }
  }

  const record = raw as Record<string, unknown>
  const rawAssessment =
    record.assessment && typeof record.assessment === 'object'
      ? (record.assessment as Record<string, unknown>)
      : {}

  const category = (VALID_CATEGORIES as readonly unknown[]).includes(rawAssessment.category)
    ? (rawAssessment.category as Category)
    : defaultAssessment.category

  const experience = (VALID_EXPERIENCES as readonly unknown[]).includes(rawAssessment.experience)
    ? (rawAssessment.experience as Experience)
    : defaultAssessment.experience

  const platforms = Array.isArray(rawAssessment.platforms)
    ? Array.from(
        new Set(
          rawAssessment.platforms.filter((p): p is Platform =>
            (VALID_PLATFORMS as readonly unknown[]).includes(p)
          )
        )
      )
    : []

  const formats = Array.isArray(rawAssessment.formats)
    ? Array.from(
        new Set(
          rawAssessment.formats.filter((f): f is string =>
            (VALID_FORMATS as readonly unknown[]).includes(f)
          )
        )
      )
    : []

  const riskComfort = (VALID_RISKS as readonly unknown[]).includes(rawAssessment.riskComfort)
    ? (rawAssessment.riskComfort as RiskComfort)
    : defaultAssessment.riskComfort

  const validNicheIds = new Set(niches.map(n => n.id))
  const comparisons = Array.isArray(record.comparisons)
    ? Array.from(
        new Set(
          record.comparisons.filter(
            (id): id is string => typeof id === 'string' && validNicheIds.has(id)
          )
        )
      ).slice(0, 3)
    : []

  return {
    assessment: {
      category,
      experience,
      platforms: platforms.length ? platforms : defaultAssessment.platforms,
      formats: formats.length ? formats : defaultAssessment.formats,
      riskComfort
    },
    comparisons
  }
}

export function loadState(): { assessment: Assessment; comparisons: string[] } {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return sanitizeState(JSON.parse(saved))
  } catch {
    /* A controlled no-op keeps the app usable when storage is blocked or malformed. */
  }
  return { assessment: defaultAssessment, comparisons: [] }
}

export function saveState(assessment: Assessment, comparisons: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ assessment, comparisons }))
  } catch {
    /* A controlled no-op keeps the app usable when storage is blocked. */
  }
}
