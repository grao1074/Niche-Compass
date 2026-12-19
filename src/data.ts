import type { AffiliateProgram, Category, Niche, Platform, RiskComfort } from './types'

export const RESEARCH_VERSION = '2026.08'
export const LAST_RESEARCHED = '3 August 2026'

export const programs: AffiliateProgram[] = [
  {
    id: 'amazon', name: 'Amazon Associates',
    url: 'https://affiliate-program.amazon.com/',
    termsUrl: 'https://affiliate-program.amazon.com/help/operating/policies',
    productFit: 'Books, workbooks and creator equipment', regions: 'Country-specific programs',
    network: 'Direct', restrictions: 'Terms and category rates vary by country.', lastChecked: '2026-08-03'
  },
  {
    id: 'coursera', name: 'Coursera Affiliate Program',
    url: 'https://www.coursera.org/about/affiliates',
    termsUrl: 'https://www.coursera.org/about/affiliates',
    productFit: 'Courses and professional certificates', regions: 'Global, subject to program approval',
    network: 'Impact', restrictions: 'Only eligible purchases qualify; verify current terms.', lastChecked: '2026-08-03'
  },
  {
    id: 'edx', name: 'edX Affiliate Program',
    url: 'https://www.edx.org/affiliate-program',
    termsUrl: 'https://www.edx.org/affiliate-program',
    productFit: 'Education and career learning', regions: 'Global, subject to program approval',
    network: 'Partner network', restrictions: 'Some product categories are excluded.', lastChecked: '2026-08-03'
  },
  {
    id: 'oreilly', name: "O'Reilly Affiliate Program",
    url: 'https://www.oreilly.com/affiliates',
    termsUrl: 'https://www.oreilly.com/affiliates',
    productFit: 'Business, technology and professional learning', regions: 'Check official program',
    network: 'Partner network', restrictions: 'Approval and eligible products apply.', lastChecked: '2026-08-03'
  },
  {
    id: 'iherb', name: 'iHerb Affiliate Program',
    url: 'https://www.iherb.com/info/affiliates',
    termsUrl: 'https://www.iherb.com/info/affiliates',
    productFit: 'General wellness products', regions: 'Ships to 180+ countries; program terms vary',
    network: 'Direct and regional networks', restrictions: 'Health claims require extra care; verify local rules.', lastChecked: '2026-08-03'
  }
]

type Seed = [string, string, string, string, Platform[], string[], number, number, number, number, RiskComfort, string[]]

