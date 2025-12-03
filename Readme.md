# LanGeek — E-Learning Expressions (Next.js + TypeScript)

Quick reference for this workspace.

## Getting started

Requirements:
- Node.js 16+
- pnpm (recommended)

Install & run locally:
```sh
pnpm install
pnpm dev
```

Build / run production:
```sh
pnpm build
pnpm start
```

## Project layout (important files)
- App routes
  - [app/expressions/page.tsx](app/expressions/page.tsx) — page listing expression categories (exports `ExpressionsPage`)
  - [app/expressions/proverbs/page.tsx](app/expressions/proverbs/page.tsx) — proverbs route (exports `ExpressionPage`)
- Components
  - [components/expression-card.tsx](components/expression-card.tsx) — [`ExpressionCard`](components/expression-card.tsx)
  - [components/expressions/proverbsPage.tsx](components/expressions/proverbsPage.tsx) — [`ProverbsPage`](components/expressions/proverbsPage.tsx)
  - [components/expressions/idiomsPage.tsx](components/expressions/idiomsPage.tsx) — [`IdiomsPage`](components/expressions/idiomsPage.tsx)
  - [components/expressions/expressions.tsx](components/expressions/expressions.tsx) — [`Expressions`](components/expressions/expressions.tsx)
  - [components/expressions/englishCollocations.tsx](components/expressions/englishCollocations.tsx) — [`CollocationsPage`](components/expressions/englishCollocations.tsx)
- Config & metadata
  - [package.json](package.json)
  - [pnpm-lock.yaml](pnpm-lock.yaml)
  - [tsconfig.json](tsconfig.json)
  - [next.config.mjs](next.config.mjs)

## Notes & recommendations
- Keep lockfile (pnpm-lock.yaml) committed for reproducible installs.
- Secrets: use `.env.local` (already ignored).
- Common dev scripts live in [package.json](package.json).
- Styling: Tailwind utility classes are used across components.

If you want the README expanded (CI, testing, contribution guidelines, or docker), say which section to add.