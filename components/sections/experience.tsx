import { BriefcaseBusiness, MapPin } from "lucide-react";
import { experience } from "@/lib/data/experience";

export function Experience() {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title"><span className="eyebrow">Experience</span>engineering in practice.</h2>
      </div>
      <div className="experience-list">
        {experience.map((job) => (
          <article className="experience-card" key={job.company}>
            <div className="job-meta">
              <span className="icon-tile tile-tomato"><BriefcaseBusiness size={22} aria-hidden="true" /></span>
              <p className="job-date">{job.dateFull}</p>
              <p className="job-location"><MapPin aria-hidden="true" size={15} /> {job.locationFull} · {job.workMode}</p>
            </div>
            <div>
              <p className="company-name">{job.company}</p>
              <h3>{job.role}</h3>
              <ul className="achievements">
                {job.achievements.map((text) => (
                  <li key={text}>
                    {text.split(/(20%|100\+ Jest unit tests|90%\+ code coverage)/).map((part, index) =>
                      index % 2 ? <mark key={index}>{part}</mark> : part,
                    )}
                  </li>
                ))}
              </ul>
              <ul className="chip-list" aria-label="Technologies used">
                {job.tools.map(({ name }) => <li className="tag" key={name}>{name}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
