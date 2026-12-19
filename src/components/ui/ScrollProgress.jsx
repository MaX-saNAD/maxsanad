import { useRef } from 'react'
import { gsap, useGSAP, MEDIA } from '../../lib/motion'

/**
 * Thin accent line along the top edge that fills as you scroll.
 * Only `transform: scaleX` changes, so it never triggers layout or paint.
 */
export default function ScrollProgress() {
  const bar = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        gsap.to(bar.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: bar },
  )

  return (
    <div
      ref={bar}
      aria-hidden="true"
      // Inline so the bar is invisible if animation is off (reduced motion).
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
    />
  )
}
