# Fernando Duarte · Portfolio

Personal site of Fernando Duarte, Senior Software Engineer.
Live at **https://fduarte-dev.github.io/fernando-duarte/**

React 19 · TypeScript (strict) · Vite · plain CSS (CSS Modules + design tokens) · Vitest

## Getting started

Requires Node **20.19+** or **22.12+**.

```bash
npm install
npm run dev        # http://localhost:5173/fernando-duarte/
```

| Script              | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                        |
| `npm run build`     | Type-check, then production build into `dist/`    |
| `npm run preview`   | Serve the production build locally                |
| `npm run typecheck` | TypeScript only                                   |
| `npm run lint`      | ESLint                                            |
| `npm test`          | Vitest unit and component tests                   |
| `npm run deploy`    | Build and publish `dist/` to the `gh-pages` branch |

## Editing content

All content lives in `src/data/`, separate from the components:

| File            | Content                                                         |
| --------------- | --------------------------------------------------------------- |
| `profile.ts`    | Name, intro text, core stack, email, GitHub and LinkedIn links  |
| `experience.ts` | Jobs and the projects nested inside them                        |
| `education.ts`  | Degree details; the courses themselves are in `courses.ts`      |
| `apps.ts`       | Mobile apps                                                     |

Dates are `YYYY-MM` strings; leave `end` out for a current role. In task text,
numbers such as `95%` or `20x` are highlighted automatically.

Images live in `public/images/`. Company logos are dark-on-transparent, so they
are shown on a light tile to stay visible in the dark theme.

## Project structure

```
src/
  components/   one folder-less component + CSS Module per section
  data/         typed content (see above)
  hooks/        useGitHubRepos, useActiveSection
  lib/          dates, GitHub API client, asset helper
  styles/       global.css: design tokens (dark + light), base styles
  theme/        ThemeProvider / useTheme
```

## Design notes

- **Direction:** dark-first, graphite and deep navy, one cool blue accent, monospace
  for dates and tags. Light theme included; the toggle remembers an explicit choice,
  otherwise the site follows the visitor's system setting.
- **Type:** Bricolage Grotesque (headings), IBM Plex Sans (text), IBM Plex Mono
  (details). Self-hosted through `@fontsource`, so no third-party font requests.
- **Tokens:** every colour, in both themes, is a CSS variable at the top of
  `src/styles/global.css`. Changing the accent is a two-line edit.
- **Motion:** one page-load sequence in the hero. Everything else only moves in
  response to an action. `prefers-reduced-motion` is respected.
- **Accessibility:** semantic landmarks, skip link, visible focus, keyboard-operable
  menu and curriculum, no axe-core violations in either theme.

## Projects section and GitHub's API

Repositories are fetched client-side with a **single** request, cached in
`sessionStorage` for an hour. Forks, archived repos and the profile repo
(`FDuarte-Dev`) are hidden. GitHub allows 60 unauthenticated requests per hour
per IP; when that is exceeded the section shows an explanation with a retry button
instead of loading forever. To hide or reorder repos, edit `selectRepos` in
`src/lib/github.ts`.

## Deploying

`npm run deploy` publishes `dist/` to the `gh-pages` branch, as before. The Vite
`base` in `vite.config.ts` must match the repository name (`/fernando-duarte/`).
