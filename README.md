# Elijah Weddle — engineering portfolio

Angular portfolio for GitHub Pages. Existing project case studies and resume files remain at their original URLs.

## Develop

Use Node.js 24.15 or newer and pnpm 11.25.0.

```sh
pnpm install
pnpm start
```

Open http://127.0.0.1:4200. Edit `src/portfolio-data.ts` for project and work experience entries, `src/main.ts` for the page layout and other copy, and `src/styles.css` for appearance. Resume: `assets/documents/elijah-weddle-resume.pdf`.

## Build and deploy

```sh
pnpm build
```

The static site is generated in `dist/portfolio/browser`. In the GitHub repository, select **Settings → Pages → Source → GitHub Actions**. The deployment workflow builds and deploys pushes to `main`, or can be started manually. If the default branch is different, update the workflow trigger before publishing.

The root `index.html` and `style.css` are retained as the previous site; GitHub Actions deploys the Angular build instead. Project detail pages retain their existing standalone HTML and styles.

## How the site fits together

1. **`src/index.html`** is the HTML shell. Its `<app-root>` element is where Angular mounts the page.
2. **`src/main.ts`** defines the portfolio component and starts Angular with `bootstrapApplication`. Its template lays out the hero and five sections: Work Experience, Projects, About, Contact, and Resume. Navigation links such as `#experience` scroll to the matching section ID; there is no separate router.
3. **`src/portfolio-data.ts`** holds the experience and project arrays. Angular's `@for` loops turn each entry into a row or card. To add a project, copy an existing entry, update its fields, and put any image in the repository. Use an existing filter category, or add a new category to the `filters` list in `src/main.ts`.
4. **Project filtering** uses a `signal` to store the selected category. A `computed` value selects matching projects, and Angular updates the visible cards when a filter button changes the signal.
5. **`src/styles.css`** controls colors, spacing, typography, and responsive layouts. Media queries adapt the grid and navigation for smaller screens.
6. **`angular.json`** tells Angular what to build and which static files to copy. Assets, the resume PDF, Google verification, and the original project pages are included in the output.
7. **`.github/workflows/deploy.yml`** installs dependencies, builds Angular, checks the generated homepage, and deploys `dist/portfolio/browser` to GitHub Pages whenever a commit reaches `main`.

Work Experience entries currently summarize the background already on the portfolio; they do not imply a chronological order. Update them with verified job titles, dates, and accomplishments when available. Resume links open the tracked PDF; replacing that file updates the resume on the next deployment.
