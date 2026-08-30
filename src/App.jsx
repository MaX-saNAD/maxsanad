import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Services from './pages/TheServices.jsx'
import LinkTree from './pages/LinkTree.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/links" element={<LinkTree />} />
    </Routes>
  )
}

export default App
