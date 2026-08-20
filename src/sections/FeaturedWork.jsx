import gameinnPreview from '../assets/images/gameinn-preview.webp'
import arrowUpRight from '../assets/icons/Arrow up-right.svg'
import codeIcon from '../assets/icons/Code.svg'

export default function FeaturedWork() {
  return (
    <section id="projects" className="section bg-primary-gradient">
      <div className="container">
        {/* Section Header */}
        <header className="mb-17 text-center">
          <h2 className="heading text-5xl font-medium md:text-[3.5rem]">
            Featured Work
          </h2>

          <p className="paragraph mt-4 text-xl">
            Every project starts with a problem
          </p>
        </header>

        {/* Featured Project */}
        <article>
          {/* Project Title */}
          <h3 className="font-heading text-3xl font-bold md:text-4xl">
            GameINN website
          </h3>

          {/* Challenge & Process */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {/* Challenge */}
            <fieldset className="rounded-[14px] border-2 border-secondary px-12 py-6 text-center">
              <legend className="mx-auto px-3">
                <h4 className="font-paragraph whitespace-nowrap text-2xl font-semibold">
                  Challenge
                </h4>
              </legend>

              <p className="paragraph text-xl leading-[1.6]">
                <strong className="text-text">GameINN Station</strong> is a real
                gaming café in Port Said. Before this project, it didn’t exist
                online. The brief wasn't "build a website" — it was{' '}
                <strong className="font-heading font-medium text-text">
                  'turn a stranger scrolling past into a customer walking in.'
                </strong>
              </p>
            </fieldset>

            {/* Process */}
            <fieldset className="rounded-[14px] border-2 border-secondary px-12 py-6 text-center">
              <legend className="mx-auto px-3">
                <h4 className="font-paragraph whitespace-nowrap text-2xl font-semibold">
                  Process
                </h4>
              </legend>

              <p className="paragraph text-xl leading-[1.6]">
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
          <div className="mx-auto mt-10 max-w-[1110px] overflow-hidden rounded-[14px] border-2 border-secondary-highlighted">
            <div className="group bg-secondary-deep">
              <img
                src={gameinnPreview}
                alt="GameINN Station website preview"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Project Links */}
          <div className="mt-9 flex justify-center gap-20">
            {/* Live Demo */}
            <a
              href="https://gameinn.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-[15px]
                bg-secondary-highlighted
                px-6
                py-3
                text-xl
                font-bold
                text-text
                transition-transform
                duration-300
                hover:-translate-y-0.5
              "
            >
              <img
                src={arrowUpRight}
                alt=""
                aria-hidden="true"
                width="24"
                height="24"
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
              Live Demo
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/max-sanad"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                items-center
                gap-3
                rounded-[15px]
                border-2
                border-text
                px-8
                py-3
                text-xl
                font-normal
                text-text
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-subtext
                hover:text-primary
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
          <fieldset className="mx-auto mt-16 max-w-[970px] rounded-[14px] border-2 border-secondary px-12 py-6 text-center">
            <legend className="mx-auto px-3">
              <h4 className="font-paragraph whitespace-nowrap text-2xl font-semibold">
                Outcome
              </h4>
            </legend>

            <p className="paragraph text-xl leading-[1.6]">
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
