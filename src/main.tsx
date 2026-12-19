import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { pageFromPath, pathFor } from './seo'
import { VALID_VIEWS, type View } from './state'
import './styles.css'

// Old links used #results, #compare and so on. Move them to the real page URLs.
const legacy = location.hash.replace(/^#/, '')
if ((VALID_VIEWS as readonly string[]).includes(legacy)) {
  history.replaceState(null, '', pathFor(legacy as View))
}

// Each page ships pre-rendered HTML for search engines. The app takes over that markup here,
// using the visitor's saved answers, so a fresh render is used rather than hydration.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialPage={pageFromPath(location.pathname)} />
  </StrictMode>
)
