import type { ToolItem } from "./experience";

const D = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const S = "https://cdn.simpleicons.org";

export const projectFilters = ["All", "Backend", "Full Stack", "AI"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: Exclude<ProjectFilter, "All">;
  accent: "violet" | "tomato" | "blue" | "yellow";
  tools: ToolItem[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  problem: string;
  flow: readonly [string, string, string];
  implementation: string;
  decisions: string;
  tradeoffs: string;
};

export const projects: Project[] = [
  {
    slug: "agentic-ai-builder",
    title: "Agentic AI Builder",
    description:
      "Turns plain-English prompts into working React apps using streaming AI code generation, a live sandboxed preview, and credit-based billing.",
    category: "AI",
    accent: "violet",
    tools: [
      { name: "Next.js", icon: `${D}/nextjs/nextjs-original.svg` },
      { name: "TypeScript", icon: `${D}/typescript/typescript-original.svg` },
      { name: "Gemini", icon: `${S}/googlegemini` },
      { name: "Tailwind CSS", icon: `${D}/tailwindcss/tailwindcss-original.svg` },
    ],
    repoUrl: "https://github.com/luvkumar404/agentic-ai-builder",
    featured: true,
    problem:
      "Turning a product idea into a running UI usually requires setting up a project and wiring a preview before the first design can be tested.",
    flow: ["Prompt", "Gemini code stream", "React sandbox"],
    implementation:
      "A Next.js interface accepts a prompt, streams generated React code from Gemini, and renders the result in a sandboxed preview. A credit-based billing flow accounts for generation usage.",
    decisions:
      "Streaming delivers generation progress while the model is still producing code. A separate sandbox gives generated applications their own runtime.",
    tradeoffs:
      "Partial output can be displayed before it is ready to run. Keeping generation progress separate from preview state makes that distinction clear.",
  },
  {
    slug: "marketing-erp",
    title: "Marketing ERP",
    description:
      "A role-based ERP for marketing teams featuring isolated workflows, REST APIs for payroll and targets, and automated credential delivery.",
    category: "Backend",
    accent: "tomato",
    tools: [
      { name: "Node.js", icon: `${D}/nodejs/nodejs-original.svg` },
      { name: "Express", icon: `${D}/express/express-original.svg` },
      { name: "MongoDB", icon: `${D}/mongodb/mongodb-original.svg` },
      { name: "Razorpay", icon: `${S}/razorpay` },
    ],
    repoUrl: "https://github.com/luvkumar404/marketing-erp",
    problem:
      "Marketing teams need a shared place to manage targets, attendance, and payroll while giving admins, managers, and sales staff access to different workflows.",
    flow: ["Team member", "Role-aware REST API", "MongoDB"],
    implementation:
      "An Express backend serves the ERP workflows and stores records in MongoDB. Role-based access separates administrator, manager, and sales tasks. Account setup includes automated credential delivery.",
    decisions:
      "Separating workflows by role makes access rules part of the API design and allows each role to work with the relevant records.",
    tradeoffs:
      "More roles mean more permission paths to maintain. Payroll and team targets also have different access requirements, even though they share team data.",
  },
  {
    slug: "fileshare",
    title: "FileShare",
    description:
      "A file-sharing platform with fine-grained access control, password-protected share links, audit logs, and private cloud storage.",
    category: "Backend",
    accent: "tomato",
    tools: [
      { name: "React", icon: `${D}/react/react-original.svg` },
      { name: "Bun", icon: `${D}/bun/bun-original.svg` },
      { name: "Cloudinary", icon: `${S}/cloudinary` },
      { name: "PostgreSQL", icon: `${D}/postgresql/postgresql-original.svg` },
    ],
    repoUrl: "https://github.com/luvkumar404/file-share",
    problem:
      "Sharing a file should let owners control who can reach it and see how it was accessed.",
    flow: ["Share link", "Permission check", "Private storage"],
    implementation:
      "A React frontend talks to a Bun backend. PostgreSQL holds file metadata and access records, while Cloudinary provides private file storage. The sharing workflow combines password protection with audit logs.",
    decisions:
      "Private storage separates the underlying file from the public sharing URL, so access can be checked at the application layer.",
    tradeoffs:
      "Password-protected links make sharing with guests possible, but they add a credential for recipients to manage. Audit logs give owners more visibility into link activity.",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "A responsive engineering portfolio with filterable projects, technical case studies, and a printable résumé, built with Next.js and Tailwind CSS.",
    category: "Full Stack",
    accent: "blue",
    tools: [
      { name: "Next.js", icon: `${D}/nextjs/nextjs-original.svg` },
      { name: "Tailwind CSS", icon: `${D}/tailwindcss/tailwindcss-original.svg` },
      { name: "TypeScript", icon: `${D}/typescript/typescript-original.svg` },
      { name: "shadcn/ui", icon: `${S}/shadcnui` },
    ],
    repoUrl: "https://github.com/luvkumar404/portfolio",
    liveUrl: "https://luv.vercel.app",
    problem:
      "Recruiters need a quick overview of experience and skills, while engineering readers benefit from enough detail to understand individual projects.",
    flow: ["Typed project data", "Next.js pages", "Portfolio & résumé"],
    implementation:
      "Next.js uses shared TypeScript data to render the home page, individual case studies, and résumé. The project gallery filters in the browser, and print styles provide a clean résumé export.",
    decisions:
      "Shared data keeps project links and technology names consistent across pages. The case studies have static routes so they can be shared individually.",
    tradeoffs:
      "Keeping project content in the repository avoids adding a CMS, but content edits go through the same build and deployment process as code changes.",
  },
];