const relationshipSeeds: Seed[] = [
  ['couples-communication', 'Communication skills for long-term couples', 'Committed couples', 'Recurring misunderstandings and emotional disconnection', ['youtube','instagram','linkedin'], ['tutorials','storytelling','explainers'], 8.6, 7.2, 8.0, 9.2, 'low', ['amazon','coursera']],
  ['caregiver-boundaries', 'Caregiver relationship boundaries', 'Family caregivers', 'Balancing care, identity and healthy boundaries', ['youtube','instagram','linkedin'], ['storytelling','explainers'], 7.9, 7.8, 7.2, 8.9, 'medium', ['amazon','coursera']],
  ['dating-after-50', 'Dating and connection after 50', 'Single adults over 50', 'Navigating modern dating with confidence and safety', ['youtube','instagram'], ['storytelling','tutorials'], 8.2, 7.4, 7.8, 8.8, 'medium', ['amazon']],
  ['adult-friendship', 'Adult friendship and social connection', 'Adults rebuilding social circles', 'Making and maintaining meaningful friendships', ['youtube','instagram','linkedin'], ['storytelling','explainers'], 8.1, 8.0, 7.0, 9.4, 'low', ['amazon','coursera']],
  ['empty-nest-couples', 'Relationships after the children leave home', 'Empty-nest couples', 'Rebuilding shared identity and routines', ['youtube','instagram'], ['storytelling','tutorials'], 7.4, 8.2, 7.4, 9.1, 'low', ['amazon']],
  ['workplace-empathy', 'Empathetic communication at work', 'Managers and teams', 'Handling difficult conversations constructively', ['linkedin','youtube'], ['explainers','interviews'], 8.3, 6.8, 8.4, 9.3, 'low', ['coursera','oreilly']],
  ['long-distance-family', 'Staying connected across distance', 'Distributed families', 'Maintaining closeness across time zones and life stages', ['instagram','youtube'], ['storytelling','tutorials'], 7.1, 8.5, 6.8, 9.5, 'low', ['amazon']],
  ['intergenerational-talk', 'Intergenerational communication', 'Parents, adult children and grandparents', 'Bridging differences in values and communication styles', ['youtube','linkedin','instagram'], ['explainers','storytelling'], 7.8, 8.1, 7.2, 9.0, 'low', ['amazon','coursera']],
  ['blended-families', 'Practical communication in blended families', 'Stepparents and blended families', 'Building trust, routines and shared expectations', ['youtube','instagram'], ['storytelling','explainers'], 7.5, 8.0, 7.1, 8.7, 'medium', ['amazon']],
  ['men-social-connection', "Men's friendship and social connection", 'Adult men', 'Building supportive friendships without stigma', ['youtube','instagram','linkedin'], ['storytelling','interviews'], 8.0, 8.3, 7.0, 9.0, 'medium', ['amazon','coursera']],
  ['conflict-literacy', 'Everyday conflict literacy', 'Adults in home and work settings', 'Understanding disagreement before it escalates', ['youtube','linkedin','instagram'], ['explainers','tutorials'], 8.4, 7.0, 8.1, 8.8, 'medium', ['amazon','coursera']],
  ['digital-family-life', 'Healthy technology habits for families', 'Parents and multigenerational households', 'Setting realistic boundaries around devices', ['youtube','instagram','linkedin'], ['tutorials','explainers'], 8.5, 7.2, 7.8, 9.1, 'low', ['amazon','coursera']]
]

const healthSeeds: Seed[] = [
  ['healthy-routines-50', 'Healthy routines for adults 50+', 'Adults over 50', 'Building sustainable movement, sleep and daily routines', ['youtube','instagram','linkedin'], ['tutorials','explainers'], 8.8, 7.3, 8.0, 8.7, 'medium', ['amazon','coursera']],
  ['strength-busy-professionals', 'Strength training for busy professionals', 'Time-poor working adults', 'Creating realistic, repeatable strength routines', ['youtube','instagram','linkedin'], ['tutorials','shorts'], 8.5, 6.5, 8.2, 8.4, 'medium', ['amazon','coursera']],
  ['walking-mobility', 'Walking and everyday mobility', 'Adults seeking accessible movement', 'Moving consistently without extreme fitness culture', ['youtube','instagram'], ['tutorials','shorts'], 8.7, 7.6, 7.3, 9.0, 'low', ['amazon']],
  ['sleep-habits', 'Evidence-aware sleep habits', 'Adults with inconsistent routines', 'Improving sleep hygiene without treatment claims', ['youtube','instagram','linkedin'], ['explainers','tutorials'], 8.9, 6.2, 8.1, 8.0, 'medium', ['amazon','coursera']],
  ['caregiver-wellbeing', 'Wellbeing for family caregivers', 'Unpaid family caregivers', 'Protecting energy, routines and support networks', ['youtube','instagram','linkedin'], ['storytelling','explainers'], 8.2, 8.0, 7.1, 8.6, 'medium', ['amazon','coursera']],
  ['healthy-meals-one', 'Simple healthy meals for one or two', 'Solo adults and couples', 'Reducing friction in everyday meal preparation', ['youtube','instagram'], ['tutorials','shorts'], 8.4, 7.1, 7.8, 8.5, 'medium', ['amazon']],
  ['desk-mobility', 'Mobility habits for desk workers', 'Remote and office workers', 'Reducing sedentary time with practical movement breaks', ['instagram','linkedin','youtube'], ['shorts','tutorials'], 8.1, 7.4, 8.0, 8.7, 'low', ['amazon','coursera']],
  ['outdoor-beginners', 'Outdoor fitness for beginners', 'Adults new to outdoor activity', 'Starting safely with walking, hiking and cycling', ['youtube','instagram'], ['tutorials','storytelling'], 7.7, 7.9, 7.5, 8.8, 'low', ['amazon']],
  ['digital-wellbeing', 'Digital wellbeing for knowledge workers', 'Professionals with screen-heavy work', 'Creating healthier attention and screen routines', ['linkedin','youtube','instagram'], ['explainers','tutorials'], 8.3, 7.8, 7.5, 9.1, 'low', ['coursera','oreilly']],
  ['midlife-fitness', 'Midlife fitness foundations', 'Adults aged 40–60', 'Adapting sustainable fitness as life and bodies change', ['youtube','instagram'], ['tutorials','explainers'], 8.6, 7.0, 8.1, 8.2, 'medium', ['amazon','coursera']],
  ['healthy-travel', 'Healthy routines while travelling', 'Frequent travellers', 'Maintaining movement, sleep and meals on the road', ['youtube','instagram','linkedin'], ['tutorials','storytelling'], 7.4, 8.2, 7.6, 8.9, 'low', ['amazon']],
  ['health-literacy', 'Everyday health-information literacy', 'Adults navigating online health content', 'Assessing sources and avoiding misinformation', ['youtube','linkedin','instagram'], ['explainers','interviews'], 8.5, 8.4, 6.8, 8.1, 'high', ['coursera','edx']]
]

