# Morales Research documentation

The source of the Morales Research documentation site, built with
[Astro Starlight](https://starlight.astro.build/) and Tailwind.

Pages are Markdown files in `src/content/docs/`. The sidebar is set in
`astro.config.mjs`.

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies (Node 22.12 or later) |
| `npm run dev` | Preview at `localhost:4321` |
| `npm run lint` | Type and content checks |
| `npm run build` | Build the site into `dist/` |

A push to `master` builds the site and publishes it to the `web` branch.

The site is served under `/docs/`, so link between pages with relative paths
(`../install/`), not paths that start with `/`.
