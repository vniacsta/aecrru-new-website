import { Link } from "react-router-dom";
import { navLinks, site, workSections } from "../data/site";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={site.media.icon} alt="" width="32" height="32" />
            <div>
              <p className="footer__name">{site.name}</p>
              <p className="footer__legal-name type-fine">{site.legalName}</p>
            </div>
          </div>

          <nav className="footer__col" aria-label="Explorar">
            <h2 className="footer__heading type-fine">Explorar</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Áreas de intervenção">
            <h2 className="footer__heading type-fine">Áreas de intervenção</h2>
            <ul>
              {workSections.map((section) => (
                <li key={section.id}>
                  <Link to={`/areas-de-intervencao?area=${section.id}`}>
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading type-fine">Contactos</h2>
            <ul>
              <li>
                <a href={site.phone.href}>{site.phone.display}</a>
              </li>
              <li>
                <a href={site.mobile.href}>{site.mobile.display}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <address className="footer__address">
                  {site.address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom type-fine">
          <p>
            © {year} {site.name} — {site.legalName}. Todos os direitos reservados.
          </p>
          <p>
            PME fundada em {site.founded} · Rio de Mouro, Sintra
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
