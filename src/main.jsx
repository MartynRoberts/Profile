import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { findCaseStudy } from './data/caseStudies.js'
import { Analytics } from '@vercel/analytics/react'
import { analyticsEnabled } from './utils/analytics.js'

function startApp(caseStudy) {
  const root = document.getElementById('root')
  const page = (
    <StrictMode>
      <App caseStudy={caseStudy} />
      {analyticsEnabled && <Analytics />}
    </StrictMode>
  )

  if (root.hasChildNodes()) {
    hydrateRoot(root, page)
  } else {
    createRoot(root).render(page)
  }
}

const study = findCaseStudy(window.location.pathname)

if (study) {
  import('./components/CaseStudy.jsx').then(({ default: CaseStudy }) => {
    startApp(<CaseStudy study={study} />)
  })
} else {
  startApp()
}
