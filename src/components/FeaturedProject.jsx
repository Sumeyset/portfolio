import "../styles/FeaturedProject.css";

function FeaturedProject({ project }) {
  return (
    <article className="featured">
      <div className="featured-top">
        <div className="featured-text">
          <p className="featured-meta">
            <span className="label">Featured project</span>
            <span className="label">{project.year}</span>
          </p>

          <h3 className="featured-title">{project.title}</h3>
          <p className="featured-tagline">{project.tagline}</p>
          <p className="featured-desc">{project.description}</p>

          <ul className="project-stack">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="project-links">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              Live site ↗
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                Source code ↗
              </a>
            )}
          </div>
        </div>{" "}
        {/* ← this was missing: closes featured-text */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="featured-cover"
        >
          <img src={project.image} alt={`${project.title} preview`} />
        </a>
      </div>{" "}
      {/* closes featured-top */}
      {/* Chunk 4: highlights row */}
      <ul className="featured-highlights">
        {project.highlights.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      {/* Chunk 5: bento gallery */}
      <div className="bento">
        {project.gallery.map((shot) => (
          <figure key={shot.src} className={`bento-tile bento-${shot.size}`}>
            <img src={shot.src} alt={shot.label} loading="lazy" />
            <figcaption>{shot.label}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

export default FeaturedProject;
