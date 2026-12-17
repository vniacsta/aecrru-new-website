import { ChevronRightIcon } from "../components/icons";
import { contactIntro, site } from "../data/site";
import "./ContactsPage.css";

function ContactsPage() {
  return (
    <div className="contacts-page">
      <section className="contacts-hero" aria-labelledby="contacts-title">
        <div className="contacts-hero__copy">
          <p className="eyebrow">Contactos</p>
          <h1 id="contacts-title" className="type-hero">
            Contactos.
          </h1>
          <p className="type-lead contacts-hero__lead">{contactIntro[0]}</p>
          <p className="contacts-hero__text">{contactIntro[1]}</p>
          <div className="contacts-hero__actions">
            <a className="button button--primary" href={`mailto:${site.email}`}>
              Enviar email
            </a>
            <a className="button button--secondary" href={site.mobile.href}>
              Ligar agora
            </a>
          </div>
        </div>
      </section>

      <section
        className="tile tile--parchment contacts-details"
        aria-label="Dados de contacto"
      >
        <div className="tile-inner tile-inner--wide">
          <ul className="contact-grid">
            <li className="contact-card">
              <h2 className="type-tagline contact-card__title">Endereço</h2>
              <address className="contact-card__address">
                {site.address.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a
                className="link-arrow contact-card__action"
                href={site.address.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Google Maps <ChevronRightIcon />
              </a>
            </li>

            <li className="contact-card">
              <h2 className="type-tagline contact-card__title">Telefone</h2>
              <a className="contact-card__value" href={site.phone.href}>
                {site.phone.display}
              </a>
            </li>

            <li className="contact-card">
              <h2 className="type-tagline contact-card__title">Telemóvel</h2>
              <a className="contact-card__value" href={site.mobile.href}>
                {site.mobile.display}
              </a>
            </li>

            <li className="contact-card">
              <h2 className="type-tagline contact-card__title">Email</h2>
              <a
                className="contact-card__value"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
          </ul>

          <div className="contact-qr">
            <img
              src={site.media.qr}
              alt="Código QR com os contactos da AECRRU"
              width="112"
              height="112"
              loading="lazy"
              decoding="async"
            />
            <div>
              <h2 className="type-tagline">Guardar contacto</h2>
              <p>
                Aponte a câmara do telemóvel para guardar os nossos dados na sua
                agenda.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="tile tile--dark contacts-call"
        aria-labelledby="call-title"
      >
        <div className="tile-inner">
          <p className="eyebrow">Prefere falar connosco?</p>
          <h2 id="call-title" className="type-display-lg">
            Ligue-nos ou envie um email.
          </h2>
          <p className="type-lead-airy contacts-call__lead">
            Respondemos de segunda a sexta-feira, das 9h às 18h.
          </p>

          <div className="contacts-call__links">
            <a className="contacts-call__link" href={site.mobile.href}>
              <span className="type-caption">Telemóvel</span>
              {site.mobile.display}
            </a>
            <a className="contacts-call__link" href={`mailto:${site.email}`}>
              <span className="type-caption">Email</span>
              {site.email}
            </a>
          </div>

          <p className="contacts-call__other">
            Escritório: <a href={site.phone.href}>{site.phone.display}</a> ·{" "}
            {site.address.lines.join(", ")}
          </p>
        </div>
      </section>
    </div>
  );
}

export default ContactsPage;
