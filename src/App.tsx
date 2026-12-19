import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  Compass,
  Download,
  ExternalLink,
  HeartHandshake,
  Info,
  Menu,
  MonitorPlay,
  Network,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide-react'
import { LAST_RESEARCHED, niches, programs, RESEARCH_VERSION } from './data'
import { rankNiches, SCORE_WEIGHTS, toggleComparison } from './scoring'
import { defaultAssessment, loadState, saveState, type View } from './state'
import { applyHead, faqs, NAV_VIEWS, pageFromPath, pages, pathFor, type PageId } from './seo'
import type { Assessment, Category, Platform, RankedNiche, RiskComfort } from './types'

const categoryIcon = { relationships: HeartHandshake, health: Activity, wealth: BriefcaseBusiness }
const categoryLabel: Record<Category, string> = {
  relationships: 'Relationships',
  health: 'Health',
  wealth: 'Wealth'
}
const platformIcon = { youtube: MonitorPlay, instagram: Camera, linkedin: Network }
const platformLabel: Record<Platform, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  linkedin: 'LinkedIn'
}
const riskLabel: Record<RiskComfort, string> = {
  low: 'Lower risk',
  medium: 'Balanced',
  high: 'Higher risk'
}

/** A real link to a page that the app handles without a full reload. */
function RouteLink({
  to,
  onNavigate,
  className,
  children,
  ...rest
}: {
  to: View
  onNavigate: (view: View) => void
  className?: string
  children: React.ReactNode
  'aria-label'?: string
  'aria-current'?: 'page' | undefined
}) {
  return (
    <a
      href={pathFor(to)}
      className={className}
      onClick={event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return
        }
        event.preventDefault()
        onNavigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

function Brand({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <RouteLink to="assessment" onNavigate={onNavigate} className="brand" aria-label="Niche Compass home">
      <span className="brand-mark">
        <Compass aria-hidden="true" />
      </span>
      <span>Niche Compass</span>
    </RouteLink>
  )
}

function Header({
  view,
  comparisonCount,
  setView
}: {
  view: PageId
  comparisonCount: number
  setView: (view: View) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (next: View) => {
    setView(next)
    setMenuOpen(false)
  }

  return (
    <header className={`header ${menuOpen ? 'menu-open' : ''}`}>
      <Brand onNavigate={navigate} />
      <nav aria-label="Main navigation">
        {NAV_VIEWS.map(item => (
          <RouteLink
            key={item}
            to={item}
            onNavigate={navigate}
            className={`${view === item ? 'active' : ''} ${item === 'assessment' ? 'nav-mobile-only' : ''}`.trim()}
            aria-current={view === item ? 'page' : undefined}
          >
            {pages[item].label}
            {item === 'compare' && comparisonCount > 0 ? (
              <span className="nav-badge">{comparisonCount}</span>
            ) : null}
          </RouteLink>
        ))}
      </nav>
      <RouteLink to="assessment" onNavigate={navigate} className="header-action">
        <RefreshCw aria-hidden="true" /> <span>Start assessment</span>
      </RouteLink>
      <button
        type="button"
        className="mobile-menu"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Stepper({ current, onNavigate }: { current: number; onNavigate: (view: View) => void }) {
  return (
    <div className="stepper" aria-label={`Step ${current} of 3`}>
      <RouteLink to="assessment" onNavigate={onNavigate} className={current >= 1 ? 'on' : ''}>
        <b>1</b> Assessment
      </RouteLink>
      <i aria-hidden="true" />
      <RouteLink to="results" onNavigate={onNavigate} className={current >= 2 ? 'on' : ''}>
        <b>2</b> Your matches
      </RouteLink>
      <i aria-hidden="true" />
      <RouteLink to="compare" onNavigate={onNavigate} className={current >= 3 ? 'on' : ''}>
        <b>3</b> Compare
      </RouteLink>
    </div>
  )
}

function ScoreRail({ onNavigate }: { onNavigate: (view: View) => void }) {
  const scores = [
    ['Fit', '25%', 'Your experience, formats and platforms.'],
    ['Demand', '25%', 'Durable audience interest and need.'],
    ['Competition opportunity', '20%', 'Room for a credible point of view.'],
    ['Monetisation', '20%', 'Breadth of suitable revenue paths.'],
    ['Safety', '10%', 'Claims, regulation and credibility risk.']
  ]

  return (
    <aside className="score-rail">
      <h2>How scoring works</h2>
      <p>Every match uses five factors that support sustainable content.</p>
      {scores.map(([name, weight, copy], index) => (
        <div className="score-factor" key={name}>
          <span>{index + 1}</span>
          <div>
            <strong>
              {name} <em>{weight}</em>
            </strong>
            <p>{copy}</p>
          </div>
        </div>
      ))}
      <div className="research-stamp">
        <BookOpen />
        <div>
          <strong>Research snapshot {RESEARCH_VERSION}</strong>
          <span>Updated {LAST_RESEARCHED}</span>
        </div>
      </div>
      <RouteLink to="methodology" onNavigate={onNavigate} className="text-link">
        View full methodology <ArrowRight aria-hidden="true" />
      </RouteLink>
      <div className="warning">
        <Info />
        <div>
          <strong>Important</strong>
          <p>Results are educational, not medical or financial advice. No income guarantees.</p>
        </div>
      </div>
    </aside>
  )
}

function Toggle<T extends string>({
  value,
  selected,
  onClick,
  children
}: {
  value: T
  selected: boolean
  onClick: (value: T) => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      className={`choice ${selected ? 'selected' : ''}`}
      aria-pressed={selected}
      onClick={() => onClick(value)}
    >
      {children}
      {selected ? <Check /> : null}
    </button>
  )
}

function AssessmentView({
  assessment,
  setAssessment,
  onReset,
  onSubmit,
  onNavigate
}: {
  assessment: Assessment
  setAssessment: (assessment: Assessment) => void
  onReset: () => void
  onSubmit: () => void
  onNavigate: (view: View) => void
}) {
  const toggleArray = <T extends string>(key: 'platforms' | 'formats', value: T) => {
    const current = assessment[key] as T[]
    const next = current.includes(value)
      ? current.filter(item => item !== value)
      : [...current, value]
    if (next.length) setAssessment({ ...assessment, [key]: next })
  }

  return (
    <main className="assessment-layout">
      <section className="assessment-main">
        <Stepper current={1} onNavigate={onNavigate} />
        <div className="assessment-intro">
          <div>
            <h1>What can you credibly help people with?</h1>
            <p>
              Your answers help us find content sub-niches where your experience meets real demand,
              with safe and realistic monetisation paths.
            </p>
          </div>
          <div className="compass-path" aria-hidden="true">
            <Compass />
            <span>Relationships</span>
            <span>Health</span>
            <span>Wealth</span>
          </div>
        </div>

        <div className="question-row">
          <div className="question-label">
            <Sparkles />
            <div>
              <h2 className="question-title">1. Choose your primary category</h2>
              <p>Pick the area you most enjoy and know.</p>
            </div>
          </div>
          <div className="choice-grid three">
            {(['relationships', 'health', 'wealth'] as Category[]).map(category => {
              const Icon = categoryIcon[category]
              return (
                <Toggle
                  key={category}
                  value={category}
                  selected={assessment.category === category}
                  onClick={value => setAssessment({ ...assessment, category: value })}
                >
                  <Icon />
                  {categoryLabel[category]}
                </Toggle>
              )
            })}
          </div>
        </div>

        <div className="question-row">
          <div className="question-label">
            <Users />
            <div>
              <h2 className="question-title">2. Your relevant experience</h2>
              <p>Choose the level you can demonstrate.</p>
            </div>
          </div>
          <div className="choice-grid four">
            {(
              [
                ['starting', 'Just starting'],
                ['some', 'Some experience'],
                ['experienced', 'More experienced'],
                ['advanced', 'Advanced']
              ] as const
            ).map(([value, label]) => (
              <Toggle
                key={value}
                value={value}
                selected={assessment.experience === value}
                onClick={experience => setAssessment({ ...assessment, experience })}
              >
                {label}
              </Toggle>
            ))}
          </div>
        </div>

        <div className="question-row">
          <div className="question-label">
            <MonitorPlay />
            <div>
              <h2 className="question-title">3. Preferred platforms</h2>
              <p>Choose at least one place you will create consistently.</p>
            </div>
          </div>
          <div className="choice-grid three">
            {(['youtube', 'instagram', 'linkedin'] as Platform[]).map(platform => {
              const Icon = platformIcon[platform]
              return (
                <Toggle
                  key={platform}
                  value={platform}
                  selected={assessment.platforms.includes(platform)}
                  onClick={value => toggleArray('platforms', value)}
                >
                  <Icon />
                  {platformLabel[platform]}
                </Toggle>
              )
            })}
          </div>
        </div>

        <div className="question-row">
          <div className="question-label">
            <BookOpen />
            <div>
              <h2 className="question-title">4. Content formats you enjoy</h2>
              <p>Select at least one format you can sustain.</p>
            </div>
          </div>
          <div className="choice-grid three">
            {(
              [
                ['tutorials', 'Tutorials / How-to'],
                ['storytelling', 'Stories / Personal'],
                ['shorts', 'Short tips / Reels'],
                ['explainers', 'Explainers / Education'],
                ['interviews', 'Interviews / Q&A']
              ] as const
            ).map(([value, label]) => (
              <Toggle
                key={value}
                value={value}
                selected={assessment.formats.includes(value)}
                onClick={format => toggleArray('formats', format)}
              >
                {label}
              </Toggle>
            ))}
          </div>
        </div>

        <div className="question-row risk-row">
          <div className="question-label">
            <ShieldCheck />
            <div>
              <h2 className="question-title">5. Your comfort with sensitive topics</h2>
              <p>We will adjust higher-risk recommendations.</p>
            </div>
          </div>
          <div className="risk-control">
            <div>
              <span>Safer topics</span>
              <span>Sensitive topics</span>
            </div>
            <input
              aria-label="Risk comfort"
              type="range"
              min="0"
              max="2"
              value={{ low: 0, medium: 1, high: 2 }[assessment.riskComfort]}
              onChange={event =>
                setAssessment({
                  ...assessment,
                  riskComfort: (['low', 'medium', 'high'] as const)[Number(event.target.value)]
                })
              }
            />
            <output>{riskLabel[assessment.riskComfort]}</output>
          </div>
        </div>

        <div className="assessment-submit">
          <button type="button" className="primary" onClick={onSubmit}>
            See my niche matches <ArrowRight />
          </button>
          <button type="button" className="ghost-reset" onClick={onReset}>
            Reset defaults
          </button>
          <span>
            <ShieldCheck /> No account needed. Answers stay on this device.
          </span>
        </div>
      </section>
      <ScoreRail onNavigate={onNavigate} />
    </main>
  )
}

function PlatformIcons({ platforms }: { platforms: Platform[] }) {
  return (
    <span className="platform-icons">
      {platforms.map(platform => {
        const Icon = platformIcon[platform]
        return <Icon key={platform} aria-label={platformLabel[platform]} />
      })}
    </span>
  )
}

function AffiliateAccordion({ niche }: { niche: RankedNiche }) {
  const matching = programs.filter(program => niche.affiliateIds.includes(program.id))
  return (
    <details open>
      <summary>
        Explore verified affiliate programs <ChevronDown />
      </summary>
      <div className="accordion-content">
        <p className="affiliate-note">
          Official application pages only. Ranking never uses commission size.
        </p>
        {matching.map(program => (
          <div className="program-row" key={program.id}>
            <div>
              <strong>{program.name}</strong>
              <span>{program.productFit}</span>
            </div>
            <div>
              <span>{program.regions}</span>
              <small>Checked {program.lastChecked}</small>
            </div>
            <a href={program.url} target="_blank" rel="noreferrer">
              View official program <ExternalLink />
            </a>
          </div>
        ))}
        <p className="disclosure">
          Program terms and availability change. Verify current terms before publishing. If tracked
          affiliate links are added later, disclose them clearly near the recommendation.
        </p>
      </div>
    </details>
  )
}

function ResultsView({
  ranked,
  selected,
  setSelected,
  comparisons,
  setComparisons,
  onNavigate
}: {
  ranked: RankedNiche[]
  selected: RankedNiche
  setSelected: (niche: RankedNiche) => void
  comparisons: string[]
  setComparisons: (ids: string[]) => void
  onNavigate: (view: View) => void
}) {
  const [category, setCategory] = useState<'all' | Category>('all')
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const detailRef = useRef<HTMLElement>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ranked.filter(niche => {
      if (category !== 'all' && niche.category !== category) return false
      if (!q) return true
      return (
        niche.name.toLowerCase().includes(q) ||
        niche.audience.toLowerCase().includes(q) ||
        niche.problem.toLowerCase().includes(q)
      )
    })
  }, [ranked, category, query])

  const visible = showAll ? filtered : filtered.slice(0, 8)
  const activeSelected = visible.find(niche => niche.id === selected.id) ?? visible[0] ?? null

  const inCompare = activeSelected ? comparisons.includes(activeSelected.id) : false
  const compareFull = !inCompare && comparisons.length >= 3

  const handlePrint = () => {
    const details = Array.from(detailRef.current?.querySelectorAll('details') ?? [])
    const previouslyClosed = details.filter(el => !el.open)
    previouslyClosed.forEach(el => {
      el.open = true
    })
    window.print()
    previouslyClosed.forEach(el => {
      el.open = false
    })
  }

  return (
    <main className="results-page">
      <section className="results-list">
        <Stepper current={2} onNavigate={onNavigate} />
        <div className="results-heading">
          <div>
            <h1>Your strongest niche matches</h1>
            <p>
              Rankings balance creator fit, market demand, competition, monetisation potential, and
              safety. We never rank by affiliate payout alone.
            </p>
          </div>
          <Compass aria-hidden="true" />
        </div>

        <div className="result-controls">
          <div className="filter-group">
            <select
              aria-label="Filter category"
              value={category}
              onChange={event => setCategory(event.target.value as 'all' | Category)}
            >
              <option value="all">All categories ({ranked.length})</option>
              <option value="relationships">Relationships</option>
              <option value="health">Health</option>
              <option value="wealth">Wealth</option>
            </select>
            <label className="search-box">
              <Search aria-hidden="true" />
              <input
                type="search"
                aria-label="Search niches"
                placeholder="Search niches or audiences..."
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
            </label>
          </div>
          <RouteLink to="methodology" onNavigate={onNavigate} className="method-link">
            <Info aria-hidden="true" /> How scores work
          </RouteLink>
        </div>

        {visible.length === 0 ? (
          <div className="empty-inline">
            <p>No niches match &ldquo;{query}&rdquo; in this category.</p>
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setCategory('all')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="list-header">
              <span>Rank</span>
              <span>Niche</span>
              <span>Category</span>
              <span>Best platforms</span>
              <span>Score</span>
              <span>Safety</span>
              <span>Why it fits</span>
            </div>
            {visible.map((niche, index) => {
              const Icon = categoryIcon[niche.category]
              const checked = comparisons.includes(niche.id)
              const isSelected = activeSelected?.id === niche.id
              return (
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  className={`niche-row ${isSelected ? 'active' : ''}`}
                  key={niche.id}
                  onClick={() => setSelected(niche)}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelected(niche)
                    }
                  }}
                >
                  <label
                    className="rank-check"
                    onClick={event => event.stopPropagation()}
                    onKeyDown={event => event.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!checked && comparisons.length >= 3}
                      onChange={() => setComparisons(toggleComparison(comparisons, niche.id))}
                      aria-label={`Compare ${niche.name}`}
                    />
                    <b>{index + 1}</b>
                  </label>
                  <span className="niche-name">
                    <Icon />
                    <strong>{niche.name}</strong>
                  </span>
                  <span>{categoryLabel[niche.category]}</span>
                  <PlatformIcons platforms={niche.platforms} />
                  <strong className="score">
                    {niche.overall}
                    <small>/100</small>
                  </strong>
                  <ShieldCheck
                    aria-label={niche.safety < 8.4 ? 'Higher caution' : 'Safer scope'}
                    className={niche.safety < 8.4 ? 'caution' : ''}
                  />
                  <span className="why">{niche.why}</span>
                  <ChevronRight aria-hidden="true" />
                </div>
              )
            })}
            {filtered.length > 8 ? (
              <div className="list-more">
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setShowAll(prev => !prev)}
                >
                  {showAll ? 'Show top 8 matches' : `Show all ${filtered.length} matches`}
                </button>
              </div>
            ) : null}
          </>
        )}

        <p className="safe-note">
          <ShieldCheck /> Higher-risk topics are down-ranked when your answers suggest a safer
          scope.
        </p>
      </section>

      <aside className="result-detail" ref={detailRef}>
        {activeSelected ? (
          <>
            <div className="detail-title">
              <div>
                <span>{categoryLabel[activeSelected.category]} · Overall score</span>
                <h2>{activeSelected.name}</h2>
              </div>
              <strong>
                {activeSelected.overall}
                <small>/100</small>
              </strong>
            </div>

            <section>
              <h3>
                <Users /> Audience &amp; problem summary
              </h3>
              <p>
                <strong>{activeSelected.audience}</strong> want practical help with{' '}
                {activeSelected.problem.toLowerCase()}.
              </p>
            </section>

            <section>
              <h3>
                <BookOpen /> Content angles by platform
              </h3>
              <div className="angles">
                {(['youtube', 'linkedin', 'instagram'] as Platform[]).map(platform => {
                  const Icon = platformIcon[platform]
                  return (
                    <div key={platform}>
                      <strong>
                        <Icon />
                        {platformLabel[platform]}
                      </strong>
                      <ul>
                        {activeSelected.contentAngles[platform].slice(0, 3).map(item => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </section>

            <section>
              <h3>
                <CircleDollarSign /> Monetisation ladder
              </h3>
              <ol className="ladder">
                {activeSelected.monetisationLadder.map((item, index) => (
                  <li key={item}>
                    <b>{index + 1}</b>
                    {item}
                  </li>
                ))}
              </ol>
            </section>

            <div className="detail-actions">
              {inCompare && comparisons.length >= 2 ? (
                <button
                  type="button"
                  className="primary"
                  onClick={() => onNavigate('compare')}
                >
                  <Users /> Compare now ({comparisons.length})
                </button>
              ) : inCompare ? (
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setComparisons(toggleComparison(comparisons, activeSelected.id))}
                >
                  <Check /> Added to compare (click to remove)
                </button>
              ) : (
                <button
                  type="button"
                  className="primary"
                  disabled={compareFull}
                  onClick={() => setComparisons(toggleComparison(comparisons, activeSelected.id))}
                >
                  <Users /> {compareFull ? 'Compare full (3/3)' : 'Add to compare'}
                </button>
              )}
              <button type="button" className="secondary" onClick={handlePrint}>
                <Download /> Save as PDF
              </button>
            </div>

            <details>
              <summary>
                See score breakdown and methodology <ChevronDown />
              </summary>
              <div className="score-breakdown">
                <span>
                  Fit <b>{activeSelected.fit}/10</b>
                </span>
                <span>
                  Demand <b>{activeSelected.demand}/10</b>
                </span>
                <span>
                  Competition <b>{activeSelected.competition}/10</b>
                </span>
                <span>
                  Monetisation <b>{activeSelected.monetisation}/10</b>
                </span>
                <span>
                  Safety <b>{activeSelected.safety}/10</b>
                </span>
              </div>
            </details>

            <AffiliateAccordion niche={activeSelected} />

            <details>
              <summary>
                Review risks, credibility and sources <ChevronDown />
              </summary>
              <div className="accordion-content">
                <p>
                  <strong>Creator requirement:</strong> {activeSelected.creatorRequirements}
                </p>
                {activeSelected.category === 'wealth' ? (
                  <p className="warning-line">
                    Educational content only. Financial product advice or referrals may be regulated
                    in your jurisdiction.
                  </p>
                ) : null}
                <ul>
                  {activeSelected.evidence.map(source => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.label} <ExternalLink />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </>
        ) : (
          <div className="empty-inline">
            <p>Select a niche from the list to inspect its breakdown.</p>
          </div>
        )}
      </aside>

      <CompareTray
        ranked={ranked}
        comparisons={comparisons}
        setComparisons={setComparisons}
        onCompare={() => onNavigate('compare')}
      />
    </main>
  )
}

function CompareTray({
  ranked,
  comparisons,
  setComparisons,
  onCompare
}: {
  ranked: RankedNiche[]
  comparisons: string[]
  setComparisons: (ids: string[]) => void
  onCompare: () => void
}) {
  const chosen = comparisons
    .map(id => ranked.find(niche => niche.id === id))
    .filter(Boolean) as RankedNiche[]

  const helperText =
    chosen.length === 0
      ? 'Select 2–3 niches to compare'
      : chosen.length === 1
        ? 'Select 1 more niche to compare'
        : 'Ready to compare side by side'

  return (
    <div className="compare-tray" aria-label="Comparison tray">
      <div className="tray-summary">
        <strong>Compare ({chosen.length}/3)</strong>
        <span>{helperText}</span>
      </div>
      <div className="tray-items">
        {chosen.map((niche, index) => (
          <div className="tray-item" key={niche.id}>
            <b>{index + 1}</b>
            <span>{niche.name}</span>
            <button
              type="button"
              onClick={() => setComparisons(toggleComparison(comparisons, niche.id))}
              aria-label={`Remove ${niche.name}`}
            >
              <X />
            </button>
          </div>
        ))}
        {chosen.length < 3 ? <div className="tray-empty">+ Add a niche</div> : null}
      </div>
      <button
        type="button"
        className="primary"
        disabled={chosen.length < 2}
        onClick={onCompare}
      >
        Compare now <ArrowRight />
      </button>
    </div>
  )
}

function CompareView({
  ranked,
  comparisons,
  setComparisons,
  setView
}: {
  ranked: RankedNiche[]
  comparisons: string[]
  setComparisons: (ids: string[]) => void
  setView: (view: View) => void
}) {
  const chosen = comparisons
    .map(id => ranked.find(niche => niche.id === id))
    .filter(Boolean) as RankedNiche[]

  return (
    <main className="simple-page">
      <RouteLink to="results" onNavigate={setView} className="back">
        <ArrowLeft aria-hidden="true" /> Back to results
      </RouteLink>
      <Stepper current={3} onNavigate={setView} />
      <h1>Compare your strongest options</h1>
      <p>
        Use the same evidence dimensions for every niche. The best choice is the one you can
        credibly sustain, not the one with the largest affiliate payout.
      </p>

      {chosen.length < 2 ? (
        <div className="empty-state">
          <Users />
          <h2>Choose at least two niches</h2>
          <p>
            {chosen.length === 1
              ? `You currently have "${chosen[0].name}" selected. Pick at least one more niche to compare side by side.`
              : 'Return to your matches and select two or three options.'}
          </p>
          <RouteLink to="results" onNavigate={setView} className="primary">
            Choose niches
          </RouteLink>
        </div>
      ) : (
        <div className="compare-table-wrap">
          <table className="compare-grid-table">
            <thead>
              <tr>
                <th scope="col" className="compare-corner">
                  Dimension
                </th>
                {chosen.map(niche => (
                  <th scope="col" key={niche.id} className="compare-col-head">
                    <div className="compare-head-inner">
                      <h2>{niche.name}</h2>
                      <button
                        type="button"
                        className="compare-remove"
                        onClick={() => setComparisons(toggleComparison(comparisons, niche.id))}
                        aria-label={`Remove ${niche.name} from comparison`}
                      >
                        <X />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Category</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{categoryLabel[niche.category]}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Overall score</th>
                {chosen.map(niche => (
                  <td key={niche.id}>
                    <b className="big-score">{niche.overall}</b>
                    <span className="score-denom"> / 100</span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Creator fit</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.fit}/10</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Demand</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.demand}/10</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Competition opportunity</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.competition}/10</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Monetisation breadth</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.monetisation}/10</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Safety</th>
                {chosen.map(niche => (
                  <td key={niche.id}>
                    <span className={niche.safety < 8.4 ? 'caution-text' : ''}>
                      {niche.safety}/10 ({riskLabel[niche.risk]})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Best platforms</th>
                {chosen.map(niche => (
                  <td key={niche.id}>
                    <PlatformIcons platforms={niche.platforms} />
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">Audience</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.audience}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Core problem</th>
                {chosen.map(niche => (
                  <td key={niche.id}>{niche.problem}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <section className="compare-guide">
        <h2>How to read the comparison</h2>
        <p>
          Every niche is measured on the same five dimensions, each scored out of ten, so you can
          see the trade-offs behind each overall score.
        </p>
        <dl>
          <dt>Creator fit</dt>
          <dd>How well the niche suits your experience, preferred formats and platforms.</dd>
          <dt>Demand</dt>
          <dd>How durable the audience&rsquo;s interest and need are.</dd>
          <dt>Competition opportunity</dt>
          <dd>How much room there is for a credible, differentiated point of view.</dd>
          <dt>Monetisation breadth</dt>
          <dd>How many suitable revenue paths the niche supports.</dd>
          <dt>Safety</dt>
          <dd>Claims, regulation and credibility risks you would need to manage.</dd>
        </dl>
        <p>
          A close overall score is a prompt to look at audience and core problem: pick the niche
          whose people you understand and can keep helping for years.
        </p>
      </section>
    </main>
  )
}

function MethodologyView({
  returnView,
  setView
}: {
  returnView: View
  setView: (view: View) => void
}) {
  const backTarget = returnView === 'results' ? 'results' : 'assessment'
  return (
    <main className="simple-page methodology">
      <RouteLink to={backTarget} onNavigate={setView} className="back">
        <ArrowLeft aria-hidden="true" />{' '}
        {backTarget === 'results' ? 'Back to results' : 'Back to assessment'}
      </RouteLink>
      <h1>How Niche Compass works</h1>
      <p>
        Niche Compass is a structured starting point for creator research. It combines your answers
        with a dated editorial snapshot. It does not predict income or replace professional advice.
      </p>
      <div className="method-sections">
        <section>
          <h2>Transparent weighting</h2>
          {Object.entries(SCORE_WEIGHTS).map(([label, weight]) => (
            <div className="weight-row" key={label}>
              <span>{label[0].toUpperCase() + label.slice(1)}</span>
              <div>
                <i style={{ width: `${weight * 100}%` }} />
              </div>
              <strong>{weight * 100}%</strong>
            </div>
          ))}
        </section>
        <section>
          <h2>What the scores mean</h2>
          <p>
            <strong>Fit</strong> reflects experience, platform and sustainable format alignment.{' '}
            <strong>Demand</strong> estimates durable audience need.{' '}
            <strong>Competition opportunity</strong> rewards room for clear differentiation.{' '}
            <strong>Monetisation</strong> reflects breadth of suitable models.{' '}
            <strong>Safety</strong> considers claims, regulation and credibility requirements.
          </p>
        </section>
        <section>
          <h2>Research and affiliate policy</h2>
          <p>
            The current catalogue contains 36 editorially curated niches and five official program
            application pages. Affiliate payout never affects rankings. Terms and regional
            availability should always be verified before publishing.
          </p>
          <p>
            Snapshot version {RESEARCH_VERSION}, updated {LAST_RESEARCHED}.
          </p>
        </section>
        <section className="warning">
          <Info />
          <div>
            <h2>Health and wealth boundaries</h2>
            <p>
              Health suggestions are educational and avoid diagnosis or treatment claims. Wealth
              suggestions avoid personalised advice and specific financial-product recommendations.
              Australian creators should review ASIC guidance before posting finance content or
              referral links.
            </p>
            <a
              href="https://asic.gov.au/regulatory-resources/financial-services/giving-financial-product-advice/discussing-financial-products-and-services-online/"
              target="_blank"
              rel="noreferrer"
            >
              Read ASIC guidance <ExternalLink />
            </a>
          </div>
        </section>
        <section className="faq">
          <h2>Frequently asked questions</h2>
          {faqs.map(item => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

function NotFoundView({ setView }: { setView: (view: View) => void }) {
  return (
    <main className="simple-page">
      <h1>Page not found</h1>
      <p>That page doesn&rsquo;t exist or has moved. Try one of these instead:</p>
      <ul className="notfound-links">
        {NAV_VIEWS.map(item => (
          <li key={item}>
            <RouteLink to={item} onNavigate={setView}>
              {pages[item].label}
            </RouteLink>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default function App({ initialPage }: { initialPage: PageId }) {
  const initial = useMemo(loadState, [])
  const [view, setView] = useState<PageId>(initialPage)
  const [returnView, setReturnView] = useState<View>('assessment')
  const [assessment, setAssessmentState] = useState<Assessment>(initial.assessment)
  const [comparisons, setComparisonsState] = useState<string[]>(initial.comparisons)
  const ranked = useMemo(() => rankNiches(niches, assessment), [assessment])
  const [selectedId, setSelectedId] = useState(ranked[0].id)
  const selected = ranked.find(niche => niche.id === selectedId) ?? ranked[0]

  useEffect(() => {
    const onPopState = () => setView(pageFromPath(location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    applyHead(view)
  }, [view])

  const setAssessment = (next: Assessment) => {
    setAssessmentState(next)
    saveState(next, comparisons)
  }

  const setComparisons = (next: string[]) => {
    setComparisonsState(next)
    saveState(assessment, next)
  }

  const resetAssessment = () => {
    setAssessmentState(defaultAssessment)
    saveState(defaultAssessment, comparisons)
  }

  const navigate = (next: View) => {
    if (next === 'methodology' && view !== 'methodology' && view !== 'notfound') {
      setReturnView(view)
    }
    setView(next)
    if (location.pathname !== pathFor(next)) {
      history.pushState(null, '', pathFor(next))
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header view={view} comparisonCount={comparisons.length} setView={navigate} />
      {view === 'assessment' ? (
        <AssessmentView
          assessment={assessment}
          setAssessment={setAssessment}
          onReset={resetAssessment}
          onSubmit={() => {
            setSelectedId(ranked[0].id)
            navigate('results')
          }}
          onNavigate={navigate}
        />
      ) : null}
      {view === 'results' ? (
        <ResultsView
          ranked={ranked}
          selected={selected}
          setSelected={niche => setSelectedId(niche.id)}
          comparisons={comparisons}
          setComparisons={setComparisons}
          onNavigate={navigate}
        />
      ) : null}
      {view === 'compare' ? (
        <CompareView
          ranked={ranked}
          comparisons={comparisons}
          setComparisons={setComparisons}
          setView={navigate}
        />
      ) : null}
      {view === 'methodology' ? (
        <MethodologyView returnView={returnView} setView={navigate} />
      ) : null}
      {view === 'notfound' ? <NotFoundView setView={navigate} /> : null}
      <footer>
        <span>Niche Compass</span>
        <nav aria-label="Footer navigation" className="footer-nav">
          {NAV_VIEWS.map(item => (
            <RouteLink key={item} to={item} onNavigate={navigate}>
              {pages[item].label}
            </RouteLink>
          ))}
        </nav>
        <span>Educational decision support · Research snapshot {RESEARCH_VERSION}</span>
        <span>No account. No personal data collection.</span>
      </footer>
    </>
  )
}
