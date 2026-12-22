import { useEffect } from "react";
import "../styles/Lightbox.css";

// Full-screen image viewer. Esc closes, ← → switch images.
function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const total = items.length;

  const next = () => onChange((index + 1) % total);
  const prev = () => onChange((index - 1 + total) % total);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % total);
      if (event.key === "ArrowLeft") onChange((index - 1 + total) % total);
    }

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden"; // stop the page scrolling behind

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [index, total, onClose, onChange]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.label} onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        ✕
      </button>

      <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
        {/* key makes the image re-animate every time it changes */}
        <img key={item.src} src={item.src} alt={item.label} />
        <figcaption>
          <span>{item.label}</span>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </figcaption>
      </figure>

      <button
        className="lightbox-arrow lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          prev();
        }}
        aria-label="Previous image"
      >
        ←
      </button>
      <button
        className="lightbox-arrow lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          next();
        }}
        aria-label="Next image"
      >
        →
      </button>
    </div>
  );
}

export default Lightbox;
