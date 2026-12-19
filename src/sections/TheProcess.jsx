import { useRef } from 'react'
import { gsap, useGSAP, MEDIA } from '../lib/motion'

const CLEAR = 'opacity,transform,translate,scale'

const processSteps = [
  {
    title: 'Understanding',
    description:
      'Before any design begins, I take time to understand your business, goals, and audience.',
  },
  {
    title: 'Wireframing',
    description:
      'I organize content and user flow to make every page clear, intuitive, and conversion-focused.',
  },
  {
    title: 'Design',
    description:
      'Clean, modern interfaces that balance aesthetics with usability.',
  },
  {
    title: 'Development',
    description:
      'Responsive websites built with clean, maintainable code and optimized performance.',
  },
  {
    title: 'Quality Check',
    description: 'Tested on multiple devices for reliability and consistency.',
  },
  {
    title: 'Launch',
    description:
      'A polished website that’s ready for real visitors. Ready to support your business.',
  },
]

export default function TheProcess() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add({ motion: MEDIA.motion, wide: MEDIA.wide }, (ctx) => {
        const { motion, wide } = ctx.conditions
        if (!motion) return

        const q = gsap.utils.selector(root)
        const [timeline] = q('[data-process="timeline"]')
        const [track] = q('[data-process="track"]')
        const [fill] = q('[data-process="fill"]')

        // Dim the track; the bright fill then "draws" down it as you scroll.
        gsap.set(track, {
          backgroundColor:
            'color-mix(in srgb, var(--color-secondary-highlighted) 22%, transparent)',
        })
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 65%',
              end: 'bottom 65%',
              scrub: true,
            },
          },
        )

        // Each step: dot pops, text slides in from the outer edge.
        q('[data-process="step"]').forEach((step, i) => {
          const dot = step.querySelector('[data-process="dot"]')
          const content = step.querySelector('[data-process="content"]')
          const side = wide ? (i % 2 === 0 ? -1 : 1) : -1

          gsap
            .timeline({
              scrollTrigger: { trigger: step, start: 'top 78%', once: true },
            })
            .from(dot, {
              scale: 0,
              duration: 0.5,
              ease: 'back.out(2.4)',
              clearProps: CLEAR,
            })
            .from(
              content,
              {
                x: side * (wide ? 48 : 28),
                opacity: 0,
                duration: 0.9,
                clearProps: CLEAR,
              },
              '<0.1',
            )
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="process" className="section bg-primary">
      <div className="container">
        {/* Section Header */}
        <header data-reveal className="text-center">
          <h2 className="heading text-5xl font-medium md:text-[3.5rem]">
            The Process
          </h2>

          <p className="paragraph mt-4 text-xl">Turning idea into the world</p>
        </header>

        {/* Timeline */}
        <div data-process="timeline" className="relative  mt-16 max-w-[960px]">
          {/* Timeline Line */}
          <div
            aria-hidden="true"
            data-process="track"
            className="
              absolute
              bottom-0
              left-4
              top-0
              w-[3px]
              bg-secondary-highlighted

              md:left-1/2
              md:-translate-x-1/2
            "
          >
            <span
              data-process="fill"
              className="absolute inset-0 origin-top bg-secondary-highlighted"
            />
          </div>

          <div className="flex flex-col gap-12 md:gap-0">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0

              return (
                <article
                  key={step.title}
                  data-process="step"
                  className="
                    relative
                    min-h-0
                    pl-12

                    md:grid
                    md:min-h-[175px]
                    md:grid-cols-2
                    md:pl-0
                  "
                >
                  {/* Content */}
                  <div
                    data-process="content"
                    className={`
                      max-w-[360px]

                      md:max-w-[300px]

                      ${
                        isEven
                          ? 'md:col-start-1 md:row-start-1 md:justify-self-end md:pr-12 md:text-right'
                          : 'md:col-start-2 md:row-start-1 md:pl-12'
                      }
                    `}
                  >
                    <h3 className="heading text-3xl font-medium md:text-4xl">
                      {step.title}
                    </h3>

                    <p className="paragraph mt-3 text-lg leading-[1.6]">
                      {step.description}
                    </p>
                  </div>

                  {/* Timeline Dot */}
                  <span
                    aria-hidden="true"
                    data-process="dot"
                    className="
                      absolute
                      left-4
                      top-0
                      z-10
                      h-[17px]
                      w-[17px]
                      -translate-x-1/2
                      rounded-full
                      border-2
                      border-secondary-highlighted
                      bg-text

                      md:left-1/2
                    "
                  />
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
