export const projectFilters = ["All", "Backend", "Full Stack", "AI"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type ArchitectureFlow = {
  label: string;
  steps: readonly string[];
  bidirectional?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  summary?: string;
  category: Exclude<ProjectFilter, "All">;
  accent: "violet" | "tomato" | "blue" | "yellow";
  tools: readonly string[];
  repoUrl: string;
  readmeBranch?: string;
  liveUrl?: string;
  role?: string;
  timeline?: string;
  problem: string;
  solution: string;
  features: readonly string[];
  architecture: string;
  diagram: readonly ArchitectureFlow[];
  decisions: readonly string[];
  outcome: string;
  todos?: readonly string[];
};

const portfolioTodos = [
  "Add a public live demo URL.",
  "Add application screenshots with alt text.",
  "Confirm the development timeline.",
] as const;

export const projects: readonly Project[] = [
  {
    slug: "interviewlab",
    title: "InterviewLab",
    summary: "Video interviews with live coding",
    description: "A no-sign-up technical interview room with video, collaborative coding, and shared execution results.",
    category: "Full Stack",
    accent: "blue",
    tools: ["Next.js", "Socket.IO", "WebRTC", "Monaco", "Prisma"],
    repoUrl: "https://github.com/luvkumar404/InterviewLab",
    readmeBranch: "master",
    role: "Repository owner and contributor",
    timeline: "GitHub repository created October 2026",
    problem:
      "I built InterviewLab for interviewers and candidates who need to talk, edit code together, and run it during a live technical interview.",
    solution:
      "I put the call, editor, sandbox, and chat in one browser room. The interviewer creates the room and shares its ID with the candidate.",
    features: [
      "Join a room without creating an account. A host token gives the interviewer control over ending the session.",
      "Edit and switch languages together in Monaco.",
      "Run code in Piston with custom standard input and share the output with both participants.",
      "Check the camera and microphone in the lobby, then use peer-to-peer audio and video.",
      "Chat in the room and see unread messages.",
    ],
    architecture:
      "I run Next.js and Socket.IO on the same Node.js server. Socket.IO carries room events, editor changes, and call signaling. Audio and video travel directly between browsers. The server stores room state through Prisma and calls Piston for code execution.",
    diagram: [
      { label: "Live audio and video", steps: ["Interviewer browser", "WebRTC peer connection", "Candidate browser"], bidirectional: true },
      { label: "Room events and code runs", steps: ["Both browsers", "Next.js + Socket.IO server", "Room store + Piston"] },
    ],
    decisions: [
      "I used WebRTC for the media stream and Socket.IO for messages that both browsers need to see, such as editor updates and run results.",
      "I isolated code execution in Piston and bounded its runtime and output. The room store also has a local fallback when PostgreSQL is unavailable.",
    ],
    outcome:
      "I added CI and verification scripts for room roles and WebRTC sessions, including a browser video check.",
    todos: [...portfolioTodos, "Add verified room-join or page-load measurements."],
  },
  {
    slug: "marketing-erp",
    title: "Marketing ERP",
    summary: "Lead tracking, attendance, and payroll",
    description: "A role-based workspace for marketing teams to track leads, attendance, targets, and payroll.",
    category: "Full Stack",
    accent: "tomato",
    tools: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    repoUrl: "https://github.com/luvkumar404/marketing-erp",
    readmeBranch: "master",
    role: "Repository owner and contributor",
    timeline: "GitHub repository created May 2026",
    problem:
      "I built Marketing ERP for teams that need to manage leads, targets, attendance, and pay in one place. Administrators, managers, and sales staff each need access to different records and actions.",
    solution:
      "I built a React workspace backed by an Express API. The same application serves each role and limits what they can access.",
    features: [
      "Separate administrator, manager, and sales permissions.",
      "Lead, task, product, and target management with attendance tracking.",
      "Dashboards and reports for team activity.",
      "Monthly payroll based on attendance, with incentives, Razorpay payments, and PDF payslips.",
      "Create user accounts and send credentials with Nodemailer.",
    ],
    architecture:
      "The React app sends authenticated requests to Express. I use middleware to check roles and Mongoose to read and write MongoDB records. The payroll routes calculate salary, create a Razorpay order, and verify the payment.",
    diagram: [
      { label: "Application requests", steps: ["React workspace", "Express role checks", "MongoDB via Mongoose"] },
      { label: "Payroll", steps: ["Salary and attendance", "Monthly payroll", "Razorpay payment", "PDF payslip"] },
    ],
    decisions: [
      "I put authorization checks in the API so access rules apply to requests regardless of the page that sends them.",
      "I stored login tokens in sessionStorage so separate browser tabs could hold different role sessions.",
    ],
    outcome:
      "I added the payroll flow alongside the day-to-day sales modules. The repository includes salary generation, payment verification, and PDF payslip downloads.",
    todos: [...portfolioTodos, "Add verified usage or payroll processing measurements."],
  },
  {
    slug: "codebase-qna",
    title: "Codebase Q&A",
    summary: "Repository search with line citations",
    description: "An app that indexes public GitHub repositories and answers questions with file and line citations.",
    category: "AI",
    accent: "violet",
    tools: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Gemini"],
    repoUrl: "https://github.com/luvkumar404/codebase-qna",
    readmeBranch: "master",
    role: "Repository owner and contributor",
    timeline: "GitHub repository created October 2026",
    problem:
      "I built Codebase Q&A for developers trying to understand an unfamiliar public repository. An answer is easier to check when it points to the exact lines it uses.",
    solution:
      "I built a Next.js app that indexes public repositories, streams Gemini answers, and opens cited source ranges beside the conversation.",
    features: [
      "Index a public GitHub URL and track its file and chunk counts.",
      "Find relevant code using both semantic and keyword search.",
      "Stream answers with numbered citations linked to paths and line ranges.",
      "Re-index from the repository list and restore the active repository in the browser.",
    ],
    architecture:
      "I shallow-clone the repository, split source files into chunks, embed them with Gemini, and write them to PostgreSQL. To answer a question, I merge vector and full-text search results, pass the retrieved context to Gemini, and stream the sources before the answer text.",
    diagram: [
      { label: "Indexing", steps: ["Public GitHub repository", "Clone and split into chunks", "Gemini embeddings", "PostgreSQL + pgvector"] },
      { label: "Question answering", steps: ["Question", "Vector and keyword search", "Rank fusion and Gemini", "Answer stream with citations"] },
    ],
    decisions: [
      "I used reciprocal rank fusion to combine the rankings from semantic and keyword search. Changing the embedding model or its dimensions requires re-indexing.",
      "I used browser storage for the repository list. Removing an entry from that list leaves its indexed records in PostgreSQL.",
    ],
    outcome:
      "I added tests for chunking, search result fusion, citation parsing, and streaming. The evaluation page ships with a dataset explicitly labeled as a sample.",
    todos: [...portfolioTodos, "Run a real retrieval evaluation and publish the results."],
  },
  {
    slug: "file-share",
    title: "Secure File Sharing",
    summary: "Scanned files with expiring links",
    description: "Private file uploads with malware scanning and revocable, expiring download links.",
    category: "Backend",
    accent: "tomato",
    tools: ["Bun", "Hono", "PostgreSQL", "Cloudinary", "ClamAV"],
    repoUrl: "https://github.com/luvkumar404/file-share",
    readmeBranch: "master",
    role: "Repository owner and contributor",
    timeline: "GitHub repository created July 2026",
    problem:
      "I built this for people who need to share private files with recipients who do not have an account, while keeping control of when access ends.",
    solution:
      "I built a React dashboard and Bun API for uploading files, creating expiring links, and revoking them. The API checks uploads before saving them and keeps a record of file and share activity.",
    features: [
      "Sign in to manage your own files and share links.",
      "Check file type and scan uploads with ClamAV before storage.",
      "Share an expiring link with optional password protection.",
      "Download as a guest through a short-lived Cloudinary URL.",
      "Revoke links and record uploads, deletions, shares, and downloads in PostgreSQL.",
    ],
    architecture:
      "The React and Vite frontend calls a Hono API running on Bun. I use ClamAV to check uploads, Prisma and PostgreSQL for metadata and audit events, and authenticated Cloudinary storage for the files.",
    diagram: [
      { label: "Upload", steps: ["React dashboard", "Bun + Hono API", "ClamAV scan", "Cloudinary + PostgreSQL"] },
      { label: "Download", steps: ["Guest opens share link", "Check access and expiry", "Short-lived download URL"] },
    ],
    decisions: [
      "I reject uploads when the scanner is unavailable. That keeps the scan mandatory and makes new uploads depend on scanner uptime.",
      "I use short-lived download URLs so the API can decide whether to issue a new one. Revoking a share prevents new URLs from being issued while existing URLs expire on their own.",
    ],
    outcome:
      "I added automated checks and container build workflows, plus a Docker Compose setup for the frontend, API, database, migrations, and scanner signatures.",
    todos: [...portfolioTodos, "Add verified scanning, upload, or download measurements."],
  },
];

// Keep earlier case study URLs available for readers with existing links.
export const previousProjects: readonly Project[] = [
  {
    slug: "agentic-ai-builder",
    title: "Agentic AI Builder",
    description: "Turns prompts into React apps using streaming code generation and a sandboxed preview.",
    category: "AI",
    accent: "violet",
    tools: ["Next.js", "TypeScript", "Gemini", "Tailwind CSS"],
    repoUrl: "https://github.com/luvkumar404/agentic-ai-builder",
    problem: "I wanted to make it possible to try a generated React interface without setting up a new project first.",
    solution: "I built a prompt interface that streams generated React code and runs the result in a preview.",
    features: ["Stream code generation progress.", "Preview the result in a sandbox.", "Track generation usage with credits."],
    architecture: "The Next.js interface accepts a prompt and streams code from Gemini into a separate preview runtime.",
    diagram: [{ label: "App generation", steps: ["Prompt", "Gemini code stream", "React sandbox"] }],
    decisions: ["I kept generation progress separate from preview state so partial output can be shown before it is ready to run."],
    outcome: "The project combines code generation, a live preview, and credit-based billing.",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description: "My engineering portfolio with a filterable project gallery, case studies, and a printable résumé.",
    category: "Full Stack",
    accent: "blue",
    tools: ["Next.js", "Tailwind CSS", "TypeScript"],
    repoUrl: "https://github.com/luvkumar404/portfolio",
    problem: "I wanted recruiters to be able to scan my experience and engineers to be able to read about individual projects.",
    solution: "I built a portfolio with project filtering, dedicated case studies, and a print layout.",
    features: ["Filter projects by category.", "Read technical case studies.", "Print or save the résumé."],
    architecture: "The Next.js pages render from shared TypeScript data. Project filtering runs in the browser.",
    diagram: [{ label: "Content", steps: ["Typed project data", "Next.js routes", "Gallery, case studies, résumé"] }],
    decisions: ["I keep project content in the repository so updates go through the same review and deployment process as code."],
    outcome: "The homepage, project pages, and résumé use the same project records.",
  },
];
