import { useRef } from 'react'
import '@fontsource/press-start-2p/latin-400.css'
import '@fontsource/playfair-display/latin-900-italic.css'
import { gsap, ScrollTrigger, useGSAP, MEDIA } from '../../lib/motion'

/**
 * Hero role line that keeps changing:
 *
 *   Web Developer  ->  Web Designer  ->  Software Engineer  ->  (repeat)
 *
 * Each phrase has its own look:
 *   Web Developer      casual body font, white
 *   Web Designer       fancy italic serif, one flowing rainbow across the word
 *   Software Engineer  pixel font, soft terminal green, blinking block cursor
 *
 * Five transition styles are used across the loop:
 *   morph       "Developer" turns into "Designer" letter by letter
 *   typewriter  backspace, then type the next phrase
 *   flip        letters flip away / in on the X axis
 *   glitch      jitter + flicker + scrambled characters
 *   pop         letters shrink out / spring in from the centre
 *
 * Only transform / opacity (and the rainbow's background slide) animate. The loop pauses when the
 * hero is off-screen, and with reduced motion the static "Web Developer" shows.
 */

// Transitions run this much faster than their authored timing.
const SPEED = 1.25

function Chars({ text, className = '' }) {
  return [...text].map((ch, i) => (
    <span key={i} data-ch className={`role-ch ${className}`}>
      {ch}
    </span>
  ))
}

function Caret({ block = false }) {
  return (
    <span
      data-caret
      aria-hidden="true"
      className={`role-caret ml-[0.12em] hidden bg-current align-[-0.08em] ${
        block ? 'h-[0.95em] w-[0.75em]' : 'h-[0.9em] w-[0.07em]'
      }`}
    />
  )
}

const RESET = {
  opacity: 1,
  x: 0,
  y: 0,
  xPercent: 0,
  yPercent: 0,
  scale: 1,
  rotationX: 0,
  skewX: 0,
}

const GLYPHS = '!<>-_\\/[]{}=+*^?#01'

// Order of the loop: [from, to, transition style]
const SEQUENCE = [
  ['dev', 'design', 'morph'],
  ['design', 'sw', 'typewriter'],
  ['sw', 'dev', 'flip'],
  ['dev', 'design', 'morph'],
  ['design', 'sw', 'glitch'],
  ['sw', 'dev', 'pop'],
]

