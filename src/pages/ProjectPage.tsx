import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Copy } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ImageComparison from "../components/ImageComparison";
import "./ProjectPage.css";
import "../components/CTA/CTA.css";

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

        <div className="project-resources">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit live site ↗
            </a>
          )}

          <a
            href={project.githubUrl + "#readme"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the README ↗
          </a>

          <CopyLink key={project.slug} />
        </div>

        {project.overview && (
          <figure className="project-overview">
            <img src={project.overview.src} alt={project.overview.alt} />
            <figcaption>{project.overview.caption}</figcaption>
          </figure>
        )}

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
        <ProjectNavigation slug={project.slug} />
      </article>
    </main>
  );
}

function ProjectNavigation({ slug }: { slug: string }) {
  const visible = projects.filter((project) => !project.hidden);
  const index = visible.findIndex((project) => project.slug === slug);
  const total = visible.length;

  if (index === -1 || total < 2) return null;

  const previous = visible[(index - 1 + total) % total];
  const next = visible[(index + 1) % total];

  return (
    <nav className="project-pager" aria-label="Project navigation">
      <Link to={`/projects/${previous.slug}`} rel="prev">
        <span>
          <ArrowLeft size={16} aria-hidden="true" />
          Previous project
        </span>
        <span>{previous.title}</span>
      </Link>

      <Link to={`/projects/${next.slug}`} rel="next">
        <span>
          Next project
          <ArrowRight size={16} aria-hidden="true" />
        </span>
        <span>{next.title}</span>
      </Link>
    </nav>
  );
}

function CopyLink() {
  const [label, setLabel] = useState("Copy link");

  useEffect(() => {
    if (label === "Copy link") return;

    const timer = window.setTimeout(() => setLabel("Copy link"), 2500);
    return () => window.clearTimeout(timer);
  }, [label]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Copied!");
    } catch {
      setLabel("Copy failed");
    }
  }

  return (
    <button type="button" className="cta cta--text-link" onClick={handleCopy}>
      <span className="cta__label" role="status">
        {label}
      </span>
      <span className="cta__icon" aria-hidden="true">
        <Copy size={16} />
      </span>
    </button>
  );
}
