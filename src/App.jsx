import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import ScrollToTop from './components/ui/ScrollToTop.jsx'

// Secondary pages load on demand so the home page ships less JavaScript.
const Services = lazy(() => import('./pages/TheServices.jsx'))
const LinkTree = lazy(() => import('./pages/LinkTree.jsx'))

function App() {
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
