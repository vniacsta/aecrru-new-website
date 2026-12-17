import { useCallback, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons";
import "./GalleryModal.css";

function GalleryModal({ title, images, index, setIndex, onClose }) {
  const prefersReduced = usePrefersReducedMotion();
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);
  const touchX = useRef(null);
  const count = images.length;
  const current = images[index];

  const goPrev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count, setIndex],
  );
  const goNext = useCallback(
    () => setIndex((i) => (i + 1) % count),
    [count, setIndex],
  );

  useEffect(() => {
    const { body } = document;
    const previousActive = document.activeElement;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
    }

    closeRef.current?.focus();

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      if (previousActive instanceof HTMLElement) {
        previousActive.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const root = document.querySelector(".gallery");
      if (!root) {
        return;
      }

      const focusables = Array.from(
        root.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, onClose]);

  useEffect(() => {
    if (count < 2) {
      return;
    }

    [index - 1, index + 1].forEach((neighbor) => {
      const image = new Image();
      image.src = images[(neighbor + count) % count].src;
    });
  }, [index, images, count]);

  useEffect(() => {
    const container = thumbsRef.current;
    const active = container?.children?.[index];

    if (!container || !active) {
      return;
    }

    const target =
      active.offsetLeft - container.clientWidth / 2 + active.clientWidth / 2;

    container.scrollTo({
      left: target,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [index, prefersReduced]);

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
    <div
      className="gallery"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — galeria de fotografias`}
    >
      <div className="gallery__scrim" aria-hidden="true" onClick={onClose} />

      <div className="gallery__chrome">
        <div className="gallery__top">
          <div>
            <p className="gallery__title type-tagline">{title}</p>
            <p className="gallery__counter type-caption" aria-live="polite">
              {index + 1} de {count}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="gallery__icon-btn"
            onClick={onClose}
            aria-label="Fechar galeria"
          >
            <CloseIcon />
          </button>
        </div>

        <div
          className="gallery__stage"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="gallery__image"
            draggable="false"
          />

          {count > 1 ? (
            <>
              <button
                type="button"
                className="gallery__icon-btn gallery__nav gallery__nav--prev"
                onClick={goPrev}
                aria-label="Fotografia anterior"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className="gallery__icon-btn gallery__nav gallery__nav--next"
                onClick={goNext}
                aria-label="Fotografia seguinte"
              >
                <ChevronRightIcon />
              </button>
            </>
          ) : null}
        </div>

        {count > 1 ? (
          <div
            className="gallery__thumbs"
            ref={thumbsRef}
            role="group"
            aria-label="Miniaturas"
          >
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                className={`gallery__thumb${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Ver fotografia ${i + 1} de ${count}`}
                aria-current={i === index ? "true" : undefined}
              >
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default GalleryModal;
