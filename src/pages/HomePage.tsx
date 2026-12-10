import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import CTA from "../components/CTA/CTA";
import Logo from "../components/Logo/Logo";

export default function HomePage() {
  return (
    <main>
      <h1>kodel.</h1>
      <Logo variant="full" />
      <Logo variant="compact" />

      <section className="cta-preview">
        <CTA to="/" variant="primary">
          Ta kontakt
        </CTA>

        <CTA to="/" variant="soft-primary">
          Book sparring
        </CTA>

        <CTA to="/" variant="secondary">
          Se prosjekt
        </CTA>

        <CTA to="/" variant="ghost">
          Les mer
        </CTA>

        <CTA to="/" variant="graphic">
          Utforsk prosjektet
        </CTA>

        <CTA to="/" variant="text-link">
          Les hele prosjektet
        </CTA>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading">Selected projects</h2>

        {projects
          .filter((project) => !project.hidden)
          .map((project) => (
            <article key={project.slug}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <Link to={`/projects/${project.slug}`}>Explore project</Link>
            </article>
          ))}
      </section>
    </main>
  );
}
