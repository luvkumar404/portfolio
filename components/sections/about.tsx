import { profile } from "@/lib/data/profile";
export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container split-section">
        <p className="eyebrow">About</p>
        <div>
          <h2 id="about-title">
            Thoughtful software.
            <br />
            Dependable foundations.
          </h2>
          <div className="about-copy">
            {profile.about.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