const wealthSeeds: Seed[] = [
  ['budgeting-late-starters', 'Budgeting systems for late starters', 'Adults starting financial organisation later in life', 'Building a workable spending and saving system', ['youtube','instagram','linkedin'], ['tutorials','storytelling'], 8.7, 7.5, 8.2, 8.3, 'medium', ['amazon','coursera']],
  ['career-after-40', 'Career transitions after 40', 'Mid-career professionals', 'Planning a credible career change without hype', ['linkedin','youtube','instagram'], ['storytelling','interviews','explainers'], 8.6, 7.8, 8.6, 9.0, 'low', ['coursera','edx','oreilly']],
  ['freelance-systems', 'Freelance business systems for beginners', 'New independent professionals', 'Pricing, workflow and simple business operations', ['linkedin','youtube','instagram'], ['tutorials','explainers'], 8.4, 6.8, 8.7, 8.8, 'medium', ['coursera','oreilly']],
  ['money-couples', 'Mindful money habits for couples', 'Couples organising shared finances', 'Talking about spending and shared goals', ['youtube','instagram','linkedin'], ['storytelling','tutorials'], 8.2, 7.7, 7.8, 8.1, 'medium', ['amazon','coursera']],
  ['creator-business-basics', 'Creator business basics', 'Early-stage content creators', 'Building repeatable offers and simple operations', ['youtube','linkedin','instagram'], ['tutorials','explainers'], 8.9, 6.2, 8.8, 8.7, 'medium', ['coursera','oreilly']],
  ['digital-skills-50', 'Digital skills for adults 50+', 'Older adults and career returners', 'Learning useful technology without overwhelm', ['youtube','linkedin'], ['tutorials','explainers'], 8.3, 8.1, 8.0, 9.5, 'low', ['coursera','edx','oreilly']],
  ['side-project-validation', 'Validating a side-project idea', 'Professionals exploring small businesses', 'Testing demand before spending heavily', ['youtube','linkedin','instagram'], ['tutorials','storytelling'], 8.1, 7.0, 8.5, 9.0, 'low', ['coursera','oreilly']],
  ['ethical-affiliate', 'Ethical affiliate marketing for creators', 'New creators', 'Choosing relevant offers and disclosing relationships', ['youtube','linkedin','instagram'], ['tutorials','explainers'], 8.0, 6.9, 8.6, 8.4, 'medium', ['coursera','oreilly']],
  ['remote-work-skills', 'Remote-work systems and skills', 'Distributed professionals', 'Improving communication, focus and delivery', ['linkedin','youtube','instagram'], ['tutorials','explainers'], 7.8, 7.2, 8.0, 9.3, 'low', ['coursera','edx','oreilly']],
  ['small-business-literacy', 'Small-business financial literacy', 'First-time service business owners', 'Understanding cash flow and business basics', ['youtube','linkedin'], ['explainers','tutorials'], 8.2, 7.6, 8.3, 8.0, 'high', ['coursera','edx','oreilly']],
  ['portfolio-career', 'Building a portfolio career', 'Professionals combining multiple income sources', 'Structuring work across employment and independent projects', ['linkedin','youtube'], ['storytelling','interviews'], 7.9, 8.0, 8.2, 8.8, 'medium', ['coursera','oreilly']],
  ['financial-scam-literacy', 'Financial scam and misinformation literacy', 'Everyday online consumers', 'Recognising manipulation and checking claims', ['youtube','linkedin','instagram'], ['explainers','storytelling'], 8.8, 8.5, 6.9, 8.5, 'high', ['coursera','edx']]
]

