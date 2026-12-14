import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ImageComparison from "../components/ImageComparison";
import "./ProjectPage.css";

export default function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    return <h1>Project not found</h1>;
  }

  return (
    <main className="project-page">
      <article>
        <h1>{project.title}</h1>
        <p>{project.category}</p>
        <p>{project.description}</p>

        <section>
          <h2>The challenge</h2>
          <p>{project.challenge}</p>
        </section>

        <section>
          <h2>The solution</h2>
          <p>{project.solution}</p>
        </section>

        {project.sections?.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>

            {section.before && section.after && (
              <ImageComparison
                before={section.before}
                after={section.after}
                title={section.title}
              />
            )}
          </section>
        ))}

        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>
      </article>
    </main>
  );
}
