import { useState } from "react";
import useInView from "../hooks/useInView";
import Lightbox from "./Lightbox";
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

function FeaturedProject({ project }) {
  const [topRef, topVisible] = useInView();
  const [statsRef, statsVisible] = useInView({ threshold: 0.5 });
  const [bentoRef, bentoVisible] = useInView({ threshold: 0.1 });
  const [selected, setSelected] = useState(null); // index of the open image

  return (
    <article className="featured">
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
          <p className="featured-desc reveal" style={{ "--d": 400 }}>
            {project.description}
          </p>

          <ul className="project-stack reveal" style={{ "--d": 500 }}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="project-links reveal" style={{ "--d": 600 }}>
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link">
              Live site ↗
            </a>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="link">
                Source code ↗
              </a>
            )}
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

      <ul
        ref={statsRef}
        className={`featured-highlights ${statsVisible ? "is-visible" : ""}`}
      >
        {project.highlights.map((item, i) => (
          <li key={item.label} style={{ "--i": i }}>
            <strong>
              <span>{item.value}</span>
            </strong>
            <small>{item.label}</small>
          </li>
        ))}
      </ul>

      <div ref={bentoRef} className={`bento ${bentoVisible ? "is-visible" : ""}`}>
        {project.gallery.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            className={`bento-tile bento-${shot.size}`}
            style={{ "--i": i }}
            onClick={() => setSelected(i)}
            aria-label={`Open screenshot: ${shot.label}`}
          >
            <img src={shot.src} alt="" loading="lazy" />
            <span className="bento-label">{shot.label}</span>
            <span className="bento-zoom" aria-hidden="true">
              ⤢
            </span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <Lightbox
          items={project.gallery}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </article>
  );
}

export default FeaturedProject;
