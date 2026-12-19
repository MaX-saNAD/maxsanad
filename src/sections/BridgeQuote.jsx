import { useRef } from 'react'
import { gsap, SplitText, useGSAP, MEDIA } from '../lib/motion'

export default function BridgeQuote() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        const quote = root.current.querySelector('p')

        // Words light up one by one as the quote scrolls through the screen.
        SplitText.create(quote, {
          type: 'words',
          autoSplit: true,
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { opacity: 0.15 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: {
                  trigger: quote,
                  start: 'top 80%',
                  end: 'bottom 50%',
                  scrub: true,
                },
              },
            ),
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="bg-primary section">
      <div className="container">
        <p className="heading text-3xl sm:text-4xl leading-normal  font-normal">
          I Don't Design To Impress.
          <br />
          <span className="font-medium font-heading">
            I Design To Solve Problems.
          </span>
          <br />
          Every Project I Build Helps Businesses Grow
          <br />
          While{' '}
          <span className="font-medium font-heading">
            Making Me A Better Designer.
          </span>
        </p>
      </div>
    </section>
  )
}