export default function RotatingRole() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        const el = root.current
        const layer = (id) => el.querySelector(`[data-role="${id}"]`)
        const L = { dev: layer('dev'), design: layer('design'), sw: layer('sw') }

        const outWrap = L.design.querySelector('[data-morph="out"]')
        const inWrap = L.design.querySelector('[data-morph="in"]')
        const allChars = (l) => gsap.utils.toArray(l.querySelectorAll('[data-ch]'))
        // Characters that make up the phrase as it is normally shown.
        const chars = (l) =>
          allChars(l).filter((c) => !c.closest('[data-morph="out"]'))
        const caretOf = (l) => l.querySelector('[data-caret]')

        const outChars = allChars(outWrap)
        const inChars = allChars(inWrap)
        const designChars = chars(L.design) // "Web Designer", 12 letters

        // Remember the real letters so scramble effects can restore them.
        Object.values(L).forEach((l) =>
          allChars(l).forEach((c) => {
            c.dataset.o = c.textContent
          }),
        )

        // --- One continuous rainbow across "Web Designer" --------------
        // A hidden copy of the final phrase tells us where each letter sits,
        // so every letter can paint its own slice of the same gradient.
        const ghost = el.querySelector('[data-ghost]')
        const ghostChars = gsap.utils.toArray(ghost.querySelectorAll('[data-gch]'))
        // `flow` slides the rainbow along the word (0 -> 1 = one full loop).
        const flow = { v: 0 }
        let base = []
        let gw = 1
        const paint = () =>
          designChars.forEach((c, i) => {
            c.style.backgroundPosition = `${base[i] + flow.v * gw}px 0`
          })
        const measure = () => {
          gw = ghost.offsetWidth
          base = ghostChars.map((g) => -g.offsetLeft)
          designChars.forEach((c) => {
            c.style.backgroundSize = `${gw}px 100%`
          })
          paint()
        }
        let alive = true
        measure()
        Promise.all([
          document.fonts.load('italic 600 1em "Playfair Display"'),
          document.fonts.load('1em "Press Start 2P"'),
        ]).then(() => alive && measure())
        ScrollTrigger.addEventListener('refresh', measure)

        // Start state: "Web Developer" visible, the others hidden.
        gsap.set([L.design, L.sw], { autoAlpha: 0 })
        gsap.set(caretOf(L.sw), { display: 'inline-block' })

        const scramble = (t, list, duration, at) => {
          const p = { v: 0 }
          t.to(
            p,
            {
              v: 1,
              duration,
              ease: 'none',
              onUpdate() {
                const done = Math.floor(p.v * list.length)
                list.forEach((c, i) => {
                  c.textContent =
                    i < done || c.dataset.o === ' '
                      ? c.dataset.o
                      : GLYPHS[(Math.random() * GLYPHS.length) | 0]
                })
              },
              onComplete() {
                list.forEach((c) => (c.textContent = c.dataset.o))
              },
            },
            at,
          )
        }

        const FORMS = {
          // "Developer" -> "Designer": shared letters stay, the middle swaps,
          // then a wave flips every letter into the fancy rainbow style.
          morph() {
            const t = gsap.timeline()
            t.call(() => {
              designChars.forEach((c) => c.removeAttribute('data-styled'))
              flow.v = 0
              paint()
            })
            t.set(outWrap, { display: 'inline' })
            t.set(inWrap, { display: 'none' })
            t.set([...outChars, ...designChars], RESET)
            // Identical look to the "Web Developer" layer, so the swap is invisible.
            t.set(L.design, { autoAlpha: 1 })
            t.set(L.dev, { autoAlpha: 0 })

            t.to(outChars, {
              yPercent: -110,
              opacity: 0,
              duration: 0.35,
              stagger: 0.05,
              ease: 'power2.in',
            })
            t.set(outWrap, { display: 'none' })
            t.set(inWrap, { display: 'inline' })
            t.set(inChars, { yPercent: 110, opacity: 0 })
            t.to(inChars, {
              yPercent: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.07,
              ease: 'back.out(2)',
            })

            const wave = gsap.timeline()
            designChars.forEach((c, i) => {
              const s = i * 0.05
              wave.to(
                c,
                {
                  rotationX: 90,
                  transformPerspective: 500,
                  duration: 0.16,
                  ease: 'power1.in',
                },
                s,
              )
              wave.call(() => c.setAttribute('data-styled', ''), null, s + 0.16)
              wave.to(
                c,
                { rotationX: 0, duration: 0.4, ease: 'back.out(2.2)' },
                s + 0.16,
              )
            })
            t.add(wave, '+=0.25')
            return t
          },

          typewriter(out, inn) {
            const t = gsap.timeline()
            const co = chars(out)
            const ci = chars(inn)
            const caret = caretOf(inn)
            t.to([...co].reverse(), {
              opacity: 0,
              duration: 0.01,
              stagger: 0.025,
            })
            t.set(out, { autoAlpha: 0 }).set(co, RESET)
            t.set(ci, { opacity: 0 })
            t.set(inn, { autoAlpha: 1 })
            t.set(caret, { display: 'inline-block' })
            // The cursor follows the typing, right behind the last typed letter.
            t.call(() => ci[0].before(caret))
            t.addLabel('type')
            ci.forEach((c, i) =>
              t.call(() => c.after(caret), null, `type+=${i * 0.055}`),
            )
            t.to(ci, { opacity: 1, duration: 0.01, stagger: 0.055 }, 'type')
            if (inn !== L.sw) t.set(caret, { display: 'none' }, '+=0.35')
            return t
          },

          flip(out, inn) {
            const t = gsap.timeline()
            const co = chars(out)
            const ci = chars(inn)
            t.to(co, {
              rotationX: 90,
              opacity: 0,
              transformPerspective: 500,
              duration: 0.25,
              stagger: 0.015,
              ease: 'power2.in',
            })
            t.set(out, { autoAlpha: 0 }).set(co, RESET)
            t.set(ci, { rotationX: -90, opacity: 0, transformPerspective: 500 })
            t.set(inn, { autoAlpha: 1 })
            t.to(ci, {
              rotationX: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.025,
              ease: 'back.out(1.7)',
            })
            return t
          },

          pop(out, inn) {
            const t = gsap.timeline()
            const co = chars(out)
            const ci = chars(inn)
            t.to(co, {
              scale: 0,
              opacity: 0,
              duration: 0.25,
              stagger: { each: 0.015, from: 'center' },
              ease: 'back.in(2)',
            })
            t.set(out, { autoAlpha: 0 }).set(co, RESET)
            t.set(ci, { scale: 0, opacity: 0 })
            t.set(inn, { autoAlpha: 1 })
            t.to(ci, {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: { each: 0.03, from: 'center' },
              ease: 'back.out(2.4)',
            })
            return t
          },

          glitch(out, inn) {
            const t = gsap.timeline()
            const ci = chars(inn)
            t.to(out, {
              keyframes: [
                { x: -8, skewX: 14, opacity: 0.55, duration: 0.05 },
                { x: 9, skewX: -16, opacity: 1, duration: 0.05 },
                { x: -4, skewX: 8, opacity: 0.25, duration: 0.05 },
                { x: 6, skewX: -10, opacity: 0.9, duration: 0.05 },
                { x: 0, skewX: 0, opacity: 0, duration: 0.08 },
              ],
            })
            t.set(out, { autoAlpha: 0, x: 0, skewX: 0 })
            t.set(inn, { autoAlpha: 0, x: 10, skewX: -12 })
            t.to(inn, {
              keyframes: [
                { autoAlpha: 1, x: -7, skewX: 12, duration: 0.05 },
                { autoAlpha: 0.2, x: 5, skewX: -8, duration: 0.05 },
                { autoAlpha: 1, x: -3, skewX: 6, duration: 0.05 },
                { autoAlpha: 0.5, x: 2, skewX: -3, duration: 0.05 },
                { autoAlpha: 1, x: 0, skewX: 0, duration: 0.08 },
              ],
            })
            scramble(t, ci, 0.55, '<')
            return t
          },
        }

        // Length of the wave on "Web Designer" while it is on screen.
        const BOB = 0.5 * 4 + 0.06 * (designChars.length - 1)

        const master = gsap.timeline({ repeat: -1, delay: 2.6 })
        SEQUENCE.forEach(([from, to, form]) => {
          master.add(FORMS[form](L[from], L[to]).timeScale(SPEED))
          if (to === 'design') {
            // The fancy phrase gets a gentle wave while the rainbow flows.
            master.to(designChars, {
              y: -5,
              duration: 0.5,
              ease: 'sine.inOut',
              stagger: 0.06,
              repeat: 3,
              yoyo: true,
            })
            master.fromTo(
              flow,
              { v: 0 },
              { v: 1, duration: BOB, ease: 'none', onUpdate: paint },
              '<',
            )
          } else {
            master.to({}, { duration: 2.4 })
          }
        })

        // No work while the hero is scrolled out of view.
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => master.paused(!self.isActive),
        })

        return () => {
          alive = false
          ScrollTrigger.removeEventListener('refresh', measure)
          // Put each cursor back at the end of its phrase.
          Object.values(L).forEach((l) => l.append(caretOf(l)))
          Object.values(L).forEach((l) =>
            allChars(l).forEach((c) => (c.textContent = c.dataset.o)),
          )
        }
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <h2
      ref={root}
      data-hero="role-text"
      className="relative h-[1.1em] text-2xl leading-none sm:text-3xl md:text-4xl lg:text-5xl"
    >
      <span className="sr-only">
        Web Developer, Web Designer and Software Engineer
      </span>

      {/* 1. Web Developer: casual, white (the original look) */}
      <span
        data-role="dev"
        aria-hidden="true"
        className="absolute bottom-0 right-0 whitespace-nowrap font-body font-black leading-none text-text"
      >
        <Chars text="Web Developer" />
        <Caret />
      </span>

      {/* 2. Web Designer: fancy italic serif + flowing rainbow.
          Starts as "Web Developer" so it can morph into "Web Designer". */}
      <span
        data-role="design"
        aria-hidden="true"
        className="role-design invisible absolute bottom-0 right-0 whitespace-nowrap font-body font-black leading-none text-text"
      >
        <Chars text="Web De" />
        <span data-morph="out">
          <Chars text="velop" />
        </span>
        <span data-morph="in" className="hidden">
          <Chars text="sign" />
        </span>
        <Chars text="er" />
        <Caret />
      </span>

      {/* Hidden copy of the final "Web Designer", used only to measure where
          each letter sits so the rainbow lines up across them. */}
      <span
        data-ghost
        aria-hidden="true"
        className="role-design pointer-events-none invisible absolute bottom-0 right-0 whitespace-nowrap font-body font-black leading-none"
      >
        {[...'Web Designer'].map((c, i) => (
          <span key={i} data-gch data-styled="" className="role-ch">
            {c}
          </span>
        ))}
      </span>

      {/* 3. Software Engineer: pixel font, soft terminal green */}
      <span
        data-role="sw"
        aria-hidden="true"
        className="invisible absolute bottom-[0.06em] right-0 whitespace-nowrap font-pixel text-[0.5em] leading-none sm:text-[0.4em] text-terminal [text-shadow:0_0_14px_rgba(111,217,174,0.45)]"
      >
        <Chars text="$ " className="text-terminal/55" />
        <Chars text="SOFTWARE ENGINEER" />
        <Caret block />
      </span>
    </h2>
  )
}
