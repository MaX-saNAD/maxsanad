import gameinnPreview from '../assets/images/gameinn-preview.webp'
import arrowUpRight from '../assets/icons/Arrow up-right.svg'
import codeIcon from '../assets/icons/Code.svg'

export default function FeaturedWork() {
  return (
    <section id="projects" className="section bg-primary-gradient">
      <div className="container">
        {/* Section Header */}
        <header data-reveal className="mb-17 text-center">
          <h2
            className="
              heading
              text-4xl
              font-medium

              sm:text-5xl
              md:text-[3.5rem]
            "
          >
            Featured Work
          </h2>

          <p
            className="
              paragraph
              mt-4
              text-lg

              sm:text-xl
            "
          >
            Every project starts with a problem
          </p>
        </header>

        <article>
          {/* Project Title */}
          <h3
            data-reveal="left"
            className="
              font-paragraph
              text-2xl
              font-semibold

              sm:text-3xl
              md:text-4xl
            "
          >
            GameINN website
          </h3>

          {/* Challenge & Process */}
          <div
            className="
              mt-10
              grid
              grid-cols-1
              gap-6

              md:mt-12
              md:grid-cols-2
              md:gap-7
            "
          >
            {/* Challenge */}
            <fieldset
              data-reveal
              className="
                rounded-[14px]
                border-2
                border-secondary
                px-5
                py-6
                text-center

                sm:px-8
                md:px-10
                lg:px-12
              "
            >
              <legend className="mx-auto px-3">
                <h4
                  className="
                    font-paragraph
                    text-xl
                    font-semibold

                    sm:text-2xl
                  "
                >
                  Challenge
                </h4>
              </legend>

              <p
                className="
                  paragraph
                  text-base
                  leading-[1.6]

                  sm:text-lg
                  md:text-xl
                "
              >
                <strong className="text-text">GameINN Station</strong> is a real
                gaming café in Port Said. Before this project, it didn’t exist
                online. The brief wasn't "build a website" — it was{' '}
                <strong className="font-heading font-medium text-text">
                  'turn a stranger scrolling past into a customer walking in.'
                </strong>
              </p>
            </fieldset>

            {/* Process */}
            <fieldset
              data-reveal
              className="
                rounded-[14px]
                border-2
                border-secondary
                px-5
                py-6
                text-center

                sm:px-8
                md:px-10
                lg:px-12
              "
            >
              <legend className="mx-auto px-3">
                <h4
                  className="
                    font-paragraph
                    text-xl
                    font-semibold

                    sm:text-2xl
                  "
                >
                  Process
                </h4>
              </legend>

              <p
                className="
                  paragraph
                  text-base
                  leading-[1.6]

                  sm:text-lg
                  md:text-xl
                "
              >
                Built <strong className="text-text">from scratch</strong>, no
                templates.
                <br />
                A mobile menu that actually opens on a real phone.
                <br />A booking button that drops someone into a message, not a
                dead page.{' '}
                <strong className="font-heading font-medium text-text">
                  A full brand system.
                </strong>
              </p>
            </fieldset>
          </div>

          {/* Project Preview */}
          <div
            data-reveal="scale"
            className="
              mx-auto
              mt-8
              overflow-hidden
              rounded-[14px]
              border-2
              border-secondary-highlighted
              max-w-[1110px]
              sm:mt-10
            "
          >
            <div className="group bg-secondary-deep">
              <img
                src={gameinnPreview}
                alt="GameINN Station website preview"
                width={2200}
                height={1100}
                loading="lazy"
                decoding="async"
                className="
                  aspect-video
                  h-auto
                  w-full
                  object-cover
                  transition-transform
                  duration-500
                  ease-out

                  group-hover:scale-[1.02]
                "
              />
            </div>
          </div>

          {/* Project Links */}
          <div
            data-reveal
            className="
              mt-8
              flex
              flex-col
              items-center
              justify-center
              gap-5

              sm:flex-row
              sm:gap-10
              md:mt-9
              md:gap-20
            "
          >
            {/* Live Demo */}
            <a
              href="https://gameinn.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-2
                rounded-[15px]
                bg-secondary-highlighted
                px-6
                py-3
                text-lg
                font-bold
                text-text
                transition-transform
                duration-300

                hover:-translate-y-0.5

                sm:text-xl
              "
            >
              <img
                src={arrowUpRight}
                alt=""
                aria-hidden="true"
                width="24"
                height="24"
              />
              Live Demo
            </a>

            {/* Github */}
            <a
              href="https://github.com/max-sanad"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-3
                rounded-[15px]
                border-2
                border-text
                px-8
                py-3
                text-lg
                text-text
                transition-all
                duration-300

                hover:-translate-y-0.5
                hover:bg-subtext
                hover:text-primary

                sm:text-xl
              "
            >
              <img
                src={codeIcon}
                alt=""
                aria-hidden="true"
                width="20"
                height="20"
              />
              GitHub
            </a>
          </div>

          {/* Outcome */}
          <fieldset
            data-reveal
            className="
              mx-auto
              mt-12
              max-w-[970px]
              rounded-[14px]
              border-2
              border-secondary
              px-5
              py-6
              text-center

              sm:px-8
              md:mt-16
              lg:px-12
            "
          >
            <legend className="mx-auto px-3">
              <h4
                className="
                  font-paragraph
                  text-xl
                  font-semibold

                  sm:text-2xl
                "
              >
                Outcome
              </h4>
            </legend>

            <p
              className="
                paragraph
                text-base
                leading-[1.6]

                sm:text-lg
                md:text-xl
              "
            >
              GameINN went from having no online presence to{' '}
              <strong className="text-text">
                having a website that actually represents the business.
              </strong>{' '}
              Visitors can see the space, understand what GameINN offers, and go
              from discovering the brand to{' '}
              <strong className="font-heading font-semibold text-text">
                booking a room in just a few clicks.
              </strong>
            </p>
          </fieldset>
        </article>
      </div>
    </section>
  )
}
