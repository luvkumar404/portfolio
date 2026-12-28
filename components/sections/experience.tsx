import { experience } from "@/lib/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-title">
      <h2 id="experience-title">Work</h2>
      {experience.map(job => (
        <article className="job" key={job.company}>
          <header>
            <h3>{job.company}</h3>
            <span>{job.dateShort}</span>
          </header>
          <p className="job-role">{job.role} · {job.locationFull} · {job.workMode}</p>
          <p>{job.summary.map(({ text, highlight }) =>
            highlight ? <strong key={text}>{text}</strong> : text
          )}</p>
        </article>
      ))}
    </section>
  );
}
