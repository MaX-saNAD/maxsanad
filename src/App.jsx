import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Services from './pages/TheServices.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
    </Routes>
  )
}

export default App
