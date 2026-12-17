import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CloseIcon, FacebookIcon, InstagramIcon, MenuIcon } from "./icons";
import { navLinks, site } from "../data/site";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-bar">
        <NavLink to="/" className="header-bar__brand" aria-label="AECRRU — Início">
          <img src={site.media.icon} alt="" width="22" height="22" />
          <span>AECRRU</span>
        </NavLink>

        <nav className="header-bar__links" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-bar__end">
          <div className="header-bar__socials">
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="AECRRU no Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="AECRRU no Instagram"
            >
              <InstagramIcon />
            </a>
          </div>

          <Link className="button button--primary button--small" to="/contactos">
            Pedir orçamento
          </Link>

          <button
            type="button"
            className="header-bar__toggle"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="menu-mobile" className="header-mobile" hidden={!menuOpen}>
        <nav aria-label="Navegação móvel">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) => (isActive ? "is-active" : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-mobile__socials">
          <a
            href={site.socials.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="AECRRU no Facebook"
          >
            <FacebookIcon />
            <span>Facebook</span>
          </a>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="AECRRU no Instagram"
          >
            <InstagramIcon />
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
