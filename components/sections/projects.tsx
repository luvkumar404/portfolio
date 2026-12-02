import { projects } from "@/lib/data/projects";
import { projectPreviews } from "@/lib/data/portfolio";
function Preview({ index }: { index: number }) {
  const preview = projectPreviews[index];
  return (
    <div className={`project-preview tint-${preview.tint}`}>
      <div
        className="mock-window"
        role="img"
        aria-label={`${preview.label}; illustrative only`}
      >
        <div className="window-bar">
          <i />
          <i />
          <i />
          <span>illustration</span>
        </div>
        {preview.kind === "pipeline" ? (
          <div className="pipeline">
            {["producer", "queue", "workers", "database"].map((stage, i) => (
              <div key={stage}>
                <span>{stage}</span>
                {i < 3 && <b aria-hidden="true">&darr;</b>}
              </div>
            ))}
          </div>
        ) : preview.kind === "table" ? (
          <div className="query-plan">
            <p>EXPLAIN &middot; example plan</p>
            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Relation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Index scan</td>
                  <td>projects</td>
                </tr>
                <tr>
                  <td>Filter</td>
                  <td>published</td>
                </tr>
                <tr>
                  <td>Sort</td>
                  <td>created_at</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <pre>
            <code>{preview.content}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <p className="eyebrow">Projects</p>
        <div className="section-heading">
          <h2 id="projects-title">Selected work</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card lift" key={project.title}>
              <Preview index={index} />
              <div className="project-body">
                <div className="project-heading">
                  <h3>{project.title}</h3>
                  <a
                    href={project.repoUrl || project.liveUrl}
                    aria-label={`View project: ${project.title}`}
                  >
                    View project <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
                <p>{project.description}</p>
                <div className="chip-list">
                  {project.tools.map((tool) => (
                    <span className="tag" key={tool.name}>
                      {tool.name}
                    </span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a className="live-link" href={project.liveUrl}>
                    Live demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
