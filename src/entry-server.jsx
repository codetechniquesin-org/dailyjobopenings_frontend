// Build-time renderer used by scripts/prerender.mjs. Not shipped to browsers.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import AppRoutes from './routes.jsx'
import guides from './content/guides.js'

export const guideSlugs = guides.map((g) => g.slug)
export const guideDates = Object.fromEntries(guides.map((g) => [g.slug, g.updated]))

export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  )
  return { html, helmet: helmetContext.helmet }
}
