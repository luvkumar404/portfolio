import { ArrowDown, ArrowRight, Database, FileLock2, PanelTop, Sparkles, Users } from "lucide-react";
import type { Project } from "@/lib/data/projects";

export function ProjectPreview({ project }: { project: Project }) {
  if (project.slug === "agentic-ai-builder") {
    return (
      <figure className="project-preview preview-violet" aria-label="Illustration of a prompt streaming into a React app preview" role="img">
        <div className="preview-window ai-window" aria-hidden="true">
          <div className="preview-bar"><span className="window-dots"><i /><i /><i /></span> builder.tsx</div>
          <div className="ai-body">
            <div className="ai-console">
              <p><Sparkles size={13} /> Gemini stream</p>
              <code>&gt; Build a dashboard</code>
              <code className="preview-accent-text">+ &lt;Dashboard /&gt;<b>_</b></code>
            </div>
            <div className="ai-output">
              <div className="output-title" />
              <div className="output-stats"><i /><i /><i /></div>
              <div className="output-chart"><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
        </div>
      </figure>
    );
  }

  if (project.slug === "marketing-erp") {
    return (
      <figure className="project-preview preview-tomato" aria-label="Illustration of team roles going through an ERP API to MongoDB" role="img">
        <div className="preview-window erp-window" aria-hidden="true">
          <div className="preview-bar"><span className="window-dots"><i /><i /><i /></span> access-flow</div>
          <div className="erp-body">
            <div className="erp-roles"><span>Admin</span><span>Manager</span><span>Sales</span></div>
            <ArrowDown size={14} />
            <div className="erp-api"><Users size={14} /> Role-based API</div>
            <ArrowDown size={14} />
            <div className="erp-db"><Database size={13} /> MongoDB</div>
          </div>
        </div>
      </figure>
    );
  }

  if (project.slug === "fileshare") {
    return (
      <figure className="project-preview preview-tomato" aria-label="Illustration of a share link passing an access check before a private file can be retrieved" role="img">
        <div className="preview-window file-window" aria-hidden="true">
          <div className="preview-bar"><span className="window-dots"><i /><i /><i /></span> share-link</div>
          <div className="file-body">
            <code>GET /share/:token</code>
            <div><span>Share link</span><ArrowRight size={14} /><span>Access check</span></div>
            <p><FileLock2 size={16} /> Private storage</p>
          </div>
        </div>
      </figure>
    );
  }

  return (
    <figure className="project-preview preview-blue" aria-label="Illustration of the portfolio with a hero and selected project cards" role="img">
      <div className="preview-window portfolio-window" aria-hidden="true">
        <div className="preview-bar"><span className="window-dots"><i /><i /><i /></span> luv.vercel.app</div>
        <div className="site-preview">
          <div><PanelTop size={14} /><span>love.</span></div>
          <strong>i build systems<br />that scale.</strong>
          <div className="site-preview-cards"><i /><i /></div>
        </div>
      </div>
    </figure>
  );
}
