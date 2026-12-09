import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectArchitecture } from "@/components/shared/project-preview";
import { previousProjects, projects } from "@/lib/data/projects";
import { profile } from "@/lib/data/profile";

type ProjectPageProps = { params: Promise<{ slug: string }> };

const caseStudies = [...projects, ...previousProjects];

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params);
  const origin = process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  const url = origin ? new URL(`/projects/${project.slug}`, origin) : undefined;
  const title = `${project.title} | ${profile.name}`;

  return {
    title: project.title,
    description: project.description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "article",
      siteName: profile.name,
      title,
      description: project.description,
      url,
    },
    twitter: { card: "summary", title, description: project.description },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const index = projects.indexOf(project);
  const previous = index < 0 ? undefined : projects[(index + projects.length - 1) % projects.length];
  const next = index < 0 ? undefined : projects[(index + 1) % projects.length];

  return (
    <main id="main" tabIndex={-1} className="container inner-page project-page">
      <Link href="/#projects" className="text-link back-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
      <header className="inner-heading project-page-heading">
        <div>
          <p className={`eyebrow category-${project.accent}`}>{project.category} / Case study</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="button-row case-links">
            <a className="button" href={project.repoUrl}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
            {project.liveUrl && <a className="button button-outline" href={project.liveUrl}>Live demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </div>
        </div>
        <dl className="detail-panel">
          {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
          {project.timeline && <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>}
          <div>
            <dt>Stack</dt>
            <dd>
              <ul className="chip-list">
                {project.tools.map((tool) => <li className="tag" key={tool}>{tool}</li>)}
              </ul>
            </dd>
          </div>
        </dl>
      </header>
      <article className="case-study" aria-label={`${project.title} case study`}>
        <section>
          <h2>The problem</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2>The solution</h2>
          <p>{project.solution}</p>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section>
          <h2>Architecture</h2>
          <p>{project.architecture}</p>
          <ProjectArchitecture flows={project.diagram} />
        </section>
        <section>
          <h2>Tech decisions</h2>
          {project.decisions.map((decision) => <p key={decision}>{decision}</p>)}
        </section>
        <section>
          <h2>Outcome</h2>
          <p>{project.outcome}</p>
          {project.readmeBranch && (
            <a className="text-link" href={`${project.repoUrl}/blob/${project.readmeBranch}/README.md`}>
              Project README <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </section>
      </article>
      {project.todos && (
        <aside className="case-todos" aria-labelledby="case-todos-heading">
          <h2 id="case-todos-heading" className="eyebrow">TODO</h2>
          <ul>{project.todos.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      )}
      {previous && next && (
        <footer className="case-footer">
          <nav aria-label="More case studies">
            <Link className="case-nav-link" href={`/projects/${previous.slug}`} rel="prev">
              <ArrowLeft size={19} aria-hidden="true" />
              <span><span className="eyebrow">Previous project</span>{previous.title}</span>
            </Link>
            <Link className="case-nav-link case-nav-next" href={`/projects/${next.slug}`} rel="next">
              <span><span className="eyebrow">Next project</span>{next.title}</span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </nav>
        </footer>
      )}
    </main>
  );
}
