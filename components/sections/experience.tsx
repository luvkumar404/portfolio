import { experience } from "@/lib/data/experience";
export function Experience() {
  return (
    <section
      id="experience"
      className="section section-white"
      aria-labelledby="experience-title"
    >
      <div className="container split-section">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">
            Where I&apos;ve
            <br />
            contributed.
          </h2>
        </div>
        <div className="experience-list">
          {experience.map((job) => (
            <article className="experience-card lift" key={job.company}>
              <p className="job-date">{job.dateFull}</p>
              <div>
                <div className="job-heading">
                  <h3>{job.role}</h3>
                  {job.status === "Current" && (
                    <span className="current-tag">Current</span>
                  )}
                </div>
                <p className="company-name">{job.company}</p>
                <ul className="achievements">
                  {job.achievements.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
                <p className="job-location">
                  {job.locationFull} &middot; {job.workMode}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
