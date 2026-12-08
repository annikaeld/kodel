import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function HomePage() {
  return (
    <main>
      <h1>kodel.</h1>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Selected projects</h2>

        {projects.map((project) => (
          <article key={project.slug}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <Link to={`/projects/${project.slug}`}>
              Explore project
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}