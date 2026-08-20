const links = [
  {
    label: 'My Work',
    href: '#projects',
  },
  {
    label: 'Process',
    href: '#process',
  },
  {
    label: 'About',
    href: '#about',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
]

function NavLinks({ mobile = false, onNavigate }) {
  if (mobile) {
    return (
      <div className="flex flex-col p-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onNavigate}
            className="
              border-b
              border-secondary/40
              py-4
              font-heading
              text-xl
              font-medium
              transition-colors
              duration-300
              last:border-b-0
              hover:text-accent
            "
          >
            {link.label}
          </a>
        ))}
      </div>
    )
  }

  return (
    <div
      className="
        
w-full
         mx-auto
      "
    >
      <div
        className="flex items-center justify-center  gap-20 lg:gap-40"
      >
        {links.slice(0, 2).map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="
              font-heading
              text-xl
              font-medium
              transition-all
              duration-300
              hover:scale-102
              hover:text-accent
            "
          >
            {link.label}
          </a>
        ))}
        <a
          href="#hero"
          className="
          font-heading
          text-6xl
          font-light
          leading-none
          tracking-tight
          text-center
        "
        >
          XS
        </a>
        {links.slice(2).map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="
              font-heading
              text-xl
              font-medium
              transition-all
              duration-300
              hover:scale-102
              hover:text-accent
            "
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center justify-end gap-20 lg:gap-40"></div>
    </div>
  )
}

export default NavLinks
