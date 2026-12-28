import { Technology } from "@/components/shared/technology";
import { skillGroups } from "@/lib/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <h2 id="skills-title">Tech stack</h2>
      {skillGroups.map(({ title, items }) => (
        <div className="skill-group" key={title}>
          <h3>{title}</h3>
          <ul>
            {items.map(item => <li key={item}><Technology name={item} /></li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
