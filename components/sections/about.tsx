import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data/education";
import { profile } from "@/lib/data/profile";

export function About() {
  return (
    <section id="about" className="section container" aria-labelledby="about-title">
      <div className="section-heading">
        <h2 id="about-title"><span className="eyebrow">About</span>a little about me.</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          {profile.about.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside id="education" className="education-card" aria-labelledby="education-title">
          <span className="icon-tile tile-yellow"><GraduationCap size={21} aria-hidden="true" /></span>
          <p className="eyebrow">Education · {education.period}</p>
          <h3 id="education-title">{education.institution}</h3>
          <p>{education.degree}</p>
          <p className="education-location">{education.location}</p>
        </aside>
      </div>
    </section>
  );
}
