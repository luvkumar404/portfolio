# Next.js Portfolio

App Router portfolio using Next.js, React, Tailwind CSS v4, and shared global design tokens. All homepage sections are server components.

- `npm run dev`: Next.js development server.
- `npm run build`: production Next.js build with TypeScript checks.
- `npm start`: run the production build.

Edit real content in `lib/data/`. Layout components live in `components/sections/`, with the navbar in `components/Navbar.tsx`. Styles and Tailwind tokens are in `app/globals.css`. Space Grotesk, Inter, and JetBrains Mono are self-hosted through `next/font/google`.

Replace the availability placeholder in `lib/data/portfolio.ts` when known. Project window previews are illustrative, not production metrics. Existing project descriptions and links are preserved.

CI runs on every push and pull request, and can be started manually from the Actions tab. `.github/workflows/ci.yml` uses Node.js 22, installs dependencies with `npm ci`, runs ESLint, and builds Next.js (including TypeScript checks). No repository secrets are required. Push the workflow to GitHub to activate it.
