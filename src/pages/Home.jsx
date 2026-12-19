import { useRef } from 'react'
import BridgeQuote from '../sections/BridgeQuote'
import FeaturedWork from '../sections/FeaturedWork'
import TheProcess from '../sections/TheProcess'
import Hero from '../sections/Hero'
import MyToolkit from '../sections/MyToolkit'
import About from '../sections/About'
import Contact from '../sections/Contact'
import BridgeFooterQuote from '../sections/BridgeFooterQuote'
import Footer from '../sections/Footer'
import ScrollProgress from '../components/ui/ScrollProgress'
import { useReveal } from '../lib/motion'

function Home() {
  const root = useRef(null)
  useReveal(root)

  return (
    <div ref={root}>
      <ScrollProgress />
      <Hero />
      <BridgeQuote />
      <FeaturedWork />
      <TheProcess />
      <MyToolkit />
      <About />
      <Contact />
      <BridgeFooterQuote />
      <Footer />
    </div>
  )
}

export default Home
