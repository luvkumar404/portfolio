import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/shared/project-preview";
import { projects } from "@/lib/data/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);

  return (
    <main id="main" tabIndex={-1} className="container inner-page">
      <Link href="/#projects" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
      <header className="inner-heading">
        <p className={`eyebrow category-${project.accent}`}>{project.category} / Case study</p>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="detail-columns">
        <article className="case-study">
          <ProjectPreview project={project} />
          <section><h2>The problem</h2><p>{project.problem}</p></section>
          <section>
            <h2>System architecture</h2>
            <ol className={`flow-diagram preview-${project.accent}`}>
              {project.flow.map((step, index) => (
                <li key={step}>{index > 0 && <ArrowRight aria-hidden="true" size={16} />}<span>{step}</span></li>
              ))}
            </ol>
          </section>
          <section><h2>Implementation</h2><p>{project.implementation}</p></section>
          <section><h2>Engineering decisions</h2><p>{project.decisions}</p></section>
          <section><h2>Trade-offs</h2><p>{project.tradeoffs}</p></section>
        </article>
        <aside className="detail-panel" aria-labelledby="project-info-title">
          <h2 id="project-info-title">Project info</h2>
          <dl>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            <div><dt>Availability</dt><dd>{project.liveUrl ? "Live demo" : "Source repository"}</dd></div>
            <div><dt>Technology stack</dt><dd><ul className="chip-list">{project.tools.map(({ name }) => <li className="tag" key={name}>{name}</li>)}</ul></dd></div>
          </dl>
          <div className="detail-links">
            {project.repoUrl && <a className="button" href={project.repoUrl}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {project.liveUrl && <a className="button button-outline" href={project.liveUrl}>Live demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </div>
        </aside>
      </div>
    </main>
  );
}
