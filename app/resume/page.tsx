import type { Metadata } from "next";
import { PrintResume } from "@/components/shared/print-resume";
import { education } from "@/lib/data/education";
import { experience } from "@/lib/data/experience";
import { skillGroups } from "@/lib/data/portfolio";
import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";
import { socials } from "@/lib/data/socials";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <main id="main" tabIndex={-1} className="container inner-page resume-page">
      <header className="inner-heading resume-heading">
        <div>
          <p className="eyebrow">Resume</p>
          <h1>{profile.name}</h1>
          <p>{profile.role} · {profile.location}</p>
          <div className="resume-contact">
            <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            {socials.filter(({ name }) => name === "GitHub" || name === "LinkedIn").map(({ name, url }) => <a className="text-link" key={name} href={url}>{name}</a>)}
          </div>
        </div>
        <PrintResume />
      </header>
      <div className="resume-content">
        <section>
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={job.company}>
              <h3>{job.role} · {job.company}</h3>
              <p className="job-date">{job.dateFull} · {job.locationFull}</p>
              <ul>{job.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
            </article>
          ))}
        </section>
        <section>
          <h2>Selected projects</h2>
          {projects.map((project) => (
            <article key={project.slug}>
              <h3>{project.repoUrl ? <a href={project.repoUrl}>{project.title}</a> : project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </section>
        <section>
          <h2>Education</h2>
          <h3>{education.institution}</h3>
          <p>{education.degree} · {education.period}</p>
        </section>
        <section>
          <h2>Technical skills</h2>
          <dl>{skillGroups.map(({ title, items }) => <div key={title}><dt>{title}</dt><dd>{items.join(", ")}</dd></div>)}</dl>
        </section>
      </div>
    </main>
  );
}
