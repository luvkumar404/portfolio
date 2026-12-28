import { education } from "@/lib/data/education";

export function Education() {
  return (
    <section id="education" className="section container" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <header>
        <h3>{education.institution}, {education.location}</h3>
        <span>{education.period.replace(" - ", "–")}</span>
      </header>
      <p>{education.program}</p>
      <p className="education-meta">Final year · CGPA {education.cgpa}</p>
    </section>
  );
}
