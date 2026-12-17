import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCarousel } from "../hooks/useCarousel";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "./icons";
import "./HeroSection.css";

function HeroSection({ slides }) {
  const prefersReduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touchX = useRef(null);
  const total = slides.length;
  const autoplay = !prefersReduced && !paused && !hovered;
  const [index, setIndex] = useCarousel(total, 6000, autoplay);

  const goPrev = () =>
    setIndex((current) => (current - 1 + total) % total);
  const goNext = () => setIndex((current) => (current + 1) % total);

  const onTouchStart = (event) => {
    touchX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (touchX.current === null) {
      return;
    }

    const delta = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;

    if (Math.abs(delta) < 48) {
      return;
    }

    if (delta < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero__copy">
        <p className="eyebrow">AECRRU · Desde 2017</p>
        <h1 id="hero-title" className="type-hero">
          Construir com clareza.
          <br />
          Remodelar com critério.
        </h1>
        <p className="type-lead home-hero__lead">
          Construção, remodelação e reabilitação de edifícios — do primeiro ao
          último detalhe.
        </p>
        <div className="home-hero__actions">
          <Link className="button button--primary" to="/contactos">
            Pedir orçamento
          </Link>
          <Link className="link-arrow" to="/quem-somos">
            Conhecer a empresa <ChevronRightIcon />
          </Link>
        </div>
      </div>

      <div
        className="hero-carousel"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Projetos em destaque"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="hero-carousel__stage">
          {slides.map((slide, i) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={i === index ? slide.alt : ""}
              className={`hero-carousel__slide${i === index ? " is-active" : ""}`}
              aria-hidden={i !== index}
              draggable="false"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              decoding="async"
            />
          ))}
        </div>

        <div className="hero-carousel__controls">
          <button
            type="button"
            className="hero-carousel__button hero-carousel__button--prev"
            onClick={goPrev}
            aria-label="Imagem anterior"
          >
            <ChevronLeftIcon />
          </button>

          <div className="hero-carousel__dots" role="group" aria-label="Escolher imagem">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                className={`hero-carousel__dot${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Ver imagem ${i + 1} de ${total}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            className="hero-carousel__button hero-carousel__button--next"
            onClick={goNext}
            aria-label="Imagem seguinte"
          >
            <ChevronRightIcon />
          </button>

          {prefersReduced ? null : (
            <button
              type="button"
              className="hero-carousel__pause"
              onClick={() => setPaused((current) => !current)}
              aria-label={
                paused
                  ? "Retomar apresentação automática"
                  : "Pausar apresentação automática"
              }
              aria-pressed={paused}
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
