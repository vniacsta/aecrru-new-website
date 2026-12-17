import { Link } from "react-router-dom";
import { ChevronRightIcon } from "../components/icons";
import { about, values } from "../data/site";
import "./AboutPage.css";

const introMedia = `${import.meta.env.BASE_URL}media/work-type-3/type3-21.jpg`;

function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero__copy">
          <p className="eyebrow">Quem somos</p>
          <h1 id="about-title" className="type-hero">
            Uma empresa jovem.
            <br />
            Um compromisso sério.
          </h1>
          <p className="type-lead about-hero__lead">
            Fundada em 2017, a AECRRU é uma PME portuguesa que constrói, remodela
            e reabilita com rigor.
          </p>
        </div>
      </section>

      <div className="media-band">
        <img
          src={introMedia}
          alt="Moradia contemporânea com fachada branca e caixilharia escura, projeto AECRRU"
          loading="eager"
          decoding="async"
        />
      </div>

      <section
        id="historia"
        className="tile tile--parchment about-story"
        aria-labelledby="story-title"
      >
        <div className="tile-inner tile-inner--wide about-story__grid">
          <div>
            <p className="eyebrow">A nossa história</p>
            <h2 id="story-title" className="type-display-lg">
              Uma empresa em crescimento constante.
            </h2>
          </div>

          <div className="about-story__body">
            <p className="type-lead-airy about-story__lead">{about.lead}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="valores"
        className="tile tile--dark about-values"
        aria-labelledby="values-title"
      >
        <div className="tile-inner tile-inner--wide">
          <div className="about-values__head">
            <div>
              <p className="eyebrow">Os nossos valores</p>
              <h2 id="values-title" className="type-display-lg">
                Aquilo que nos guia.
              </h2>
            </div>
            <p className="type-lead-airy about-values__lead">{about.valuesIntro}</p>
          </div>

          <ol className="value-list">
            {values.map((value, i) => (
              <li className="value-list__item" key={value}>
                <span className="value-list__index type-caption" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="value-list__word">{value}</span>
              </li>
            ))}
          </ol>

          <p className="about-values__note">{about.valuesNote}</p>
        </div>
      </section>

      <section className="tile about-cta" aria-labelledby="about-cta-title">
        <div className="tile-inner tile-inner--center">
          <h2 id="about-cta-title" className="type-display-lg">
            Tem um projeto em mãos?
          </h2>
          <p className="type-lead-airy about-cta__text">
            Conte-nos o que pretende construir, remodelar ou reabilitar.
            Respondemos de segunda a sexta-feira, das 9h às 18h.
          </p>
          <div className="about-cta__actions">
            <Link className="button button--primary" to="/contactos">
              Falar connosco
            </Link>
            <Link className="link-arrow" to="/areas-de-intervencao">
              Ver áreas de intervenção <ChevronRightIcon />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
