import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'

const root = document.getElementById('root')
const page = (
  <StrictMode>
    <App pathname={window.location.pathname} />
    <Analytics />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, page)
} else {
  createRoot(root).render(page)
}
