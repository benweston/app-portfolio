<a href="https://github.com/benweston/app-portfolio">
    <img
        src="https://raw.githubusercontent.com/benweston/app-portfolio/main/assets/banners/main-banner.png"
        alt="Ben Weston - Platform Engineering · Go, Kubernetes & IaC · Frontier Agentic AI"
        width="880"
    />
</a>

<div align="justify">

> Covers the technical architecture, workstation setup, local development workflow, and content management for **[benweston.site](https://benweston.site/)**.   

</div>

## System Overview

<div align="justify">

`app-portfolio` is a repository powering a simple static website. It is engineered with a strict focus on:   

- **Zero-JS by Default:** Maximising performance, SEO indexing, and accessibility with [Astro](https://astro.build/) (v7.x).   
- **Core Engineering Stack:** Highlighting Platform Engineering across Go, Infrastructure as Code (Terraform and Terragrunt), Containers & Orchestration (Kubernetes), and Frontier Agentic Engineering (frontier models alongside local OpenCode and Ollama workflows).   
- **Liquidglass & Accessible Typography:** Smoked-graphite Liquidglass surfaces with amber accents, specular hover states, self-hosted Atkinson Hyperlegible typeface, zero layout shifts, and dark-mode default with instant dark/light toggling.   

</div>

> [!NOTE]
> **Stack Scope:** TypeScript is utilised strictly as internal tooling for Astro's static type-checking and component props.  It is **not** part of any highlighted personal engineering stack.   

## Workstation Prerequisites

<div align="justify">

Ensure your local development workstation satisfies the following requirements:   

| Tool | Minimum Version | Installation / Verification |
| :--- | :--- | :--- |
| **Node.js** | `>=22.23.4` | `node -v` |
| **npm** | `>=10.x` | `npm -v` |
| **Git** | `>=2.40` | `git --version` |
| **Firebase CLI** *(optional local)* | `^15.33.0` | Available locally via `npx firebase` |
| **Google Cloud CLI** *(optional)* | `>=490.0` | `gcloud --version` |

</div>

## Quick Start & Local Commands

<div align="justify">

All development commands are executed from the repository root:   

</div>

### 1. Install Dependencies

<div align="justify">

```bash
npm install
```

</div>

### 2. Start the Local Development Server

<div align="justify">

```bash
npm run dev
```
Launches Astro's local dev server at **`http://localhost:4321`** with hot module replacement (HMR).   

</div>

### 3. Run Static Diagnostics & Type Checking

<div align="justify">

```bash
npx astro check
```
Runs Astro's diagnostic suite across all `.astro`, `.ts`, and content collection files. Ensures prop integrity and import validity.   

</div>

### 4. Build Production Static Assets

<div align="justify">

```bash
npm run build
```
Compiles and optimises static HTML, CSS, fonts, and WebP images into the `dist/` directory.   

</div>

### 5. Preview Production Build Locally

<div align="justify">

```bash
npm run preview
```
Spins up a local HTTP server serving the compiled `dist/` folder to verify production behaviour prior to staging deployment.   

</div>

## Repository & Source Structure

<div align="justify">

```text
app-portfolio/
├── .github/
│   └── workflows/          # Automated CI/CD pipelines (ci.yml, deploy-staging.yml, deploy-production.yml, sync-wiki.yml)
├── assets/                 # Repository assets (banners, diagrams, icons, screenshots)
├── docs/
│   └── wiki/               # Canonical Markdown source for the GitHub Wiki
├── public/                 # Static assets copied untouched to site root (favicons, apple-touch-icon, robots.txt)
├── scripts/                # Automated Lighthouse CI and post-deploy smoke-check scripts
├── src/
│   ├── assets/             # Bundled, optimised fonts (Atkinson) and photography (profile.jpg, about-photo.jpg)
│   ├── components/         # Reusable Astro UI components (Header, Footer, BaseHead, ThemeToggle)
│   ├── content/            # Content Collections directory
│   ├── layouts/            # Shared page layouts (PageLayout.astro)
│   ├── pages/              # File-based routing (index.astro, about.astro, experience.astro, 404.astro)
│   ├── styles/             # Global CSS and CSS variable definitions (global.css)
│   ├── consts.ts           # Site-wide constants (SITE_TITLE, SITE_SUBTITLE, SITE_DESCRIPTION)
│   └── content.config.ts   # Schema definitions for content collections
├── tests/                  # Automated build-output contract and Playwright E2E/WCAG test suites
├── astro.config.mjs        # Astro configuration, integrations (mdx, sitemap), and local 301 redirects
├── firebase.json           # Firebase Multisite hosting configuration, security headers, caching, and edge 301 redirects
├── .firebaserc             # Firebase project and target mappings (live, stage)
├── package.json            # Node dependencies, scripts, and engine constraints
├── tsconfig.json           # Astro strict type-checking configuration
└── GEMINI.md               # Persistent AI agent instructions and project context
```

</div>

## Content & Layout Management

### Modifying Global Constants

<div align="justify">

Site title, header subtitle, and default descriptions are managed in [`src/consts.ts`](https://github.com/benweston/app-portfolio/blob/main/src/consts.ts):   

```typescript
export const SITE_TITLE = 'Ben Weston';
export const SITE_SUBTITLE = 'Platform Engineering · Go, Kubernetes & IaC · Frontier Agentic AI';
export const SITE_DESCRIPTION =
	'Personal portfolio showcasing projects and professional experience.';
```

</div>

### Multi-Page Architecture & Core Engineering Stack

<div align="justify">

All routes are wrapped in [`src/layouts/PageLayout.astro`](https://github.com/benweston/app-portfolio/blob/main/src/layouts/PageLayout.astro), which enforces `<html lang="en-GB">`, renders `<BaseHead />`, `<Header />`, and `<Footer />`, and constrains page content within a responsive `1280px` `<main>` container:   

1. **Home (`/` — [`src/pages/index.astro`](https://github.com/benweston/app-portfolio/blob/main/src/pages/index.astro)):** Hero banner, Platform Engineer bio, a `4x1` **Core Engineering Stack** grid (*The Go Programming Language*, *Infrastructure as Code*, *Containers & Orchestration*, and *Frontier Agentic Engineering*), and **Featured Projects**.   
2. **About (`/about` — [`src/pages/about.astro`](https://github.com/benweston/app-portfolio/blob/main/src/pages/about.astro)):** Hero photography plus *Early Background* and *Engineering Journey* narrative panels.   
3. **Experience (`/experience` — [`src/pages/experience.astro`](https://github.com/benweston/app-portfolio/blob/main/src/pages/experience.astro)):** Keele University MSc Computer Science studies and interactive vertical career timelines across Springer Nature and BioMed Central.   
4. **Custom 404 (`/404` — [`src/pages/404.astro`](https://github.com/benweston/app-portfolio/blob/main/src/pages/404.astro)):** Liquidglass error page with `noindex` metadata and direct navigation back to the portfolio.   

</div>

### Theme & Styling Architecture

<div align="justify">

- **Global Styles:** Controlled in [`src/styles/global.css`](https://github.com/benweston/app-portfolio/blob/main/src/styles/global.css) using semantic CSS custom properties (`--bg-body`, `--glass-bg`, `--glass-rim-hover`, `--accent`, `--glass-border`) and shared `.glass-panel` hover and accessibility guards.   
- **FOUC Prevention & Structured Data:** [`src/components/BaseHead.astro`](https://github.com/benweston/app-portfolio/blob/main/src/components/BaseHead.astro) executes an inline, blocking script in `<head>` that inspects `localStorage.getItem('theme')` (defaulting to `'dark'` for first-time visitors) before DOM rendering, completely eliminating flash of unstyled content, and embeds `WebSite` and `Person` JSON-LD metadata.   

</div>
