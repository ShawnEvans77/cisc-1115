import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import { ThemeToggle } from "../ui/ThemeToggle";
import { cx } from "../../utils/ui";

const centerLinks = [
  { label: "exams",     path: "/exams" },
  { label: "questions", path: "/questions" },
  { label: "solutions", path: "/solutions" },
  { label: "notes",     path: "/notes" },
];

const allLinks = [...centerLinks, { label: "contact", path: "/contact" }];

function Navbar() {
  const location = useLocation();
  // one theme for both toggles: the navbar's and the mobile menu's
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <>
      <nav className="navbar">

        <Link to="/" className="navbar-logo">
          cisc 1115
        </Link>

        <div className="navbar-center">
          {centerLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={cx("navbar-link", isActive(link.path) && "navbar-link--active")}
              aria-current={isActive(link.path) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-right">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <Link
            to="/contact"
            className={cx("navbar-link", isActive("/contact") && "navbar-link--active")}
            aria-current={isActive("/contact") ? "page" : undefined}
          >
            contact
          </Link>
        </div>

        <button
          className="navbar-mobile-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕ close" : "☰ menu"}
        </button>

      </nav>

      {menuOpen && (
        <div className="navbar-mobile-menu">
          {allLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={cx("navbar-mobile-link", isActive(link.path) && "navbar-mobile-link--active")}
              aria-current={isActive(link.path) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="navbar-mobile-theme">
            <ThemeToggle theme={theme} onToggle={toggle} />
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;