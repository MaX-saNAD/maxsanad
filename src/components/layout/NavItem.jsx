import { useLocation } from 'react-router'
import { HashLink } from 'react-router-hash-link'

/**
 * Navigation link to a section of the home page.
 * `href` is a hash like "#about".
 *  - On the home page it stays a plain anchor (same behaviour as before).
 *  - On any other page it navigates home first, e.g. "/#about".
 */
export default function NavItem({ href, children, ...props }) {
  const { pathname } = useLocation()

  if (pathname === '/') {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <HashLink to={`/${href}`} {...props}>
      {children}
    </HashLink>
  )
}
