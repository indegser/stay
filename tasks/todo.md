# Stay project bootstrap

- Project path: `/Users/indegser/Github/stay`
- Branch: `main`

## Checklist

- [x] Inspect the Tastyroad listing UI and responsive patterns.
- [x] Bootstrap an independent Next.js project.
- [x] Define the initial stay domain model and sample source-backed data.
- [x] Implement the matching search, facet, list, and card UX.
- [x] Verify lint, production build, and representative responsive layouts.
- [x] Document the shared UI contract and project setup.

## Review

- Created an independent Next.js 16 project with React 19.2.4.
- Added six source-backed presentation fixtures and a `/api/stays` route.
- Matched Tastyroad's search, facet rail, mobile facets, cards, and dark-mode tokens.
- Verified `pnpm run lint` and `pnpm run build`.
- Browser-checked desktop and mobile layouts, active filters, and search behavior.
- Created and pushed the public GitHub repository at `indegser/stay`.
- Created the Vercel project `jaekwon-hans-projects/stay` and connected it to GitHub.
- Deployed the production app and attached `stay.indegser.com`.
- Verified the custom domain over HTTPS. Vercel reports the existing A-record
  configuration as valid, with a non-blocking recommendation to use its
  project-specific CNAME.
- Production data remains future work; the current catalog uses presentation fixtures.
