# App Portfolio (`benweston.site`) - Agent Instructions & Project Context

## Project Overview
This repository contains the source code for Ben Weston's personal website and engineering portfolio at [benweston.site](https://benweston.site/). The site showcases Platform Engineering across Go, Infrastructure as Code (Terraform and Terragrunt), Containers & Orchestration (Kubernetes), and Frontier Agentic Engineering.   

---

## Core Engineering Stack & Positioning

Content and profile cards follow a defined four-pillar stack:   
1. **The Go Programming Language:** Engineering fast, reliable platform services, custom CLI utilities, and cloud automation tooling in Go, favouring simple concurrency, minimal immutable container builds, and predictable production operations.   
2. **Infrastructure as Code:** Provisioning modular, repeatable multi-environment cloud infrastructure with Terraform and Terragrunt, enforcing DRY configuration hierarchies, automated drift detection, and remote state management.   
3. **Containers & Orchestration:** Designing and operating resilient, declarative Kubernetes platforms for containerised workloads, focusing on cluster architecture, workload isolation, automated rollouts, and production observability.   
4. **Frontier Agentic Engineering:** Pairing agentic development harnesses and frontier models with local OpenCode and Ollama workflows to design complex systems architectures, prototype rapidly, and ship production software.   

> [!NOTE]
> **Stack Scope:** TypeScript is utilised strictly as internal tooling for Astro's static type-checking and component props. It is **not** part of Ben's highlighted personal engineering stack. Do not feature TypeScript in copy, skills lists, or portfolio cards. Also retire legacy Linux system administration and `DevEx` branding from personal-identity copy (historical employment records on `/experience` remain factual).   

---

## Technology Stack & Architecture

