# Next.js Portfolio

A software engineering portfolio built with the Next.js App Router, React, and Tailwind CSS v4.

- `npm run dev` starts the development server.
- `npm run lint` runs ESLint.
- `npm run build` creates the production build and runs TypeScript checks.
- `npm start` serves the production build.

Portfolio content lives in `lib/data/`. The homepage sections live in `components/sections/`. Design tokens are in `src/styles/tokens.css`, and Archivo and JetBrains Mono are served locally from `app/fonts/`.

Project case studies use the same data as the homepage gallery. Their previews are illustrations. The résumé at `/resume` can be printed or saved as a PDF from the browser.

CI runs ESLint and the production build on pushes and pull requests.
