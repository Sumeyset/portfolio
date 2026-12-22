import { useRef, useState } from "react";
import useInView from "../hooks/useInView";
import CardDeck from "./CardDeck";
import ProductTour from "./ProductTour";
import "../styles/FeaturedProject.css";

// 3D tilt: turn the mouse position into rotation angles (CSS variables)
function handleTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width; // 0 → 1
  const y = (event.clientY - rect.top) / rect.height; // 0 → 1

  card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  card.style.setProperty("--gx", `${x * 100}%`);
  card.style.setProperty("--gy", `${y * 100}%`);
}

function resetTilt(event) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

function FeaturedProject({ project, flip = false }) {
  const [topRef, topVisible] = useInView();
  const [open, setOpen] = useState(false);
  // the case study is only built the first time it is opened, then kept (so closing can animate)
  const [loaded, setLoaded] = useState(false);
  const articleRef = useRef(null);

  const panelId = `case-study-${project.id}`;

  function toggle() {
    if (!open) {
      setLoaded(true);
      setOpen(true);
      return;
    }
    setOpen(false);
    // if the reader has scrolled down into the case study, bring them back to the card
    const top = articleRef.current.getBoundingClientRect().top;
    if (top < 0) articleRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <article
      ref={articleRef}
      className={`featured ${flip ? "featured--flip" : ""} ${open ? "is-open" : ""}`}
    >
      <div ref={topRef} className={`featured-top ${topVisible ? "is-visible" : ""}`}>
        <div className="featured-text">
          <p className="featured-meta reveal">
            <span className="label">Featured project</span>
            <span className="label">{project.year}</span>
          </p>

          {/* each letter is its own span so it can rise in one by one */}
          <h3 className="featured-title" aria-label={project.title}>
            {project.title.split("").map((letter, i) => (
              <span key={i} className="char" style={{ "--i": i }} aria-hidden="true">
                {letter}
              </span>
            ))}
          </h3>

          <p className="featured-tagline reveal" style={{ "--d": 300 }}>
            {project.tagline}
          </p>
          <p className="featured-summary reveal" style={{ "--d": 400 }}>
            {project.summary}
          </p>

          {/* the one detail that makes people curious */}
          {project.teaser && (
            <p className="featured-teaser reveal" style={{ "--d": 450 }}>
              <span aria-hidden="true">✦</span> {project.teaser}
            </p>
          )}

          <ul className="project-stack reveal" style={{ "--d": 500 }}>
            {project.stack.slice(0, 4).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="featured-actions reveal" style={{ "--d": 600 }}>
            <button
              type="button"
              className="featured-toggle"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={panelId}
            >
              {open ? "Close case study" : "Explore the case study"}
              <span className="featured-toggle-arrow" aria-hidden="true">
                ↓
              </span>
            </button>
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
              Live site ↗
            </a>
          </div>
        </div>

        <div className="featured-cover-wrap reveal" style={{ "--d": 200 }}>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="featured-cover"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <img src={project.image} alt={`${project.title} preview`} />
          </a>
        </div>
      </div>

      {/* the case study: slides open under the card */}
      <div id={panelId} className="featured-details" inert={!open}>
        <div className="featured-details-inner">{loaded && <CaseStudy project={project} />}</div>
      </div>
    </article>
  );
}

// Everything that used to be on show at once: full story, numbers, deck or tour
function CaseStudy({ project }) {
  const [statsRef, statsVisible] = useInView({ threshold: 0.5 });

  return (
    <div className="case-study">
      <div className="case-study-intro">
        <p className="label">The full story</p>
        <p className="featured-desc">{project.description}</p>

        <div className="case-study-side">
          <ul className="project-stack">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
              Source code ↗
            </a>
          )}
        </div>
      </div>

      <ul ref={statsRef} className={`featured-highlights ${statsVisible ? "is-visible" : ""}`}>
        {project.highlights.map((item, i) => (
          <li key={item.label} style={{ "--i": i }}>
            <strong>
              <span>{item.value}</span>
            </strong>
            <small>{item.label}</small>
          </li>
        ))}
      </ul>

      {/* a product tour if the project has one, otherwise the card deck */}
      {project.tour ? (
        <ProductTour
          title={project.title}
          url={project.liveUrl.replace("https://", "")}
          items={project.tour}
        />
      ) : (
        <CardDeck title={project.title} items={project.gallery} />
      )}
    </div>
  );
}

export default FeaturedProject;
