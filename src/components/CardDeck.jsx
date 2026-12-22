import { useState } from "react";
import useInView from "../hooks/useInView";
import Lightbox from "./Lightbox";
import "../styles/CardDeck.css";

// small random-looking tilts so the pile looks hand-placed
const TILTS = [-4, 3, -2, 5, -5, 2, -3, 4];

const pad = (number) => String(number).padStart(2, "0");

function CardDeck({ title, items }) {
  const [active, setActive] = useState(0); // which card is on top
  const [open, setOpen] = useState(null); // which card is in the lightbox
  const [ref, visible] = useInView({ threshold: 0.3 });

  const total = items.length;
  const current = items[active];

  const go = (step) => setActive((a) => (a + step + total) % total);

  function handleCardClick(i) {
    // another card: bring it to the front
    if (i !== active) {
      setActive(i);
      return;
    }
    // the front card: open it big (mouse) or go to the next one (touch screens)
    const hasMouse = window.matchMedia("(hover: hover)").matches;
    if (hasMouse) setOpen(i);
    else go(1);
  }

  return (
    <div ref={ref} className={`deck-wrap ${visible ? "is-visible" : ""}`}>
      <div className="deck-text">
        <p className="label">Inside {title}</p>

        {/* key={active} re-mounts this block, so it animates on every change */}
        <div key={active} className="deck-caption">
          <span className="deck-count">
            {pad(active + 1)} <span>/ {pad(total)}</span>
          </span>
          <h4>{current.label}</h4>
          <p>{current.text}</p>
        </div>

        <div className="deck-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous card">
            ←
          </button>
          <div className="deck-progress" aria-hidden="true">
            <span style={{ width: `${((active + 1) / total) * 100}%` }} />
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Next card">
            →
          </button>
        </div>

        <p className="deck-hint">Hover to fan the cards · click one to bring it forward</p>
      </div>

      <div className="deck">
        {items.map((card, i) => {
          const pos = (i - active + total) % total; // 0 = top of the pile
          const isTop = pos === 0;

          return (
            <button
              key={card.src}
              type="button"
              className={`deck-card ${isTop ? "is-active" : ""}`}
              onClick={() => handleCardClick(i)}
              aria-label={isTop ? `Open ${card.label}` : `Show ${card.label}`}
              style={{
                "--pos": pos,
                "--offset": i - (total - 1) / 2, // place in the fan: -2.5 … 2.5
                "--tilt": isTop ? 0 : TILTS[i % TILTS.length],
                "--lift": isTop ? 1 : 0,
                "--z-pile": total - pos,
                "--z-fan": i + 1, // in the fan, cards overlap left to right like a hand
                "--deal": total - pos, // bottom cards are dealt first
              }}
            >
              <img src={card.src} alt="" loading="lazy" />
              <span className="deck-card-label">{card.label}</span>
            </button>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onChange={(i) => {
            setOpen(i);
            setActive(i);
          }}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

export default CardDeck;
