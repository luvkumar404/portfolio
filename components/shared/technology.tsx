const logos: Record<string, string> = {
  Java: "java", TypeScript: "typescript", JavaScript: "javascript", Python: "python", Bash: "gnubash",
  "Spring Boot": "springboot", "Node.js": "nodedotjs", Express: "express", Bun: "bun",
  Kafka: "apachekafka", WebRTC: "webrtc", PostgreSQL: "postgresql", MongoDB: "mongodb",
  Redis: "redis", "AWS (EC2, S3, RDS, Lambda)": "aws", Docker: "docker", Linux: "linux",
  Vercel: "vercel", Git: "git", "GitHub Actions": "githubactions", Jest: "jest",
  React: "react", "Next.js": "nextdotjs", "Tailwind CSS": "tailwindcss", "shadcn/ui": "shadcnui",
  "Socket.IO": "socketdotio", Prisma: "prisma", Razorpay: "razorpay", Gemini: "googlegemini",
  Hono: "hono", Cloudinary: "cloudinary", GitHub: "github",
};

export function Technology({ name }: { name: string }) {
  const logo = logos[name];
  return (
    <span className="technology">
      {logo && (
        <svg width="20" height="20" aria-hidden="true">
          <use href={`/technologies.svg#${logo}`} />
        </svg>
      )}
      {name}
    </span>
  );
}
