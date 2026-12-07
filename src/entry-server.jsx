import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import { findCaseStudy } from './data/caseStudies.js'

export function render(pathname) {
  const study = findCaseStudy(pathname ?? "/")
  return renderToString(<App caseStudy={study ? <CaseStudy study={study} /> : null} />)
}
