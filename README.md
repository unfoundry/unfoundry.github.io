# UnFoundry (`unfoundry.co.uk`)

Official website for **UnFoundry** — *Simple · Open Source · Innovation*.

Built with [VitePress](https://vitepress.dev/) and a custom dual-theme (Light & Dark) liquid-glass design system.

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deployment
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts              # Site metadata, nav, social links, footer
│   │   └── theme/
│   │       ├── index.ts           # Theme entry point
│   │       └── custom.css         # Liquid-glass styling & light/dark tokens
│   ├── public/
│   │   ├── CNAME                  # Custom domain (unfoundry.co.uk)
│   │   ├── favicon.png
│   │   ├── logo.svg
│   │   └── bpmn-architect/        # Product logos & preview assets
│   ├── index.md                   # Home page
│   ├── products.md                # Corporate Software & General projects
│   ├── about.md                   # Mission, principles & links
│   └── privacy.md                 # Zero-tracking privacy policy
├── package.json
└── pnpm-lock.yaml
```

---

## Local Development

Prerequisites: **Node.js 20+** and **pnpm** (or `npm`).

```bash
# Install dependencies
pnpm install

# Start local dev server with hot reload
pnpm run docs:dev

# Build static production site (outputs to docs/.vitepress/dist)
pnpm run docs:build

# Preview the production build locally
pnpm run docs:preview
```

---

## Deployment

Pushing to `main` automatically triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies with `pnpm`, builds the static VitePress bundle (`docs/.vitepress/dist`), and deploys it to GitHub Pages.

The custom domain `unfoundry.co.uk` is configured via [`docs/public/CNAME`](docs/public/CNAME).

---

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

