import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async';
import './index.css'
import AppRoutes from './routes.jsx'

// Pages may be pre-rendered to static HTML at build time (scripts/prerender.mjs)
// so search engines and the AdSense crawler see real content without running
// JavaScript. createRoot simply replaces that markup with the live app, and
// the pre-rendered <head> tags are dropped because react-helmet-async adds
// its own (otherwise the page would end up with two <title>s).
document.querySelectorAll('head [data-pr]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)
