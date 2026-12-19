import { useRef } from 'react'
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import { FiMail, FiSend } from 'react-icons/fi'
import { Link } from 'react-router'
import { gsap, useGSAP, MEDIA } from '../lib/motion'

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/max-sanad',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mahmodsanad/',
    icon: FaLinkedinIn,
  },
  {
    name: 'Email',
    href: 'mailto:maxxsanad@gmail.com',
    icon: FiMail,
  },
  {
    name: 'Instagram',
    href: '#',
    icon: FaInstagram,
  },
]

export default function Contact() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MEDIA.motion, () => {
        // Giant decorative "XS" drifts slowly against the scroll for depth.
        gsap.fromTo(
          root.current.querySelector('[data-parallax]'),
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="contact"
      className="
        section
        relative
        overflow-hidden
        bg-primary-gradient
      "
    >
      {/* Decorative XS */}
      <div data-parallax className="pointer-events-none absolute inset-0">
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-[-5%]
          top-1/2
          -translate-y-1/2
          font-heading
          text-[22rem]
          font-medium
          leading-none
          tracking-[-0.08em]
          text-white/[0.035]

          sm:text-[28rem]
          md:right-[-3%]
          md:text-[32rem]
          lg:text-[36rem]
        "
      >
        XS
      </div>
      </div>

      <div className="container relative z-10">
        {/* Heading + Description */}
        <div className="max-w-[950px]">
          <h2
            data-split
            className="
              heading
              text-4xl
              font-medium
              leading-[1.1]

              sm:text-5xl
              md:text-6xl
              lg:text-[3.5rem]
            "
          >
            Ready To Build Something Better?
          </h2>

          <p
            data-reveal
            className="
              paragraph
              mt-6
              max-w-[850px]
              text-lg
              leading-[1.5]

              sm:text-xl
              md:text-[1.3rem]
            "
          >
            If you're looking for someone who cares about strategy, design, and
            development equally, let's have a conversation. Whether it's a
            landing page, business website, or a complete digital experience,
            I'm ready to help.
          </p>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex items-center gap-8 sm:gap-10">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={name}
              className="
                text-secondary-highlighted
                transition-transform
                duration-300
                hover:-translate-y-1
              "
            >
              <Icon
                aria-hidden="true"
                data-reveal="scale"
                className="text-[3rem] sm:text-[3.25rem]"
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div
          data-reveal
          className="
            mt-12
            flex
            flex-col
            items-start
            gap-6

            sm:flex-row
            sm:items-center
            sm:gap-12
          "
        >
          <Link
            to="/links"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-[15px]
              bg-secondary-highlighted
              px-8
              py-4
              text-xl
              font-bold
              text-text
              transition-all
              duration-300
              hover:-translate-y-1
            "
          >
            <FiSend
              aria-hidden="true"
              className="
                text-[1.6rem]
                transition-transform
                duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />

            <span>Contact me</span>
          </Link>

          <p
            className="
              paragraph
              max-w-[190px]
              text-center
              text-lg
              leading-[1.4]

              sm:text-left
            "
          >
            Open for freelance opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}
