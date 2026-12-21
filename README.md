# mocal-blog

Editorial blog of Mocal (`blog.mocal.com.mx`). Gatsby 5 + TypeScript static site that sources articles from Contentful and uses Supabase for the newsletter form.

Agent rules and workflow conventions live in [`AGENTS.md`](./AGENTS.md).

## Local development

```bash
npm install
cp .env.example .env   # fill in the values, see docs/environment-variables.md
npm run develop        # http://localhost:8000
```

| Command | Purpose |
| --- | --- |
| `npm run develop` | Gatsby dev server |
| `npm run build` | Production build (output in `public/`) |
| `npm run serve` | Serve the production build locally |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run clean` | Clear `.cache/` and `public/` |

Environment variables are documented in [`docs/environment-variables.md`](./docs/environment-variables.md).

## Search indexing

The blog is open in every country, so search engines can crawl it from any location.

- `static/robots.txt` points to the sitemap that `gatsby-plugin-sitemap` writes to `/sitemap-index.xml`.
- Article pages publish `BlogPosting` structured data (`src/utils/structuredData.ts`).

## Deployment

Hosting is configured for Vercel through `vercel.json` (Gatsby build, `public/` output). **No pipeline deploys this repo to Vercel yet:** there are no GitHub Actions workflows or scripts that create Vercel deployments, and none may be added unless explicitly requested.
