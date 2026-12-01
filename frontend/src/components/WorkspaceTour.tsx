"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type UIEvent } from "react";
import { Icon } from "@/components/Icon";
import { useLocale } from "@/i18n/LocaleProvider";

const SCREENSHOTS = [
  "/clearbison-manager-overview.png",
  "/clearbison-manager-findings.png",
  "/clearbison-manager-guided-setup.png",
  "/clearbison-manager-live-activity.png",
  "/clearbison-manager-report.png",
];

function scrollToSlide(track: HTMLDivElement | null, current: number, next: number) {
  if (!track || next < 0 || next >= SCREENSHOTS.length) return;

  track.scrollTo({
    left: next * track.clientWidth,
    behavior: Math.abs(next - current) > 1 ? "instant" : "auto",
  });
}

export function WorkspaceTour() {
  const { t } = useLocale();
  const { tour } = t.security;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const tourRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const rotating = playing && inView && !hovered && !focused && !reduceMotion;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.25), { threshold: 0.25 });
    if (tourRef.current) observer.observe(tourRef.current);

    return () => {
      motion.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      scrollToSlide(trackRef.current, active, (active + 1) % SCREENSHOTS.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [active, rotating]);

  function showSlide(index: number) {
    scrollToSlide(trackRef.current, active, index);
  }

  function syncSlide(event: UIEvent<HTMLDivElement>) {
    const { scrollLeft, clientWidth } = event.currentTarget;
    if (clientWidth > 0) setActive(Math.round(scrollLeft / clientWidth));
  }

  function onTrackKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showSlide(event.key === "ArrowLeft" ? active - 1 : active + 1);
  }

  return (
    <section
      ref={tourRef}
      className="workspace"
      aria-label={tour.label}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="workspace__header">
        <span><Icon name="terminal" size={17} />{tour.label}</span>
        <div className="workspace__actions">
          {!reduceMotion && (
            <button
              type="button"
              aria-label={playing ? tour.pause : tour.play}
              title={playing ? tour.pause : tour.play}
              onClick={() => setPlaying((value) => !value)}
            >
              <Icon name={playing ? "pause" : "play"} size={17} />
            </button>
          )}
          <a href={SCREENSHOTS[active]} target="_blank" rel="noopener noreferrer" aria-label={tour.expandAria}>
            {tour.expand}<Icon name="expand" size={16} />
          </a>
        </div>
      </div>
      <div
        className="workspace__track"
        id={trackId}
        ref={trackRef}
        role="group"
        aria-label={tour.slides[active].label}
        tabIndex={0}
        onScroll={syncSlide}
        onKeyDown={onTrackKeyDown}
      >
        {SCREENSHOTS.map((src, index) => (
          <div className="workspace__slide" key={src} aria-hidden={active !== index}>
            <Image
              src={src}
              alt={tour.slides[index].alt}
              width={2640}
              height={1650}
              sizes="(max-width: 800px) 92vw, (max-width: 1280px) 52vw, 730px"
              draggable={false}
            />
          </div>
        ))}
      </div>
      <div className="workspace__details">
        <p aria-live={rotating ? "off" : "polite"} aria-atomic="true">{tour.slides[active].caption}</p>
        <div className="workspace__controls">
          <button
            type="button"
            aria-controls={trackId}
            aria-label={tour.previous}
            disabled={active === 0}
            onClick={() => showSlide(active - 1)}
          >
            <Icon name="arrow" size={18} />
          </button>
          <button
            type="button"
            aria-controls={trackId}
            aria-label={tour.next}
            disabled={active === SCREENSHOTS.length - 1}
            onClick={() => showSlide(active + 1)}
          >
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
      <div className="workspace__choices">
        {tour.slides.map((slide, index) => (
          <button
            key={SCREENSHOTS[index]}
            type="button"
            aria-controls={trackId}
            aria-pressed={active === index}
            onClick={() => showSlide(index)}
          >
            {slide.label}
          </button>
        ))}
      </div>
    </section>
  );
}
