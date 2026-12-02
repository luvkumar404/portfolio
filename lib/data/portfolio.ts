export const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];
export const availability = "[Available from]";
export const skillGroups = [
  {
    title: "Core Engineering",
    items: [
      "Microservices",
      "Event-Driven Systems",
      "Search & Retrieval Platforms",
      "Data Modeling",
      "API Design",
      "Streaming Systems",
      "HLD & LLD",
      "WebRTC",
      "WebSockets",
    ],
  },
  {
    title: "Programming & Frameworks",
    items: [
      "Java",
      "TypeScript",
      "Spring Boot",
      "Python",
      "REST",
      "Kafka",
      "React",
      "NextJS",
      "TailwindCSS",
      "Express.js",
      "NodeJS",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS (EC2, S3, RDS, Lambda)",
      "Docker",
      "Bash Scripting",
      "Git",
      "CI/CD",
      "Linux",
    ],
  },
];
// Illustrative design previews, not production traces or performance claims.
export const projectPreviews = [
  {
    tint: "blue",
    label: "API request illustration",
    kind: "code",
    content:
      'POST /api/generate\nContent-Type: application/json\n\n{ "prompt": "Build an app" }\n\n< streaming response\n  status: generating...',
  },
  {
    tint: "green",
    label: "Pipeline illustration",
    kind: "pipeline",
    content: "",
  },
  {
    tint: "sand",
    label: "Access control illustration",
    kind: "code",
    content:
      'async function share(file, user) {\n  await authorize(user, file);\n  const link = await sign(file);\n  await audit(user, "share");\n  return link;\n}',
  },
  {
    tint: "violet",
    label: "Query plan illustration",
    kind: "table",
    content: "",
  },
];
