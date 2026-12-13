import { useRef, useState } from "react";
import { projects } from "../../data/projects";
import CTA from "../CTA/CTA";
import "./SelectedProjects.css";
import { Link } from "react-router-dom";

export default function SelectedProjects() {
  const visibleProjects = projects.filter((project) => !project.hidden);

  const [activeIndex, setActiveIndex] = useState(0);

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const didSwipe = useRef(false);

  function handleTouchStart(event: React.TouchEvent) {
    didSwipe.current = false;

    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (!touchStart.current) return;

    const deltaX = event.changedTouches[0].clientX - touchStart.current.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.current.y;

    touchStart.current = null;

    // Ignore short gestures and vertical scrolling
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.5) {
      return;
    }

    didSwipe.current = true;

    setActiveIndex((current) => {
      if (deltaX < 0) {
        return Math.min(current + 1, visibleProjects.length - 1);
      }

      return Math.max(current - 1, 0);
    });
  }

  const activeProject = visibleProjects[activeIndex];

  return (
    <section
      id="work"
      className="selected-projects"
      aria-labelledby="projects-heading"
    >
      <div className="selected-projects-header">
        <h2 id="projects-heading">Selected projects</h2>

        <span className="project-count">
          {String(visibleProjects.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="project-showcase">
        <Link
          to={`/projects/${activeProject.slug}`}
          className="project-visual"
          aria-label={`Explore ${activeProject.title}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(event) => {
            if (didSwipe.current) {
              event.preventDefault();
              didSwipe.current = false;
            }
          }}
        >
          {visibleProjects.map((project, index) => (
            <div
              key={project.slug}
              aria-hidden="true"
              className={`project-placeholder ${
                activeIndex === index ? "is-active" : ""
              }`}
            >
              {project.thumbnail ? (
                <img
                  src={project.thumbnail}
                  alt=""
                  className="project-teaser"
                />
              ) : (
                project.title
              )}
            </div>
          ))}
        </Link>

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
