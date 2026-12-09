import { Cloud, Code2, Database, PanelsTopLeft, Server, Wrench } from "lucide-react";
import { skillGroups } from "@/lib/data/portfolio";

const icons = [Code2, Server, Database, Cloud, Wrench, PanelsTopLeft];
const tiles = ["yellow", "tomato", "violet", "violet", "yellow", "blue"];

export function Skills() {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-title">
      <div className="section-heading">
        <h2 id="skills-title"><span className="eyebrow">Technical stack</span>the tools i build with.</h2>
      </div>
      <div className="skills-grid">
        {skillGroups.map(({ title, items }, index) => {
          const Icon = icons[index];
          return (
            <article className="skill-card" key={title}>
              <h3><span className={`icon-tile tile-${tiles[index]}`}><Icon size={18} aria-hidden="true" /></span>{title}</h3>
              <ul className="chip-list">
                {items.map((item) => <li className="tag" key={item}>{item}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