const categoryEvidence: Record<Category, { label: string; url: string }[]> = {
  relationships: [
    { label: 'Pew Research Center: Family & Relationships', url: 'https://www.pewresearch.org/topic/family-relationships/' },
    { label: 'Google Trends', url: 'https://trends.google.com/trends/' }
  ],
  health: [
    { label: 'World Health Organization: Healthy ageing', url: 'https://www.who.int/news-room/fact-sheets/detail/ageing-and-health' },
    { label: 'Google Trends', url: 'https://trends.google.com/trends/' }
  ],
  wealth: [
    { label: 'OECD: Financial education', url: 'https://www.oecd.org/financial/education/' },
    { label: 'ASIC guidance for online financial discussion', url: 'https://asic.gov.au/regulatory-resources/financial-services/giving-financial-product-advice/discussing-financial-products-and-services-online/' }
  ]
}

function buildNiche(category: Category, seed: Seed): Niche {
  const [id, name, audience, problem, platforms, formats, demand, competition, monetisation, safety, risk, affiliateIds] = seed
  return {
    id, category, name, audience, problem,
    creatorRequirements: risk === 'high' ? 'Strong subject knowledge, careful sourcing and jurisdiction-aware review.' : 'Relevant lived or professional experience and transparent sourcing.',
    platforms, formats, demand, competition, monetisation, safety, risk,
    why: `${audience} have a clear, repeatable need around ${problem.toLowerCase()}.`,
    contentAngles: {
      youtube: [`A practical guide to ${name.toLowerCase()}`, 'Real-life scenarios and common mistakes', 'Long-form questions and answers'],
      instagram: ['Quick tips and checklists', 'Short scenario breakdowns', 'Questions and reflection prompts'],
      linkedin: ['Evidence-aware explainers', 'Professional and life-stage perspectives', 'Frameworks and case reflections']
    },
    monetisationLadder: ['Build trust with useful free content', 'Offer a guide, workbook or workshop', 'Consider aligned sponsorships', 'Apply to relevant verified affiliate programs'],
    evidence: categoryEvidence[category], affiliateIds
  }
}

export const niches: Niche[] = [
  ...relationshipSeeds.map(seed => buildNiche('relationships', seed)),
  ...healthSeeds.map(seed => buildNiche('health', seed)),
  ...wealthSeeds.map(seed => buildNiche('wealth', seed))
]

export function validateCatalog(): string[] {
  const errors: string[] = []
  if (niches.length !== 36) errors.push(`Expected 36 niches, found ${niches.length}`)
  for (const category of ['relationships', 'health', 'wealth'] as Category[]) {
    const count = niches.filter(niche => niche.category === category).length
    if (count !== 12) errors.push(`Expected 12 ${category} niches, found ${count}`)
  }
  const programIds = new Set(programs.map(program => program.id))
  for (const niche of niches) {
    if (!niche.id || !niche.name || !niche.evidence.length) errors.push(`Incomplete niche: ${niche.id}`)
    if (![niche.demand, niche.competition, niche.monetisation, niche.safety].every(score => score >= 0 && score <= 10)) errors.push(`Invalid score: ${niche.id}`)
    for (const affiliateId of niche.affiliateIds) if (!programIds.has(affiliateId)) errors.push(`Unknown affiliate ${affiliateId} on ${niche.id}`)
  }
  for (const program of programs) {
    for (const key of ['url', 'termsUrl'] as const) {
      try { new URL(program[key]) } catch { errors.push(`Invalid ${key}: ${program.id}`) }
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(program.lastChecked)) errors.push(`Invalid date: ${program.id}`)
  }
  return errors
}
