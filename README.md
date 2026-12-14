# Anwesh Patro · Developer portfolio

This portfolio uses the Next.js App Router, TypeScript, Tailwind CSS, and Lucide React.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` to check TypeScript and `npm run build` to create the production site in `out/`. The build downloads Geist fonts through `next/font/google`.

## Update the content

Edit `src/data/portfolio.ts` to update personal details, project links, skills, experience, and education. The LinkedIn URL and project source and live URLs are optional. The page displays each link when its URL is present.

Replace `public/anwesh-patro-resume.pdf` and `public/portfolio-preview.png` when updating the downloadable résumé or social preview. Set `PORTFOLIO_SITE_URL` at build time when using another canonical domain.

## Publish on GitHub Pages

The workflow publishes the `main` branch to https://anwesh2006.github.io/Portfolio/. In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source, then run **Publish portfolio to GitHub Pages**. The workflow builds and deploys the static `out/` directory.
