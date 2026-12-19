import { useRef } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { HashLink } from 'react-router-hash-link'
import ScrollProgress from '../components/ui/ScrollProgress'
import Navbar from '../components/layout/Navbar'
import { useReveal } from '../lib/motion'

const services = [
  {
    title: 'Landing Pages',
    description:
      'High-converting landing pages designed to turn visitors into customers.',
    pricing: [
      ['Simple', '$50 - $80'],
      ['Medium', '$80 - $120'],
      ['Advanced', '$120 - $150'],
    ],
    technologies: 'React + Tailwind or HTML/CSS/JS',
  },

  {
    title: 'Portfolio Websites',
    description:
      'Personal or business websites that showcase your work and build credibility.',
    pricing: [
      ['One-page Portfolio', '$80 - $120'],
      ['Multi-page Website', '$120 - $200'],
      ['With Simple CMS / Blog', '$200 - $300'],
    ],
    technologies: 'React + Tailwind + Responsive Design',
  },

  {
    title: 'Figma To Code',
    description:
      'Turning your Figma designs into pixel-perfect responsive websites.',
    pricing: [
      ['Single Landing Page', '$60 - $100'],
      ['Multi-page Website', '$100 - $150'],
      ['Advanced Animations', '$150 - $200'],
    ],
    technologies: 'React + Tailwind + Modern UI',
  },

  {
    title: 'Bug Fixes & Small Features',
    description:
      'Fixing issues and adding small improvements to existing websites.',
    pricing: [
      ['Simple Bug Fix', '$20 - $40'],
      ['Small Feature', '$40 - $80'],
      ['API Integration', '$50 - $100'],
    ],
    technologies: 'JavaScript + React + APIs',
  },

  {
    title: 'Small React Apps',
    description:
      'Building small applications with clean frontend architecture.',
    pricing: [
      ['Frontend Only', '$100 - $200'],
      ['With Simple Backend', '$200 - $350'],
      ['With Authentication', '$300 - $500'],
    ],
    technologies: 'React + Node.js + PostgreSQL',
  },

  {
    title: 'Website Redesign',
    description:
      'Modernizing outdated websites with a cleaner and better user experience.',
    pricing: [
      ['Design Update', '$50 - $100'],
      ['React Rebuild', '$150 - $250'],
    ],
    technologies: 'React + Tailwind + UI Improvement',
  },
]

function Services() {
  const root = useRef(null)
  useReveal(root)

  return (
    <main ref={root} className="bg-primary-gradient">
      <ScrollProgress />
      <Navbar />
      {/* Hero */}
      <section className="section pt-36 md:pt-40">
        <div className="container">
          <div className="max-w-[900px]">
            <h1
              data-split
              className="
                heading
                text-5xl
                font-medium
                leading-[1.15]

                md:text-[3.5rem]
              "
            >
              Services
            </h1>

            <p
              data-reveal
              className="
                paragraph
                mt-5
                max-w-[700px]
                text-xl
                leading-[1.6]
              "
            >
              Small, focused solutions built to solve real problems. No
              unnecessary complexity. Just clean design and reliable
              development.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section pt-0">
        <div className="container">
          <div
            className="
              grid
              grid-cols-1
              gap-8

              md:grid-cols-2
            "
          >
            {services.map((service) => (
              <article
                key={service.title}
                data-reveal
                className="
                  rounded-[18px]
                  border-2
                  border-secondary
                  bg-primary/30
                  p-8
                  transition-colors
                  duration-300
                  hover:border-secondary-highlighted

                  lg:p-10
                "
              >
                <h2
                  className="
                    font-heading
                    text-3xl
                    font-semibold
                    text-text
                  "
                >
                  {service.title}
                </h2>

                <p
                  className="
                    paragraph
                    mt-4
                    text-lg
                    leading-[1.6]
                  "
                >
                  {service.description}
                </p>

                {/* Pricing */}
                <div className="mt-8">
                  <h3
                    className="
                      font-heading
                      text-xl
                      font-medium
                      text-accent
                    "
                  >
                    Pricing
                  </h3>

                  <div className="mt-4 space-y-3">
                    {service.pricing.map(([name, price]) => (
                      <div
                        key={name}
                        className="
                          flex
                          items-center
                          justify-between
                          gap-5
                          border-b
                          border-secondary/50
                          pb-3
                        "
                      >
                        <span className="paragraph">{name}</span>

                        <span
                          className="
                            font-heading
                            font-medium
                            text-text
                          "
                        >
                          {price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech */}
                <p
                  className="
                    mt-8
                    font-paragraph
                    text-sm
                    text-subtext
                  "
                >
                  Technologies:
                  <span className="ml-2 text-text">{service.technologies}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container">
          <div
            data-reveal="scale"
            className="
              rounded-[18px]
              border-2
              border-secondary
              p-8
              text-center

              md:p-12
            "
          >
            <h2
              className="
                heading
                text-3xl
                md:text-5xl
              "
            >
              Have a project in mind?
            </h2>

            <HashLink
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-3
                rounded-[15px]
                bg-accent
                px-7
                py-4
                text-xl
                font-bold
                text-text
              "
              to="/#contact"
            >
              Start A Conversation
              <FiArrowUpRight
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />
            </HashLink>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Services
