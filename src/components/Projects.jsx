import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import FeaturedProject from "./FeaturedProject";
import useInView from "../hooks/useInView";
import "../styles/Projects.css";

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const [headRef, headVisible] = useInView({ threshold: 0.5 });

  return (
    <section id="projects">
      <div ref={headRef} className={`section-head ${headVisible ? "is-visible" : ""}`}>
        <p className="label reveal">01 / Projects</p>
        <h2 className="reveal" style={{ "--d": 120 }}>
          Things I've <em>built</em>
        </h2>
      </div>

      {featured.map((project, index) => (
        <FeaturedProject key={project.id} project={project} flip={index % 2 === 1} />
      ))}

      <div className="project-list">
        {others.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index + featured.length}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
