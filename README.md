# Next.js Portfolio

A software engineering portfolio built with the Next.js App Router, React, and Tailwind CSS v4.

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npm run build` creates the production build and runs TypeScript checks.
- `npm start` serves the production build.

Portfolio content lives in `lib/data/`. The homepage sections live in `components/sections/`. Design tokens are in `src/styles/tokens.css`, and Schibsted Grotesk and JetBrains Mono (code only) are served locally from `app/fonts/`.

Technology marks are served locally from `public/technologies.svg`, using Simple Icons and Devicon. The theme defaults to the system setting and can be switched in the navigation.

Project case studies use the same data as the homepage gallery. Their architecture diagrams follow the linked repository documentation and code. Set `NEXT_PUBLIC_SITE_URL` to the public site origin when deploying outside Vercel to give case studies canonical and Open Graph URLs. The résumé at `/resume` can be printed or saved as a PDF from the browser.

CI runs ESLint and the production build on pushes and pull requests.
