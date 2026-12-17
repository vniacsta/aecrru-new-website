import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import { ChevronRightIcon } from "../components/icons";
import {
  capabilities,
  heroSlides,
  metrics,
  site,
  workSections,
} from "../data/site";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <HeroSection slides={heroSlides} />

      <section
        id="empresa"
        className="tile tile--dark home-statement"
        aria-labelledby="statement-title"
      >
        <div className="tile-inner">
          <h2 id="statement-title" className="type-display-lg">
            Uma empresa jovem.
            <br />
            Uma base sólida.
          </h2>
          <p className="type-lead-airy home-statement__lead">
            Fundada em 2017, a AECRRU é uma PME portuguesa de construção,
            remodelação e reabilitação. Trabalhamos com uma equipa qualificada e
            parceiros de confiança, com um único padrão: rigor e qualidade em
            tudo o que executamos.
          </p>

          <dl className="metrics">
            {metrics.map((metric) => (
              <div className="metrics__item" key={metric.label}>
                <dt className="metrics__label type-caption">{metric.label}</dt>
                <dd className="metrics__value">{metric.value}</dd>
              </div>
            ))}
          </dl>

          <Link className="link-arrow home-statement__link" to="/quem-somos">
            Conhecer a empresa <ChevronRightIcon />
          </Link>
        </div>
      </section>

      <section
        id="o-que-fazemos"
        className="tile tile--parchment home-capabilities"
        aria-labelledby="capabilities-title"
      >
        <div className="tile-inner tile-inner--wide capabilities">
          <div className="capabilities__intro">
            <p className="eyebrow">O que fazemos</p>
            <h2 id="capabilities-title" className="type-display-lg">
              Construção, remodelação e reabilitação.
            </h2>
            <p className="capabilities__text">
              Três formas de intervir, o mesmo cuidado em cada detalhe — do
              primeiro esboço à entrega da obra.
            </p>
          </div>

          <div className="capabilities__body">
            <ol className="capabilities__list">
              {capabilities.map((item) => (
                <li className="capability" key={item.index}>
                  <span className="capability__index type-caption" aria-hidden="true">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="type-display-md">{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Link
              className="button button--primary capabilities__cta"
              to="/areas-de-intervencao"
            >
              Ver áreas de intervenção
            </Link>
          </div>
        </div>
      </section>

      <section
        id="projetos"
        className="tile home-projects"
        aria-labelledby="projects-title"
      >
        <div className="tile-inner tile-inner--wide">
          <div className="home-projects__head">
            <div>
              <p className="eyebrow">Projetos</p>
              <h2 id="projects-title" className="type-display-lg">
                Quatro frentes de trabalho.
              </h2>
            </div>
            <p className="home-projects__lead">
              Do edifício comercial à reabilitação de espaços públicos, cada
              projeto é conduzido com o mesmo rigor.
            </p>
          </div>

          <ul className="project-grid">
            {workSections.map((section) => (
              <li key={section.id}>
                <Link
                  className="project-card"
                  to={`/areas-de-intervencao?area=${section.id}`}
                >
                  <div className="project-card__media">
                    <img
                      src={section.gallery[0].src}
                      alt={section.gallery[0].alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="project-card__body">
                    <h3 className="type-tagline">{section.title}</h3>
                    <p>{section.description}</p>
                    <span className="link-arrow project-card__link">
                      Explorar <ChevronRightIcon />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tile home-cta" aria-labelledby="cta-title">
        <div className="tile-inner tile-inner--center">
          <h2 id="cta-title" className="type-display-lg">
            Tem um projeto em mãos?
          </h2>
          <p className="home-cta__lead">
            Peça-nos um orçamento ou tire dúvidas com a nossa equipa.
            Respondemos de segunda a sexta-feira, das 9h às 18h.
          </p>
          <div className="home-cta__actions">
            <Link className="button button--primary" to="/contactos">
              Pedir orçamento
            </Link>
            <a className="button button--secondary" href={site.mobile.href}>
              Ligar: {site.mobile.display}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
