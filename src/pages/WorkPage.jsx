import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import GalleryModal from "../components/GalleryModal";
import { ChevronRightIcon } from "../components/icons";
import { workSections } from "../data/site";
import "./WorkPage.css";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function WorkPage() {
  const [searchParams] = useSearchParams();
  const area = searchParams.get("area");
  const sectionRefs = useRef({});
  const [activeId, setActiveId] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const activeGallery = workSections.find((section) => section.id === activeId);

  useEffect(() => {
    if (!area) {
      return undefined;
    }

    const element = sectionRefs.current[area];
    if (!element) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [area]);

  const scrollToArea = (id) => {
    const element = sectionRefs.current[id];
    if (element) {
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const openGallery = (section) => {
    setGalleryIndex(0);
    setActiveId(section.id);
  };

  return (
    <>
      <section className="work-hero" aria-labelledby="work-title">
        <div className="work-hero__copy">
          <p className="eyebrow">Áreas de intervenção</p>
          <h1 id="work-title" className="type-hero">
            Quatro frentes.
            <br />
            Um mesmo padrão.
          </h1>
          <p className="type-lead work-hero__lead">
            Construção, espaços públicos, residenciais e reabilitação — cada
            projeto conduzido com rigor, do primeiro ao último detalhe.
          </p>

          <nav className="area-chips" aria-label="Saltar para uma área">
            {workSections.map((section) => (
              <button
                key={section.id}
                type="button"
                className="chip"
                onClick={() => scrollToArea(section.id)}
              >
                {section.chipTitle}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {workSections.map((section, i) => {
        const isDark = section.id === "workType3";
        const isParchment =
          section.id === "workType1" || section.id === "workType4";
        const tone = isDark
          ? "tile--dark work-area--dark"
          : isParchment
            ? "tile--parchment"
            : "work-area--white";
        const reverse = i % 2 === 1;
        const count = section.gallery.length;
        const cover = section.gallery[0];

        return (
          <section
            key={section.id}
            id={section.id}
            ref={(node) => {
              sectionRefs.current[section.id] = node;
            }}
            className={`tile work-area ${tone}${reverse ? " work-area--reverse" : ""}`}
            aria-labelledby={`${section.id}-title`}
          >
            <div className="tile-inner tile-inner--wide work-area__grid">
              <div className="work-area__copy">
                <p className="eyebrow">{section.index}</p>
                <h2 id={`${section.id}-title`} className="type-display-lg">
                  {section.title}
                </h2>
                <p className="work-area__text">{section.description}</p>
                <button
                  type="button"
                  className="link-arrow work-area__open"
                  onClick={() => openGallery(section)}
                >
                  Ver galeria ({count}) <ChevronRightIcon />
                </button>
              </div>

              <div className="work-area__media">
                <button
                  type="button"
                  className="work-area__photo"
                  onClick={() => openGallery(section)}
                  aria-label={`Abrir galeria de ${section.title} (${count} fotografias)`}
                >
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>
            </div>
          </section>
        );
      })}

      {activeGallery ? (
        <GalleryModal
          title={activeGallery.title}
          images={activeGallery.gallery}
          index={galleryIndex}
          setIndex={setGalleryIndex}
          onClose={() => setActiveId(null)}
        />
      ) : null}
    </>
  );
}

export default WorkPage;
