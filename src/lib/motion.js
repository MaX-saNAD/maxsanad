import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// Don't recalculate every trigger when the mobile URL bar shows/hides.
ScrollTrigger.config({ ignoreMobileResize: true })

gsap.defaults({ ease: 'power3.out', duration: 0.9 })

// Web fonts swap in after first paint and shift layout. Re-measure once.
if (typeof document !== 'undefined' && document.fonts?.ready) {
  document.fonts.ready.then(() => ScrollTrigger.refresh())
}

/**
 * Media conditions used with gsap.matchMedia().
 * Every animation is registered under `motion`, so visitors who ask for
 * reduced motion get the finished page: nothing is hidden, nothing moves.
 */
export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  // Real mouse / trackpad only. Skips touch devices.
  fine: '(hover: hover) and (pointer: fine)',
  wide: '(min-width: 768px)',
}

// Starting offsets for <el data-reveal="...">
const REVEAL_FROM = {
  up: { y: 36 },
  fade: {},
  scale: { scale: 0.92, y: 20 },
  left: { x: -48 },
  right: { x: 48 },
}

/**
 * Declarative scroll reveals. Add attributes in the markup, call this once
 * per page:
 *
 *   data-reveal="up | fade | scale | left | right"   fade + move into place
 *   data-split                                       masked line-by-line text reveal
 *
 * Elements that enter the viewport together are staggered automatically
 * (ScrollTrigger.batch), and each trigger is killed after it fires, so
 * there is nothing left to compute while scrolling.
 */
export function useReveal(scopeRef) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        const q = gsap.utils.selector(scopeRef)

        // --- Fade + move reveals -------------------------------------
        const items = q('[data-reveal]')

        items.forEach((el) => {
          const kind = el.dataset.reveal || 'up'
          gsap.set(el, { opacity: 0, ...(REVEAL_FROM[kind] ?? REVEAL_FROM.up) })
        })

        // Elements still waiting to be revealed.
        const pending = new Set(items)

        const play = (els) =>
          gsap.to(els, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.09,
            overwrite: true,
            // Hand the element back to CSS so hover styles keep working.
            clearProps: 'opacity,transform,translate,scale',
          })

        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          interval: 0.1,
          batchMax: 6,
          onEnter: (batch) => {
            const fresh = batch.filter((el) => pending.delete(el))
            if (fresh.length) play(fresh)
          },
        })

        // Safety net: on a page too short to scroll (e.g. /links), an element
        // near the bottom edge can sit below the 88% trigger line forever.
        // Whenever scrolling stops or layout refreshes, reveal anything that
        // is on screen but still hidden.
        const revealStragglers = () => {
          if (!pending.size) return
          const visible = [...pending].filter((el) =>
            ScrollTrigger.isInViewport(el, 0.1),
          )
          visible.forEach((el) => pending.delete(el))
          if (visible.length) play(visible)
        }
        const settle = gsap.delayedCall(0.2, revealStragglers)
        ScrollTrigger.addEventListener('scrollEnd', revealStragglers)
        ScrollTrigger.addEventListener('refresh', revealStragglers)

        // --- Masked line reveals -------------------------------------
        q('[data-split]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: 'expo.out',
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                // Remove the mask afterwards so descenders are never clipped.
                onComplete: () => self.revert(),
              }),
          })
        })

        return () => {
          settle.kill()
          ScrollTrigger.removeEventListener('scrollEnd', revealStragglers)
          ScrollTrigger.removeEventListener('refresh', revealStragglers)
        }
      })

      return () => mm.revert()
    },
    { scope: scopeRef },
  )
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
