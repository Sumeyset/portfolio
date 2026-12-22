import { useState } from "react";
import useInView from "../hooks/useInView";
import Lightbox from "./Lightbox";
import "../styles/ProductTour.css";

const pad = (number) => String(number).padStart(2, "0");

// No auto-play for people who asked their system for less motion
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// One screen: a browser window for desktop shots, a phone for mobile shots
function Screen({ item, url }) {
  if (item.device === "phone") {
    return (
      <div className="tour-phone">
        <img src={item.src} alt={item.label} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="tour-browser">
      <div className="tour-browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{url}</em>
      </div>
      <img src={item.src} alt={item.label} loading="lazy" />
    </div>
  );
}

function ProductTour({ title, url, items }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(null); // index shown in the lightbox
  const [ref, visible] = useInView({ threshold: 0.3 });

  const total = items.length;
  const autoplay = visible && !prefersReducedMotion();

  const next = () => setActive((a) => (a + 1) % total);

  return (
    <div
      ref={ref}
      className={`tour ${visible ? "is-visible" : ""} ${paused ? "is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="tour-side">
        <p className="label">A tour of {title}</p>

        <ol className="tour-steps">
          {items.map((item, i) => (
            <li key={item.src} className={i === active ? "is-active" : ""} style={{ "--i": i }}>
              <button type="button" onClick={() => setActive(i)} aria-current={i === active}>
                <span className="tour-num">{pad(i + 1)}</span>
                <span className="tour-label">{item.label}</span>
              </button>

              {/* the text opens under the active step only */}
              <div className="tour-text">
                <p>{item.text}</p>
              </div>

              {/* this bar's CSS animation is the timer: when it ends, the next step opens */}
              {i === active && (
                <span className="tour-timer" aria-hidden="true">
                  {autoplay && <span key={active} onAnimationEnd={next} />}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      <button
        type="button"
        className="tour-stage"
        onClick={() => setOpen(active)}
        aria-label={`Open “${items[active].label}” full size`}
      >
        {items.map((item, i) => (
          <div
            key={item.src}
            className={`tour-screen ${i === active ? "is-active" : ""} ${
              item.device === "phone" ? "is-phone" : ""
            }`}
            aria-hidden={i !== active}
          >
            <Screen item={item} url={url} />
          </div>
        ))}
        <span className="tour-zoom" aria-hidden="true">
          View full size ↗
        </span>
      </button>

      {open !== null && (
        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </div>
  );
}

export default ProductTour;