- **Framework:** [Astro](https://astro.build/) (v7.x)   
  - Content Collections for type-safe Markdown (`.md`) and MDX (`.mdx`) authoring.   
  - Zero-JS by default for maximum performance, SEO, and accessibility.   
  - Smoked-graphite Liquidglass styling with Atkinson Hyperlegible typography, amber/orange accents, dark-mode default, and light/dark theme switching.   
- **Runtime & Package Manager:** Node.js (>=22.23.4) with `npm`.
- **Hosting & Infrastructure:** Google Cloud via **Firebase Hosting**.
  - Deployed to Google's Global Edge CDN with zero server runtime overhead.
  - Custom domain (`benweston.site`) managed in Squarespace, pointing to Google Edge `A` / `TXT` records.
  - Automatic Let's Encrypt SSL provisioning and renewal managed by Google.

---

## Directory Structure

```text
app-portfolio/
├── .github/
│   └── workflows/          # GitHub Actions pipelines (ci.yml, deploy-staging.yml, deploy-production.yml, sync-wiki.yml)
├── assets/                 # Repository-level assets (banners, diagrams, screenshots)
│   ├── banners/            # Header and promotional banners (e.g. main-banner.png)
│   ├── diagrams/           # Architecture diagrams and schematics
│   ├── icons/              # Logos, badges, and SVG iconography
│   ├── misc/               # Miscellaneous asset files
│   └── screenshots/        # Project and demo screenshots
├── docs/                   # Project documentation
│   └── wiki/               # Canonical Markdown source for GitHub Wiki
├── public/                 # Static assets served at site root (favicons, apple-touch-icon, robots.txt)
├── scripts/                # Lighthouse CI runner and post-deploy smoke-check script
├── src/
│   ├── assets/             # Bundled, optimised image and font assets (profile.jpg, about-photo.jpg, fonts/)
│   ├── components/         # Reusable Astro UI components (Header, Footer, BaseHead, ThemeToggle)
│   ├── content/            # Content Collections directory
│   ├── layouts/            # Shared page layout templates (PageLayout.astro)
│   ├── pages/              # File-based routing (index.astro, about.astro, experience.astro, 404.astro)
│   ├── styles/             # Global stylesheets (global.css)
│   ├── consts.ts           # Site-wide constants (SITE_TITLE, SITE_SUBTITLE, SITE_DESCRIPTION)
│   └── content.config.ts   # Schema definitions for content collections
├── tests/                  # Automated build-output contract and Playwright E2E/WCAG test suites
├── astro.config.mjs        # Astro configuration, integrations (mdx, sitemap), and local redirects
├── firebase.json           # Firebase Multisite hosting configuration, security headers, caching, and edge redirects
├── .firebaserc             # Firebase project and target mappings (live, stage)
├── package.json            # Project dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration extending astro/tsconfigs/strict
├── .gitignore              # Git ignore rules for Node, Astro, Google Cloud, and OS files
└── GEMINI.md               # Persistent agent guidelines and project context
```

---

## Development Workflow & Commands

All development commands are executed from the repository root:

| Command | Action |
| :--- | :--- |
| `npm install` | Install all dependencies |
| `npm run dev` | Start local Astro dev server (default: `http://localhost:4321`) |
| `npm run build` | Build static production site into `dist/` |
| `npm run preview` | Locally serve and preview the compiled `dist/` build |
| `npx astro check` | Run type checking and diagnostics across Astro components |
| `npm run test:build` | Run build-output, SEO, CSS, and Firebase config contract tests |
| `npm run test:e2e` | Run Playwright desktop/mobile E2E and WCAG 2.1 AA audits |
| `npm run test:lighthouse` | Run Lighthouse CI performance, accessibility, and SEO budgets |
| `npm test` | Run all local automated test suites sequentially |
| `npm run test:smoke -- <url>` | Run post-deploy live route, redirect, and security header checks |

---

## Google Cloud / Firebase Hosting Deployment

1. **Authentication:**
   Ensure `firebase-tools` CLI is authenticated (it is installed as a local dev dependency):
   ```bash
   npx firebase login
   ```
2. **Configuration (`firebase.json` & `.firebaserc`):**
   Multisite targets configure separate pipelines for production and staging:
   ```json
   {
     "hosting": [
       {
         "target": "live",
         "public": "dist",
         "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
         "cleanUrls": true
       },
       {
         "target": "stage",
         "public": "dist",
         "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
         "cleanUrls": true
       }
     ]
   }
   ```
3. **Deploying to Environments:**
   - **Deploy to Staging:**
     ```bash
     npm run build
     npx firebase deploy --only hosting:stage
     ```
   - **Promote to Live (Production):**
     ```bash
     npm run build
     npx firebase deploy --only hosting:live
     ```
4. **Custom Domains:**
   - **Live (`benweston.site`):** Attached to `app-portfolio-e0f7f` site.
   - **Staging (`stage.benweston.site`):** Attached to `app-portfolio-stage` site.
   - DNS records (A/TXT/CNAME) managed in Squarespace, SSL managed automatically by Google.

---

## CI/CD Pipeline (GitHub Actions)

Trunk-Based Development with automated checks and promotion:

| Workflow | Trigger | Action | Target URL |
| :--- | :--- | :--- | :--- |
| `ci.yml` | Push or PR to `main` (or manual dispatch) | Runs `astro check`, `build`, `test:build`, Playwright E2E/WCAG & Lighthouse CI | N/A (CI validation gate) |
| `deploy-staging.yml` | Push/merge to `main` (ignoring `docs/**`, `README.md`, `GEMINI.md`) | Validates, builds, tests, deploys & smoke-checks Staging | `https://stage.benweston.site` |
| `deploy-production.yml` | Tag push `v*` (or manual dispatch) | Validates, builds, tests, deploys & smoke-checks Production | `https://benweston.site` |
| `sync-wiki.yml` | Push to `main` (`docs/wiki/**`) or manual dispatch | Mirrors `docs/wiki/*.md` to `.wiki.git` | `https://github.com/benweston/app-portfolio/wiki` |

- **Authentication:** Hosting deployments authenticate using Google Service Account secret `FIREBASE_SERVICE_ACCOUNT` via `google-github-actions/auth@v2`. Wiki synchronisation uses the built-in ephemeral `GITHUB_TOKEN` (`permissions: contents: write`).
- **Manual Wiki Sync Fallback:**
  If needed locally, `docs/wiki/*.md` can be synced manually via SSH:
  ```bash
  git clone git@github.com:benweston/app-portfolio.wiki.git /tmp/app-portfolio-wiki
  cp docs/wiki/*.md /tmp/app-portfolio-wiki/
  cd /tmp/app-portfolio-wiki
  git add .
  git commit -m "docs: sync wiki with main"
  git push origin master
  rm -rf /tmp/app-portfolio-wiki
  ```

---

## Commit Message Specification (Conventional Commits v1.0.0)

All commit messages in this repository MUST strictly follow the [Conventional Commits v1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification.   

```text
<type>[optional (<scope>)][optional !]: <description>

[optional body]

[optional footer(s)]
```

### Standard Types

| Type | Purpose | SemVer Impact |
| :--- | :--- | :--- |
| `feat` | New feature, page, or user-facing UI capability | `MINOR` |
| `fix` | Bug fix or visual/accessibility defect correction | `PATCH` |
| `docs` | Documentation updates (`README.md`, `GEMINI.md`, `docs/wiki/`) | None |
| `refactor` | Code or structural change that neither fixes a bug nor adds a feature | None |
| `perf` | Performance optimisation | `PATCH` |
| `style` | Non-functional formatting or whitespace adjustments | None |
| `build` | Build system or Astro/Vite configuration changes | None |
| `ci` | GitHub Actions workflow changes (`.github/workflows/`) | None |
| `chore` | Routine maintenance, dependency bumps (`chore(deps)`), or releases (`chore(release)`) | None |
| `test` | Adding or updating automated checks/tests | None |
| `revert` | Reverts a previous commit | Varies |

### Formatting Rules

- **Header Format:** Keep the summary concise (aim for `<= 72` characters), use imperative lowercase mood, and omit a trailing full stop (e.g. `feat(ui): add floating glass header`).   
- **Scopes:** Use concise lowercase scopes reflecting the affected area where helpful (e.g. `ui`, `assets`, `deps`, `release`, `ci`, `wiki`, `about`, `experience`, `home`).   
- **Breaking Changes:** Correlate with `MAJOR` in SemVer. Mark breaking changes with `!` before the colon (e.g. `refactor(ui)!: drop legacy layout`) and/or a `BREAKING CHANGE: <description>` footer.   
- **Body & Footers:** Separate optional multi-line bodies and trailers from the header with a blank line.   

---

## Release Workflow

When cutting a release (standardised on the [sublime-font-checks](https://github.com/benweston/sublime-font-checks) convention):

1. **Bump Version:**
   Update `package.json` and `package-lock.json` without auto-tagging:
   ```bash
   npm version <x.y.z> --no-git-tag-version
   git add package.json package-lock.json
   git commit -m "chore(release): bump version to <x.y.z>"
   git push origin main
   ```
2. **Create & Push Annotated Tag:**
   ```bash
   git tag -a v<x.y.z> -m "Release v<x.y.z> - <Title>"
   git push origin v<x.y.z>
   ```
3. **Publish GitHub Release:**
   Create a release from the tag on GitHub with structured notes containing:
   - `## Highlights`
   - `## Key Focus Areas`
   - `## Next Steps`

---

## Coding Standards & Agent Guidelines

- **Git & Deployment Consent (CRITICAL):** Agents **must never** execute `git commit`, `git push`, `git tag`, or `firebase deploy` without explicit prior instruction and consent from the user for that specific action. Because pushing to `main` automatically deploys to `stage.benweston.site` (and pushing `v*` tags deploys to `benweston.site`), all work must remain in the local working tree unless the user explicitly asks to commit, push, or deploy.   
- **Conventional Commits:** All proposed or executed commit messages MUST conform to the [Conventional Commits v1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification defined in this document.   
- **Language & Locale:** Standardise on British English (en-GB) for all copy, documentation, and user-facing text (e.g. *optimised*, *containerised*, *virtualisation*, *colour*). Avoid em dashes in website copy. Document root must set `<html lang="en-GB">`.   
- **Google Cloud Naming:** Use "Google Cloud", never "Google Cloud Platform" or "GCP".   
- **Semantic & Accessible HTML:** Adhere to WCAG 2.1 AA accessibility guidelines. Use semantic tags (`<header>`, `<main>`, `<article>`, `<nav>`, `<aside>`, `<footer>`). Ensure high contrast and appropriate `alt` attributes.   
- **Content Collections Integrity:** New content collections in `src/content/` must satisfy schemas defined in `src/content.config.ts`.   
- **Asset Boundaries:** Do **not** overwrite, delete, or relocate binary files in `assets/` (e.g. `main-banner.png`) without explicit user permission.   
- **Privacy & Security:** Never include personal email addresses or sensitive credentials in public-facing documentation, wikis, or source code. Always use generic role titles (e.g. *Project Owner*, *Repository Administrator*).   
- **Documentation Preservation:** Maintain documentation integrity. Keep existing comments, licenses, and docstrings intact.   
- **Markdown Hard Line Breaks:** Across all Markdown files, documentation, and GitHub release bodies, explicitly enforce line endings on all non-heading and non-code-block text lines (including paragraphs, list items, and blockquotes) by appending **3 trailing spaces** (`   `) at the end of each line.   
