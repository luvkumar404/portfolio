import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { contributions } from "@/lib/data/contributions";

export function OpenSource() {
  return (
    <section id="open-source" className="section container" aria-labelledby="open-source-title">
      <div className="section-heading">
        <h2 id="open-source-title"><span className="eyebrow">Open source</span>contributions.</h2>
      </div>
      <div className="contribution-grid">
        {contributions.map(({ repo, number, title, status, description }) => (
          <article className="contribution-card" key={`${repo}#${number}`}>
            <div className="contribution-meta">
              <span className="contribution-repo"><GitPullRequest size={15} aria-hidden="true" /> {repo} #{number}</span>
              <span className={`contribution-status status-${status.toLowerCase()}`}>{status}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <a className="text-link" href={`https://github.com/${repo}/pull/${number}`} aria-label={`View ${repo} pull request ${number}`}>
              View pull request <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
