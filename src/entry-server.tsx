import { renderToString } from 'react-dom/server'
import App from './App'
import { headTags, type PageId } from './seo'

export { headTags, pages, pathFor, urlFor, NAV_VIEWS } from './seo'
export { LAST_RESEARCHED } from './data'

export function render(page: PageId): string {
  return renderToString(<App initialPage={page} />)
}

export type { PageId }
