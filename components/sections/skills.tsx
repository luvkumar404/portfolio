import { skillGroups } from "@/lib/data/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="section section-white"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <p className="eyebrow">Skills</p>
        <h2 id="skills-title">Skills &amp; Tools</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="chip-list">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
