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
  return (
    <section id="process" className="section bg-primary">
      <div className="container">
        {/* Section Header */}
        <header className="text-center">
          <h2 className="heading text-5xl font-medium md:text-[3.5rem]">
            The Process
          </h2>

          <p className="paragraph mt-4 text-xl">Turning idea into the world</p>
        </header>

        {/* Timeline */}
        <div className="relative  mt-16 max-w-[960px]">
          {/* Timeline Line */}
          <div
            aria-hidden="true"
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
          />

          <div className="flex flex-col gap-12 md:gap-0">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0

              return (
                <article
                  key={step.title}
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
