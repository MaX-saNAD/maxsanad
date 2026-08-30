import { Link } from 'react-router'
import Navbar from '../components/layout/Navbar.jsx'

function Hero() {
  return (
    <>
      <Navbar />

      <section
        id="hero"
        className="
          relative
          min-h-screen
          bg-[linear-gradient(122deg,#0D1219_0%,#242F40_100%)]
        "
      >
        <div className="container h-screen">
          <div className="flex h-full flex-col justify-center">
            {/* Main Content */}
            <div
              className="
                max-w-[520px]

                sm:max-w-[600px]
                md:max-w-[700px]
              "
            >
              <h1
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

              <Link
                to="/services"
                className="
                  group
                  mt-9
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

            {/* Role */}
            <div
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
              <h2
                className="
                  font-body
                  text-2xl
                  font-black

                  sm:text-3xl
                  md:text-4xl
                  lg:text-5xl
                "
              >
                Web Developer
              </h2>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
