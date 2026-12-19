export default function Footer() {
  return (
    <footer className="bg-primary">
      <div
        data-reveal="fade"
        className="
          container
          flex
          flex-col
          items-center
          justify-center
          py-16
          text-center
        "
      >
        {/* Logo */}
        <a
          className="
            font-heading
            text-6xl
            font-normal
            leading-none
            text-text

            sm:text-7xl

            hover:text-secondary-highlighted
            transition-colors
            duration-300
          "
          href="#hero"
        >
          XS
        </a>

        {/* Copyright */}
        <p
          className="
            mt-10
            font-heading
            text-2xl
            font-normal
            text-secondary-highlighted

            sm:text-3xl
          "
        >
          © 2026 Max Sanad.
        </p>

        {/* Tagline */}
        <p
          className="
            heading
            mt-6
            text-xl
            leading-[1.4]

            sm:text-2xl
            md:text-3xl
          "
        >
          Built to work. Not just to look good.
        </p>
      </div>
    </footer>
  )
}
