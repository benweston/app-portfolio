<a href="https://github.com/benweston/app-portfolio">
    <img
        src="https://raw.githubusercontent.com/benweston/app-portfolio/main/assets/banners/main-banner.png"
        alt="Ben Weston - Platform Engineering · Go, Kubernetes & IaC · Frontier Agentic AI"
        width="880"
    />
</a>

<div align="justify">

> Codifies the hosting architecture, environment hierarchy, CI/CD automation, and release engineering ruleset for **[benweston.site](https://benweston.site/)**.   

</div>

## Core Principles & Ruleset

1. **The Release IS the Live Site:**   
> [!IMPORTANT]   
> **There must never be a deployment to Production that is not tied to an official version release.** Unversioned or arbitrary commits must never be pushed directly to Live.   

<div align="justify">

2. **Trunk-Based Development:**   

   - The repository operates on a single trunk: `main`.   
   - **Environments are deployment targets, not git branches.** Long-lived `staging` or `production` branches are not maintained.   
   - `main` represents the latest integrated code and continuously deploys to **Staging**.   
   - Production strictly tracks immutable release tags (`v*`).   

</div>

<div align="justify">

3. **Standardised Localisation & Naming:**   

   - All code, copy, documentation, and metadata adhere to **British English (en-GB)** (e.g. *optimised*, *containerised*, *virtualisation*, *licence*).   
   - The cloud provider is always referred to as **Google Cloud** (never "GCP" or "Google Cloud Platform").   

</div>

## Environment Architecture

<div align="justify">

The site uses Firebase Multisite within Google Cloud project `app-portfolio-e0f7f`, deployed across Google's Global Edge CDN:   

| Environment | Target Name | Hosting Site ID | Public URL | Upstream Trigger |
| :--- | :--- | :--- | :--- | :--- |
| **Local Dev** | N/A | N/A | `http://localhost:4321` | `npm run dev` |
| **Staging** | `stage` | `app-portfolio-stage` | [stage.benweston.site](https://stage.benweston.site/) | Any push or merge to `main` |
| **Live (Production)** | `live` | `app-portfolio-e0f7f` | [benweston.site](https://benweston.site/) | Release tag push (`v*`) |

</div>

## Delivery Lifecycle

```mermaid
flowchart TD
    A["Local Work (npm run dev)"] --> B["Commit & Push to main"]
    B --> C["GitHub Actions: deploy-staging.yml"]
    C --> D["Staging Live (stage.benweston.site)"]
    D --> E{"Visual Review & Sign-Off"}
    E -->|Issues found| A
    E -->|Approved for Live| F["Publish Release (vX.Y.Z)"]
    F --> G["GitHub Actions: deploy-production.yml"]
    G --> H["Production Live (benweston.site)"]
```

## CI/CD Automation Pipelines (GitHub Actions)

<div align="justify">

All deployments run via GitHub Actions authenticated using Google Cloud service account `github-actions-deployer` with fine-grained **Firebase Hosting Admin** permissions (`FIREBASE_SERVICE_ACCOUNT` secret).   

</div>

### 1. CI Validation Gate (`.github/workflows/ci.yml`)

<div align="justify">

- **Trigger:** Pushes and Pull Requests targeting `main`, or manual `workflow_dispatch`.   
- **Tasks:**   
  - Installs dependencies on Node.js 24 LTS (`npm ci`).   
  - Runs Astro static diagnostics (`npx astro check`) and compiles the static bundle (`npm run build`).   
  - Executes build-output contract tests (`npm run test:build`), Playwright E2E and WCAG 2.1 AA audits (`npm run test:e2e`), and Lighthouse CI budgets (`npm run test:lighthouse`).   
- **Purpose:** Prevents broken code, accessibility regressions, or performance drops from entering `main`. Requires zero cloud secrets.   

</div>

### 2. Continuous Staging (`.github/workflows/deploy-staging.yml`)

<div align="justify">

- **Trigger:** Push or merge to `main` (ignoring documentation-only paths: `docs/**`, `README.md`, `GEMINI.md`).   
- **Tasks:**   
  - Runs `npx astro check`, `npm run build`, and `npm run test:build` on Node.js 24 LTS.   
  - Authenticates to Google Cloud and executes `npx firebase deploy --only hosting:stage`.   
  - Runs post-deploy smoke checks (`bash scripts/smoke-check.sh https://stage.benweston.site`) verifying routes, 301 redirects, and security headers.   
- **Purpose:** Ensures `stage.benweston.site` is an always-fresh, verified preview of the latest site commit on `main`.   

</div>

### 3. Production Release (`.github/workflows/deploy-production.yml`)

<div align="justify">

- **Trigger:** Tag push matching `v*` (e.g. `v2.13.0`), or manual `workflow_dispatch`.   
- **Tasks:**   
  - Runs `npx astro check`, `npm run build`, and `npm run test:build` on Node.js 24 LTS.   
  - Authenticates to Google Cloud and executes `npx firebase deploy --only hosting:live`.   
  - Runs post-deploy smoke checks (`bash scripts/smoke-check.sh https://benweston.site`).   
- **Purpose:** Promotes verified staging code to the live domain.   

</div>

### 4. Automated Wiki Synchronisation (`.github/workflows/sync-wiki.yml`)

<div align="justify">

- **Trigger:** Push to `main` modifying `docs/wiki/**`, or manual `workflow_dispatch`.   
- **Tasks:**   
  - Clones `benweston/app-portfolio.wiki.git` using the ephemeral `GITHUB_TOKEN` (`permissions: contents: write`).   
  - Mirrors all canonical Markdown files from `docs/wiki/*.md` into the Wiki repository.   
  - Commits and pushes any changes to `master`.   
- **Purpose:** Guarantees the live GitHub Wiki tab remains continuously synchronised with `docs/wiki/` in the main repository without requiring manual dual-repo commits or extra Personal Access Tokens.   

</div>

## Step-by-Step Developer Workflows

### Scenario A: Day-to-Day Development & Feature Iteration

<div align="justify">

1. Work on `main` (or create a short-lived branch `git checkout -b feat/my-feature`).   
2. Verify locally:   
   ```bash
   npx astro check
   npm run dev
   ```
3. Commit and push:   
   ```bash
   git commit -m "feat: describe the change"
   git push origin main
   ```
4. **Inspect on Staging:** Open [stage.benweston.site](https://stage.benweston.site/) to review the changes live on Google's Edge CDN.   

</div>

### Scenario B: Promoting to Production (Cutting a Release)

<div align="justify">

Once changes on `stage.benweston.site` have been visually inspected and approved:   

</div>

#### Step 1: Bump the Version

<div align="justify">

Update `package.json` and `package-lock.json` to the target Semantic Version:   
```bash
npm version <x.y.z> --no-git-tag-version
git add package.json package-lock.json
git commit -m "chore(release): bump version to <x.y.z>"
git push origin main
```

</div>

#### Step 2: Publish the GitHub Release

<div align="justify">

1. Navigate to **Releases → Draft a new release**.   
2. **Tag:** Enter `v<x.y.z>` (select *Create new tag on publish*).   
3. **Target:** `main`.   
4. **Title:** `Release v<x.y.z> - <Short Summary>`.   
5. **Description:** Use the standard three-tier template:   

```markdown
## Highlights
- Key user-facing updates, new pages, or major architectural milestones.

## Key Focus Areas
- Deep-dive technical changes across Platform Engineering (Go, Kubernetes, Terraform & Terragrunt), Agentic Engineering, Liquidglass UI, or CI/CD.

## Next Steps
- Planned follow-up improvements and next iterations.
```

6. Click **Publish release**.   
7. GitHub Actions will detect the tag and automatically deploy `v<x.y.z>` to **[benweston.site](https://benweston.site/)**.   

</div>

### Scenario C: Emergency Rollbacks

<div align="justify">

If an unexpected regression is detected on production:   

1. **Option 1 (GitHub UI):** Go to **Actions → Deploy to Production → Run workflow**, select the previous stable tag (e.g. `v0.1.0`), and trigger the run.   
2. **Option 2 (CLI Fallback):**   
   ```bash
   git checkout v<previous-stable-tag>
   npm run build
   npx firebase deploy --only hosting:live
   ```

</div>

## Manual CLI Fallbacks

<div align="justify">

If GitHub Actions is unavailable, manual deployments can be executed locally from the repository root:   

```bash
# Deploy directly to Staging
npm run build
npx firebase deploy --only hosting:stage

# Deploy directly to Live
npm run build
npx firebase deploy --only hosting:live
```

</div>
