import { useRef } from 'react'
import { Link } from 'react-router'
import Navbar from '../components/layout/Navbar.jsx'
import RotatingRole from '../components/ui/RotatingRole.jsx'
import { gsap, SplitText, useGSAP, MEDIA } from '../lib/motion'

const CLEAR = 'opacity,transform,translate,scale'

function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add({ motion: MEDIA.motion, fine: MEDIA.fine }, (ctx) => {
        const { motion, fine } = ctx.conditions
        if (!motion) return

        const q = gsap.utils.selector(root)
        const [title] = q('[data-hero="title"]')

        // Headline: masked line-by-line rise. autoSplit re-splits safely if
        // the web font loads or the window resizes mid-intro.
        SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.15,
              ease: 'expo.out',
              stagger: 0.12,
              delay: 0.1,
              // Drop the mask so descenders can never be clipped.
              onComplete: () => self.revert(),
            }),
        })

        gsap.from(q('[data-hero="sub"]'), {
          y: 24,
          opacity: 0,
          delay: 0.55,
          clearProps: CLEAR,
        })
        gsap.from(q('[data-hero="cta"]'), {
          y: 24,
          opacity: 0,
          delay: 0.7,
          clearProps: CLEAR,
        })
        gsap.from(q('[data-hero="role-text"]'), {
          x: 36,
          opacity: 0,
          delay: 0.9,
          clearProps: CLEAR,
        })

        // Parallax exit: content drifts up and fades as you scroll away.
        const exit = {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
        gsap.to(q('[data-hero="content"]'), {
          y: -70,
          opacity: 0.1,
          ease: 'none',
          scrollTrigger: exit,
        })
        gsap.to(q('[data-hero="role"]'), {
          y: -35,
          opacity: 0,
          ease: 'none',
          scrollTrigger: exit,
        })

        // Soft light that follows the cursor. Mouse/trackpad devices only.
        if (fine) {
          const [glow] = q('[data-hero="glow"]')
          const section = root.current

          gsap.set(glow, { xPercent: -50, yPercent: -50 })
          const xTo = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3' })
          const yTo = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3' })
          const show = gsap.to(glow, { opacity: 1, duration: 1.2, paused: true })

          const onMove = (e) => {
            const r = section.getBoundingClientRect()
            xTo(e.clientX - r.left)
            yTo(e.clientY - r.top)
            show.play()
          }
          const onLeave = () => show.reverse()

          section.addEventListener('pointermove', onMove, { passive: true })
          section.addEventListener('pointerleave', onLeave)

          return () => {
            section.removeEventListener('pointermove', onMove)
            section.removeEventListener('pointerleave', onLeave)
          }
        }
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <>
      <Navbar />

      <section
        ref={root}
        id="hero"
        className="
          relative
          min-h-screen
          overflow-hidden
          bg-[linear-gradient(122deg,#0D1219_0%,#242F40_100%)]
        "
      >
        {/* Cursor glow (decorative) */}
        <div
          aria-hidden="true"
          data-hero="glow"
          className="pointer-events-none absolute left-0 top-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(94,157,189,0.16)_0%,transparent_65%)] opacity-0"
        />

        <div className="container relative z-10 h-screen">
          <div className="flex h-full flex-col justify-center">
            {/* Main Content */}
            <div
              data-hero="content"
              className="
                max-w-[520px]

                sm:max-w-[600px]
                md:max-w-[700px]
              "
            >
              <h1
                data-hero="title"
                className="
                  font-heading
                  text-4xl
                  font-semibold
                  leading-[1.15]
                  tracking-tight

                  sm:text-5xl
                  md:text-6xl
                "
              >
                Built To Work,
                <br />
                Not Just To
                <br />
                Look Good.
              </h1>

              <p
                data-hero="sub"
                className="
                  mt-4
                  font-body
                  text-lg
                  leading-[1.5]
                  text-subtext

                  sm:text-xl
                  md:text-2xl
                  md:leading-8
                "
              >
                I don't design to make something look impressive
                <br className="hidden sm:block" />
                <span className="text-accent font-medium">
                  I design to make it work.
                </span>
              </p>

              <div data-hero="cta" className="mt-9 flex w-fit">
              <Link
                to="/services"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-accent
                  px-5
                  py-3
                  font-body
                  text-lg
                  font-bold
                  text-text
                  transition-all
                  duration-300

                  hover:scale-[1.02]
                  hover:bg-secondary-highlighted

                  sm:px-6
                  sm:py-4
                  sm:text-xl
                "
              >
                <span
                  aria-hidden="true"
                  className="
                    text-2xl
                    leading-none
                    transition-all
                    duration-300
                    group-hover:rotate-[-45deg]
                  "
                >
                  →
                </span>
                View services
              </Link>
              </div>
            </div>

            {/* Role */}
            <div
              data-hero="role"
              className="
                absolute
                bottom-10
                right-6

                sm:bottom-12
                sm:right-10

                md:bottom-16
                md:right-12

                lg:bottom-20
                lg:right-15
              "
            >
              <RotatingRole />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
