<a href="https://github.com/benweston/app-portfolio">
    <img
        src="https://raw.githubusercontent.com/benweston/app-portfolio/main/assets/banners/main-banner.png"
        alt="Ben Weston - Platform Engineering · Go, Kubernetes & IaC · Frontier Agentic AI"
        width="880"
    />
</a>

<div align="justify">

> Provides executable CLI commands for validating local builds, DNS resolution, edge CDN responses, IAM policies, and automated deployments.   

</div>

## 1. Local Workstation & Build Validation

### Verify Node & npm Environments

```bash
node -v   # Expect: >=v22.23.4
npm -v    # Expect: >=v10.x
```

### Run Static Type & Astro Diagnostics

```bash
npx astro check
# Expect: 0 errors, 0 warnings, 0 hints
```

### Clean Rebuild Verification

```bash
rm -rf dist
npm run build
# Expect: static build output in dist/ with sitemap-index.xml
```

### Preview Compiled Output Locally

```bash
npm run preview
# Serves dist/ at http://localhost:4321
```

### Run Automated Test Suites

```bash
npm run test:build       # Zero-dependency build-output, SEO, CSS, and Firebase config contracts
npm run test:e2e         # Playwright desktop/mobile E2E, theme, reduced-motion, and WCAG 2.1 AA audits
npm run test:lighthouse  # Lighthouse CI Performance, Accessibility, Best Practices, and SEO budgets
npm test                 # Run all local automated suites sequentially
npm run test:smoke -- https://benweston.site  # Post-deploy live route, 301 redirect, and security header checks
```

## 2. DNS & Edge CDN Validation

### Validate Staging DNS Resolution

```bash
dig stage.benweston.site +short
# Expect:
# app-portfolio-stage.web.app.
# 199.36.158.100 (Google Cloud Edge IP)
```

### Validate Production DNS Resolution

```bash
dig benweston.site +short
# Expect:
# 199.36.158.100 (Google Cloud Edge IP)
```

### Test HTTP-to-HTTPS Automatic Redirection

```bash
curl -Iv http://stage.benweston.site
# Expect: HTTP/1.1 301 Moved Permanently
# Expect: Location: https://stage.benweston.site/
```

### Test Staging HTTPS Edge Response

```bash
curl -I https://stage.benweston.site
# Expect: HTTP/2 200
# Expect: strict-transport-security header
# Expect: x-served-by: cache-... (Google CDN Edge node)
```

### Test Live Production HTTPS Edge Response

```bash
curl -I https://benweston.site
# Expect: HTTP/2 200
# Expect: strict-transport-security header
```

### Validate All Multi-Page Routes & HTTP 301 Edge Redirects

```bash
for path in "/" "/about" "/experience" "/projects" "/home"; do
  echo "=== https://benweston.site${path} ==="
  curl -sI "https://benweston.site${path}" | head -n 5
done
# Expect:
# /, /about, /experience -> HTTP/2 200
# /home -> HTTP/2 301 (location: /)
# /projects -> HTTP/2 301 (location: /#projects)
```

## 3. Firebase Multisite CLI Validation

### List Hosting Sites in Project

```bash
npx firebase hosting:sites:list
# Expect:
# - app-portfolio-e0f7f (Default / Live)
# - app-portfolio-stage (Staging)
```

### Inspect Applied Deploy Targets

```bash
npx firebase target
# Expect:
# live -> app-portfolio-e0f7f
# stage -> app-portfolio-stage
```

## 4. Google Cloud IAM Validation

### Verify Service Account Existence & Details

```bash
gcloud iam service-accounts describe \
  github-actions-deployer@app-portfolio-e0f7f.iam.gserviceaccount.com \
  --project=app-portfolio-e0f7f
```

### Verify IAM Role Binding

```bash
gcloud projects get-iam-policy app-portfolio-e0f7f \
  --flatten="bindings[].members" \
  --filter="bindings.members:github-actions-deployer@app-portfolio-e0f7f.iam.gserviceaccount.com"
# Expect: roles/firebasehosting.admin
```

## 5. GitHub Actions Pipeline Validation

### Inspect Recent Workflow Runs (via GitHub CLI or cURL)

```bash
curl -s "https://api.github.com/repos/benweston/app-portfolio/actions/runs?per_page=5" | \
  grep -E '("(name|display_title|status|conclusion)":)'
```

### Validate Local Git Tags Against Remote

```bash
git tag -l
git ls-remote --tags origin
```
