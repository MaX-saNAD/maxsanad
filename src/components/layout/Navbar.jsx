import { useRef, useState } from 'react'
import NavLinks from './NavLinks'
import NavItem from './NavItem'
import { gsap, useGSAP, MEDIA } from '../../lib/motion'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        gsap.from(headerRef.current, {
          y: -24,
          opacity: 0,
          duration: 0.9,
          delay: 0.2,
          clearProps: 'opacity,transform,translate,scale',
        })
      })

      return () => mm.revert()
    },
    { scope: headerRef },
  )

  return (
    <header ref={headerRef} className="absolute inset-x-0 top-0 z-50">
      <div className="container">
        <nav
          className="
            relative
            flex
            h-20
            items-center
            justify-between

            md:h-22
          "
        >
          {/* Desktop Navigation */}
          <div className="hidden w-full md:block">
            <NavLinks />
          </div>

          {/* Mobile Logo */}
          <NavItem
            href="#hero"
            className="
              font-heading
              text-5xl
              font-light
              leading-none
              tracking-tight

              md:hidden
            "
          >
            XS
          </NavItem>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="
              flex
              h-10
              w-10
              flex-col
              items-center
              justify-center
              gap-1.5
              md:hidden
            "
          >
            <span
              className={`
                h-0.5
                w-7
                bg-text
                transition-transform
                duration-300
                ${isOpen ? 'translate-y-2 rotate-45' : ''}
              `}
            />

            <span
              className={`
                h-0.5
                w-7
                bg-text
                transition-opacity
                duration-300
                ${isOpen ? 'opacity-0' : ''}
              `}
            />

            <span
              className={`
                h-0.5
                w-7
                bg-text
                transition-transform
                duration-300
                ${isOpen ? '-translate-y-2 -rotate-45' : ''}
              `}
            />
          </button>

          {/* Mobile Menu */}
          <div
            className={`
              absolute
              left-0
              right-0
              top-full
              mt-2
              overflow-hidden
              rounded-2xl
              border
              border-secondary
              bg-primary/95
              backdrop-blur-md
              transition-all
              duration-300
              md:hidden

              ${
                isOpen
                  ? 'pointer-events-auto max-h-96 opacity-100'
                  : 'pointer-events-none max-h-0 opacity-0'
              }
            `}
          >
            <NavLinks mobile onNavigate={() => setIsOpen(false)} />
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
