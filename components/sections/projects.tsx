"use client";

import { ArrowUpRight, GitFork } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { projectFilters, projects, type ProjectFilter } from "@/lib/data/projects";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <div className="section-heading project-section-heading">
        <h2 id="projects-title"><span className="eyebrow">Projects</span>selected work.</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <div className="projects-grid">
        {visible.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-body">
              <p className={`eyebrow category-${project.accent}`}>{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="chip-list" aria-label="Technology stack">
                {project.tools.map((tool) => <li className="tag" key={tool}>{tool}</li>)}
              </ul>
              <div className="project-links">
                <Link
                  className="text-link"
                  href={`/projects/${project.slug}`}
                  aria-label={`Read case study: ${project.title}`}
                >
                  Read case study <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <a className="text-link" href={project.repoUrl} aria-label={`GitHub repository for ${project.title}`}>
                  <GitFork size={15} aria-hidden="true" /> GitHub
                </a>
                {project.liveUrl && (
                  <a className="text-link" href={project.liveUrl} aria-label={`Live demo for ${project.title}`}>
                    Live demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
