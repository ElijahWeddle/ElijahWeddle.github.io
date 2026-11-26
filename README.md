# Elijah Weddle — engineering portfolio

Angular portfolio for GitHub Pages. Existing project case studies and resume files remain at their original URLs.

## Develop

Use Node.js 24.15 or newer and pnpm 11.25.0.

```sh
pnpm install
pnpm start
```

Open http://127.0.0.1:4200. Edit `src/main.ts` for content and project data, and `src/styles.css` for appearance. Resume: `assets/documents/elijah-weddle-resume.pdf`.

## Build and deploy

```sh
pnpm build
```

The static site is generated in `dist/portfolio/browser`. In the GitHub repository, select **Settings → Pages → Source → GitHub Actions**. The deployment workflow builds and deploys pushes to `main`, or can be started manually. If the default branch is different, update the workflow trigger before publishing.

The root `index.html` and `style.css` are retained as the previous site; GitHub Actions deploys the Angular build instead. Project detail pages retain their existing standalone HTML and styles.
