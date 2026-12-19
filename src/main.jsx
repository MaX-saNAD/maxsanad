import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'

const container = document.getElementById('root')

const app = (
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>
)

// Lazy pages must be downloaded BEFORE hydration, otherwise React would
// have to throw away the pre-rendered HTML for that page and start over.
const lazyPages = {
  '/services': () => import('./pages/TheServices.jsx'),
  '/links': () => import('./pages/LinkTree.jsx'),
}
const path = window.location.pathname.replace(/\/$/, '') || '/'

async function start() {
  await lazyPages[path]?.()

  if (container.hasChildNodes()) {
    // Production: the HTML was pre-rendered. Attach React to it.
    hydrateRoot(container, app)
  } else {
    // `npm run dev`: nothing pre-rendered, so build the page in the browser.
    createRoot(container).render(app)
  }
}

start()
