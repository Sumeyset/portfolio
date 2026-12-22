import "../styles/Projects.css";

function ProjectCard({ project, index }) {
  return (
    <article className="project">
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-image">
        <img src={project.image} alt={`Screenshot of ${project.title}`} />
      </a>

      <div className="project-info">
        <p className="label">
          {String(index + 1).padStart(2, "0")} — {project.year}
        </p>
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <ul className="project-stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-links">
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
    </article>
  );
}

export default ProjectCard;