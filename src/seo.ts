import { LAST_RESEARCHED, RESEARCH_VERSION } from './data'
import type { View } from './state'

/** Public origin and base path. Keep BASE_PATH in step with `base` in vite.config.ts. */
export const SITE_ORIGIN = 'https://grao1074.github.io'
export const BASE_PATH = '/Niche-Compass/'
export const SITE_URL = SITE_ORIGIN + BASE_PATH
export const SITE_NAME = 'Niche Compass'
export const OG_IMAGE = `${SITE_URL}og-image.png`

export type PageId = View | 'notfound'

interface PageMeta {
  slug: string
  title: string
  description: string
  label: string
}

export const pages: Record<PageId, PageMeta> = {
  assessment: {
    slug: '',
    label: 'Assessment',
    title: 'Find Your Content Niche: Creator Niche Quiz | Niche Compass',
    description:
      'Answer five quick questions to find a creator sub-niche in health, wealth or relationships, scored on fit, demand, competition, monetisation and safety.'
  },
  results: {
    slug: 'matches/',
    label: 'Matches',
    title: 'Your Content Niche Matches, Scored and Ranked | Niche Compass',
    description:
      'See 36 curated creator niches ranked for you, with platform content angles, a monetisation ladder, official affiliate programs and the sources behind each score.'
  },
  compare: {
    slug: 'compare/',
    label: 'Compare',
    title: 'Compare Content Niches Side by Side | Niche Compass',
    description:
      'Shortlist two or three creator niches and compare fit, demand, competition, monetisation, safety, audience and core problem in one table.'
  },
  methodology: {
    slug: 'methodology/',
    label: 'Methodology',
    title: 'How Niche Scores Work: Methodology | Niche Compass',
    description:
      'How Niche Compass weights fit, demand, competition, monetisation and safety, how the research snapshot is kept, and why affiliate payouts never affect rankings.'
  },
  notfound: {
    slug: '404.html',
    label: 'Page not found',
    title: 'Page Not Found | Niche Compass',
    description: 'This page does not exist. Start the Niche Compass assessment or read how the scores work.'
  }
}

export const NAV_VIEWS: readonly View[] = ['assessment', 'results', 'compare', 'methodology']

export function pathFor(page: PageId): string {
  return BASE_PATH + pages[page].slug
}

export function urlFor(page: PageId): string {
  return SITE_ORIGIN + pathFor(page)
}

/** Maps a URL pathname to a page. Unknown paths return 'notfound'. */
export function pageFromPath(pathname: string): PageId {
  let rest = pathname.startsWith(BASE_PATH)
    ? pathname.slice(BASE_PATH.length)
    : pathname === BASE_PATH.slice(0, -1)
      ? ''
      : null
  if (rest === null) return 'notfound'
  rest = rest.replace(/index\.html$/, '')
  if (rest && !rest.endsWith('/')) rest += '/'
  const match = NAV_VIEWS.find(view => pages[view].slug === rest)
  return match ?? 'notfound'
}

/** Questions answered visibly on the methodology page and in its FAQPage markup. */
export const faqs: { q: string; a: string }[] = [
  {
    q: 'How does Niche Compass score a niche?',
    a: 'Each niche gets five scores out of ten: fit with your experience, formats and platforms (25%), durable audience demand (25%), room for a credible point of view (20%), breadth of suitable monetisation (20%) and safety (10%). The weighted total, minus a penalty when a niche is riskier than your chosen comfort level, becomes a score out of 100.'
  },
  {
    q: 'Do affiliate commissions affect the rankings?',
    a: 'No. Rankings never use commission size or affiliate payout. Affiliate programs are listed only as official application pages so you can check current terms yourself.'
  },
  {
    q: 'Is this financial or medical advice?',
    a: 'No. Results are educational decision support. Health suggestions avoid diagnosis and treatment claims, and wealth suggestions avoid personalised advice and specific financial-product recommendations. There are no income guarantees.'
  },
  {
    q: 'Do you store my answers?',
    a: 'No account is needed. Your answers and shortlist are saved only in your own browser on this device, and no personal data is collected.'
  },
  {
    q: 'How current is the research?',
    a: `The catalogue of 36 niches is a dated editorial snapshot. The current version is ${RESEARCH_VERSION}, updated ${LAST_RESEARCHED}.`
  },
  {
    q: 'Why are some sensitive niches ranked lower for me?',
    a: 'Higher-risk topics carry regulatory and credibility requirements. When a niche is riskier than the comfort level you choose, its score is reduced so your shortlist favours a safer scope. The reduction is smaller if you have more relevant experience.'
  }
]

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function structuredData(page: PageId): object[] {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}apple-touch-icon.png`
  }
  if (page === 'notfound') return []
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      ...(page === 'assessment'
        ? []
        : [{ '@type': 'ListItem', position: 2, name: pages[page].label, item: urlFor(page) }])
    ]
  }
  const graph: object[] = [organization, breadcrumb]
  if (page === 'assessment') {
    graph.push({
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: pages.assessment.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE_URL}#organization` }
    })
  }
  if (page === 'methodology') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    })
  }
  return graph
}

/** Full set of per-page head tags, used when pre-rendering each page's HTML. */
export function headTags(page: PageId): string {
  const meta = pages[page]
  const url = page === 'notfound' ? SITE_URL : urlFor(page)
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}"/>`,
    page === 'notfound'
      ? '<meta name="robots" content="noindex"/>'
      : `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="${SITE_NAME}"/>`,
    `<meta property="og:title" content="${esc(meta.title)}"/>`,
    `<meta property="og:description" content="${esc(meta.description)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${OG_IMAGE}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:image:alt" content="Niche Compass: find a creator niche you can credibly sustain"/>`,
    `<meta property="og:locale" content="en_AU"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(meta.title)}"/>`,
    `<meta name="twitter:description" content="${esc(meta.description)}"/>`,
    `<meta name="twitter:image" content="${OG_IMAGE}"/>`
  ]
  const graph = structuredData(page)
  if (graph.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
      /</g,
      '\\u003c'
    )
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join('')
}

/** Keeps the live document head in step after client-side navigation. */
export function applyHead(page: PageId): void {
  const meta = pages[page]
  const url = page === 'notfound' ? SITE_URL : urlFor(page)
  document.title = meta.title
  const set = (selector: string, attr: string, value: string) => {
    document.querySelector(selector)?.setAttribute(attr, value)
  }
  set('meta[name="description"]', 'content', meta.description)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', meta.title)
  set('meta[property="og:description"]', 'content', meta.description)
  set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', meta.title)
  set('meta[name="twitter:description"]', 'content', meta.description)
  const ld = document.querySelector('script[type="application/ld+json"]')
  if (ld) {
    const graph = structuredData(page)
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  }
}
