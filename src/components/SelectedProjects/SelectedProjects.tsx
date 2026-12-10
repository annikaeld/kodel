import { useState } from "react";
import { projects } from "../../data/projects";
import CTA from "../CTA/CTA";
import "./SelectedProjects.css";

export default function SelectedProjects() {
  const visibleProjects = projects.filter(
    (project) => project.slug !== "holidaze",
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = visibleProjects[activeIndex];

  return (
    <section
      id="work"
      className="selected-projects"
      aria-labelledby="projects-heading"
    >
      <div className="selected-projects-header">
        <h2 id="projects-heading">Selected projects.</h2>

        <span className="project-count">
          {String(visibleProjects.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="project-showcase">
        <div className="project-visual" aria-hidden="true">
          {visibleProjects.map((project, index) => (
            <div
              key={project.slug}
              className={`project-placeholder ${
                activeIndex === index ? "is-active" : ""
              }`}
            >
              {project.title}
            </div>
          ))}
        </div>

        <div id="active-project" className="project-details" aria-live="polite">
          <article key={activeProject.slug} className="project-entry">
            <span className="project-number">
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(visibleProjects.length).padStart(2, "0")}
            </span>

            <h3>{activeProject.title}</h3>

            <p className="project-category">{activeProject.category}</p>

            <p className="project-description">{activeProject.description}</p>

            <CTA to={`/projects/${activeProject.slug}`} variant="graphic">
              Explore project
            </CTA>
          </article>
        </div>

        <div
          className="project-navigation"
          role="group"
          aria-label="Select project"
        >
          {visibleProjects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              className={`project-nav-button ${
                activeIndex === index ? "is-active" : ""
              }`}
              aria-pressed={activeIndex === index}
              aria-controls="active-project"
              onClick={() => setActiveIndex(index)}
            >
              <span className="project-nav-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{project.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
