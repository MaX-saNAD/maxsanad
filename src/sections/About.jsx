import { FiCode, FiZap, FiTarget } from 'react-icons/fi'
import { LuPalette } from 'react-icons/lu'

import aboutImage from '../assets/images/about.webp'

const principles = [
  {
    title: 'Clean Code',
    description: 'Readable, maintainable code built to scale.',
    icon: FiCode,
  },
  {
    title: 'Design First',
    description: 'Interfaces designed for clarity, usability, and trust.',
    icon: LuPalette,
  },
  {
    title: 'Optimized',
    description: 'Fast loading, responsive, and optimized for every device.',
    icon: FiZap,
  },
  {
    title: 'Strategy',
    description: "Every decision starts with understanding the client's goals.",
    icon: FiTarget,
  },
]

export default function About() {
  return (
    <section id="about" className="section bg-primary relative z-10">
      <div className="container">
        {/* Main About Content */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20 ">
          {/* Portrait */}
          <div data-reveal="left" className="relative mx-auto w-full max-w-[700px] ">
            {/* Image */}
            <div className="relative overflow-hidden rounded-[14px] border-b-2 border-secondary ">
              <img
                src={aboutImage}
                alt="Max Sanad"
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-full object-cover"
              />
            </div>

            {/* Identity Badge */}
            <div
              className="
                absolute
                bottom-[-30px]
                left-1/2
                w-[350px]
                max-w-[85%]
                -translate-x-1/2
                rounded-[14px]
                bg-secondary-deep
                px-6
                py-3
                text-center
              "
            >
              <p className="font-heading text-2xl font-medium text-text">
                Max Sanad
              </p>

              <p className="font-heading text-xl text-text">
                Web Developer & Designer
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            {/* Eyebrow */}
            <p
              data-reveal
              className="font-paragraph text-lg font-medium text-secondary-highlighted"
            >
              Beyond the code
            </p>

            {/* Heading */}
            <h2 data-split className="heading mt-2 text-4xl font-medium md:text-5xl">
              Hi, I'm Max Sanad.
            </h2>

            {/* Subheading */}
            <p
              data-reveal
              className="paragraph mt-5 text-2xl leading-[1.35] md:text-3xl"
            >
              Designer by mindset.
              <br />
              Developer by execution.
            </p>

            {/* Description */}
            <div
              data-reveal
              className="paragraph mt-8 space-y-6 text-lg leading-[1.6]"
            >
              <p>
                I don't believe great websites start with code. They start with
                understanding the business, the people behind it, and the
                problem that needs to be solved.
                <br />
                Only then do I move into design and development.
              </p>

              <p>
                As both a designer and web developer, I approach every project
                from two perspectives.
              </p>

              <p>
                I design with a{' '}
                <strong className="font-medium text-secondary-highlighted">
                  developer's mindset
                </strong>{' '}
                and develop with a{' '}
                <strong className="font-medium text-secondary-highlighted">
                  designer's eye
                </strong>
                , creating websites that are clear, maintainable, and built to
                achieve real business goals.
              </p>
            </div>

            {/* Intent Box */}
            <div
              data-reveal="scale"
              className="mt-8 mx-auto w-fit rounded-[14px] bg-secondary-deep px-7 py-5 text-center"
            >
              <p className="font-heading text-xl font-medium text-secondary-highlighted">
                Built with intention.
              </p>

              <p className="font-heading mt-2 text-xl font-medium text-secondary-highlighted">
                Not assumptions.
              </p>
            </div>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-24 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-2 max-w-[952px] sm:mx-auto">
          {principles.map(({ title, description, icon: Icon }) => (
            <div key={title} data-reveal className="flex items-start gap-5">
              <Icon
                aria-hidden="true"
                className="mt-1 shrink-0 text-[3rem] text-text"
              />

              <div>
                <h3 className="font-paragraph text-xl font-medium text-text">
                  {title}
                </h3>

                <p className="paragraph mt-1 text-lg leading-[1.5]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="static-background"></div>
      <div className="gradient-background"></div>
    </section>
  )
}
