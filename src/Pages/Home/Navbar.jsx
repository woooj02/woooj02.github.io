import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FOCUS, currentFocus } from "../Focus/focus";

const navLinks = [
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Freelance", to: "/freelance" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [navActive, setNavActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setNavActive(false);
  // On a job-focused page (or after leaving one), Resume and the logo follow that page.
  const { pathname } = useLocation();
  const focus = currentFocus(pathname);
  const resume = focus ? FOCUS[focus].resume : "/resume.pdf";
  const links = focus ? navLinks.filter((l) => l.to !== "/freelance") : navLinks;

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 900) closeMenu(); };
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link to={focus ? `/${focus}` : "/"} className="navbar--logo" onClick={closeMenu}>
        <span className="navbar--logo-mark" aria-hidden="true">A</span>
        Aryan Neopane
      </Link>

      <button
        className={`nav__hamburger ${navActive ? "active" : ""}`}
        onClick={() => setNavActive(!navActive)}
        aria-label="Toggle navigation"
      >
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
      </button>

      <div className={`navbar--items ${navActive ? "active" : ""}`}>
        <ul>
          {links.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `navbar--content ${isActive ? "navbar--active-content" : ""}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar--content navbar--resume"
              onClick={closeMenu}
            >
              Resume ↗
            </a>
          </li>
          <li>
            <a
              href="https://github.com/woooj02"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar--content navbar--github"
              onClick={closeMenu}
            >
              GitHub ↗
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
