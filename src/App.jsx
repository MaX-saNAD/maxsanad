import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import ScrollToTop from './components/ui/ScrollToTop.jsx'

// Secondary pages load on demand so the home page ships less JavaScript.
const Services = lazy(() => import('./pages/TheServices.jsx'))
const LinkTree = lazy(() => import('./pages/LinkTree.jsx'))

function App() {
  // React has attached to the pre-rendered HTML: reveal the animated parts.
  useEffect(() => {
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.documentElement.classList.add('hydrated')),
    )
  }, [])

  return (
    <>
      <ScrollToTop />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/links" element={<LinkTree />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
