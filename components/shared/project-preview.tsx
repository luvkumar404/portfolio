import type { ArchitectureFlow } from "@/lib/data/projects";

export function ProjectArchitecture({ flows }: { flows: readonly ArchitectureFlow[] }) {
  return (
    <div className="architecture-grid">
      {flows.map(({ label, steps, bidirectional }) => (
        <figure className="architecture-flow" key={label}>
          <figcaption className="eyebrow">{label}</figcaption>
          <svg
            viewBox={`0 0 320 ${steps.length * 54 - 13}`}
            role="img"
            aria-label={steps.join(bidirectional ? " to and from " : ", then ")}
          >
            {steps.map((step, index) => {
              const top = index * 54 + 3;
              return (
                <g key={step}>
                  <rect x="12" y={top} width="296" height="34" rx="7" />
                  <text x="160" y={top + 17} textAnchor="middle" dominantBaseline="central">{step}</text>
                  {index < steps.length - 1 && (
                    bidirectional ? (
                      <path d={`M156 ${top + 37}v14m-4-4 4 4 4-4m4 4v-14m-4 4 4-4 4 4`} />
                    ) : (
                      <path d={`M160 ${top + 37}v14m-4-4 4 4 4-4`} />
                    )
                  )}
                </g>
              );
            })}
          </svg>
        </figure>
      ))}
    </div>
  );
}
