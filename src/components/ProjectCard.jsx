import useInView from "../hooks/useInView";
import "../styles/Projects.css";

function ProjectCard({ project, index }) {
  const [ref, visible] = useInView();

  return (
    <article ref={ref} className={`project ${visible ? "is-visible" : ""}`}>
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-image">
        <img src={project.image} alt={`Screenshot of ${project.title}`} />
      </a>

      <div className="project-info">
        <p className="label reveal" style={{ "--d": 200 }}>
          {String(index + 1).padStart(2, "0")} — {project.year}
        </p>
        <h3 className="reveal" style={{ "--d": 300 }}>
          {project.title}
        </h3>
        <p className="project-desc reveal" style={{ "--d": 400 }}>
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
    </article>
  );
}

export default ProjectCard;
