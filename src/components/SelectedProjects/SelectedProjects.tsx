import { projects } from "../../data/projects";
import CTA from "../CTA/CTA";
import "./SelectedProjects.css";
import { useEffect, useRef, useState } from "react";

export default function SelectedProjects() {
  const visibleProjects = projects.filter(
    (project) => project.slug !== "holidaze",
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const entries = detailsRef.current?.querySelectorAll(".project-entry");

    if (!entries) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));

            setActiveIndex(index);
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      },
    );

    entries.forEach((entry) => observer.observe(entry));

    return () => observer.disconnect();
  }, []);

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

        <div className="project-details" ref={detailsRef}>
          {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              className="project-entry"
              data-index={index}
            >
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
                {" / "}
                {String(visibleProjects.length).padStart(2, "0")}
              </span>

              <h3>{project.title}</h3>

              <p className="project-category">{project.category}</p>

              <p className="project-description">{project.description}</p>

              <CTA to={`/projects/${project.slug}`} variant="graphic">
                Explore project
              </CTA>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
