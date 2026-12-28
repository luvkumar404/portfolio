"use client";

import { useState, type ReactNode } from "react";
import { projectFilters, type ProjectFilter } from "@/lib/data/projects";

type Entry = { slug: string; category: Exclude<ProjectFilter, "All">; content: ReactNode };

export function ProjectGallery({ entries }: { entries: Entry[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const visible = entries.filter(entry => filter === "All" || entry.category === filter);

  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <header className="project-heading">
        <h2 id="projects-title">Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map(item => (
            <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
      </header>
      <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <div key={filter} className="project-list">
        {visible.map(entry => <article key={entry.slug} className="project-row">{entry.content}</article>)}
      </div>
    </section>
  );
}
