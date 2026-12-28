import { ChevronDown, FileLock2, MessagesSquare, PanelsTopLeft, Video } from "lucide-react";
import Link from "next/link";
import { Technology } from "@/components/shared/technology";
import { projects } from "@/lib/data/projects";
import { ProjectGallery } from "./project-gallery";

const icons = {
  interviewlab: Video,
  "marketing-erp": PanelsTopLeft,
  "codebase-qna": MessagesSquare,
  "file-share": FileLock2,
};

export function Projects() {
  return (
    <ProjectGallery entries={projects.map(project => {
      const Icon = icons[project.slug as keyof typeof icons] ?? PanelsTopLeft;
      return {
        category: project.category,
        slug: project.slug,
        content: (
          <>
            <h3>
              <Link href={`/projects/${project.slug}`} aria-label={`${project.title} case study`}>
                <Icon size={17} aria-hidden="true" />
                <span>{project.title}</span>
              </Link>
            </h3>
            <p>{project.summary ?? project.description}</p>
            <a href={project.repoUrl} className="repository" aria-label={`GitHub repository for ${project.title}`}>
              <svg width="16" height="16" aria-hidden="true"><use href="/technologies.svg#github" /></svg>
            </a>
            <details>
              <summary aria-label={`Technologies used in ${project.title}`}>
                <ChevronDown size={16} aria-hidden="true" />
              </summary>
              <ul className="tools">
                {project.tools.map(tool => <li key={tool}><Technology name={tool} /></li>)}
              </ul>
            </details>
          </>
        ),
      };
    })} />
  );
}
