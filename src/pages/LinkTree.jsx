import { useRef } from 'react'
import { FaLinkedinIn, FaInstagram, FaGithub } from 'react-icons/fa'
import { useReveal } from '../lib/motion'
import Navbar from '../components/layout/Navbar'

import { SiUpwork } from 'react-icons/si'

const links = [
  {
    name: 'LinkedIn',
    description: 'Connect with me professionally',
    icon: FaLinkedinIn,
    href: '#',
  },
  {
    name: 'Instagram',
    description: 'Follow my personal & creative side',
    icon: FaInstagram,
    href: '#',
  },
  {
    name: 'GitHub',
    description: 'Explore my code and projects',
    icon: FaGithub,
    href: 'https://github.com/max-sanad',
  },
  {
    name: 'Upwork',
    description: 'Hire me for your next project',
    icon: SiUpwork,
    href: '#',
  },
//   {
//     name: 'Contra',
//     description: 'Work with me freelance',
//     icon: SiContra,
//     href: '#',
//   },
//   {
//     name: 'Mostaql',
//     description: 'Find me on Mostaql',
//     icon: SiMostaql,
//     href: '#',
//   },
]

function LinkTree() {
  const root = useRef(null)
  useReveal(root)

  return (
    <main
      ref={root}
      className="
        min-h-screen
        bg-[linear-gradient(122deg,#0D1219_0%,#242F40_100%)]
      "
    >
      <Navbar />

      <div
        className="
          container
          flex
          min-h-screen
          items-center
          justify-center
          pb-16
          pt-28

          sm:pb-20
          sm:pt-32
        "
      >
        <div className="w-full max-w-[620px]">
          {/* Profile */}
          <header className="text-center">
            <a
              href="/"
              data-reveal="scale"
              className="
                inline-block
                font-heading
                text-6xl
                font-light
                leading-none
                tracking-tight
                text-text

                sm:text-7xl
              "
            >
              XS
            </a>

            <h1
              data-reveal
              className="
                mt-8
                font-heading
                text-3xl
                font-semibold
                text-text

                sm:text-4xl
              "
            >
              Max Sanad
            </h1>

            <p
              data-reveal
              className="
                paragraph
                mx-auto
                mt-3
                max-w-[500px]
                text-lg
                leading-[1.5]

                sm:text-xl
              "
            >
              Full Stack Developer building websites that work, not just look
              good.
            </p>
          </header>

          {/* Links */}
          <nav
            aria-label="Social and professional links"
            className="
              mt-10
              flex
              flex-col
              gap-4

              sm:mt-12
              sm:gap-5
            "
          >
            {links.map((link) => {
              const Icon = link.icon

              return (
                <div key={link.name} data-reveal>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    flex
                    items-center
                    gap-5
                    rounded-[16px]
                    border-2
                    border-secondary
                    bg-primary/40
                    px-5
                    py-4
                    transition-all
                    duration-300

                    hover:-translate-y-0.5
                    hover:border-secondary-highlighted
                    hover:bg-secondary-deep

                    sm:px-6
                    sm:py-5
                  "
                >
                  {/* Icon */}
                  <span
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      bg-secondary-deep
                      text-2xl
                      text-text
                      transition-colors
                      duration-300

                      group-hover:bg-secondary-highlighted
                    "
                  >
                    <Icon />
                  </span>

                  {/* Text */}
                  <span className="min-w-0">
                    <span
                      className="
                        block
                        font-heading
                        text-xl
                        font-semibold
                        text-text
                      "
                    >
                      {link.name}
                    </span>

                    <span
                      className="
                        paragraph
                        mt-0.5
                        block
                        truncate
                        text-sm

                        sm:text-base
                      "
                    >
                      {link.description}
                    </span>
                  </span>

                  {/* Arrow */}
                  <span
                    className="
                      ml-auto
                      shrink-0
                      text-2xl
                      text-subtext
                      transition-transform
                      duration-300

                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
                </div>
              )
            })}
          </nav>

          {/* Footer */}
          <footer data-reveal="fade" className="mt-10 text-center sm:mt-12">
            <p className="paragraph text-sm">© 2026 Max Sanad</p>
          </footer>
        </div>
      </div>
    </main>
  )
}

export default LinkTree
