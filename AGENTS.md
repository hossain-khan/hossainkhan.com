# Agent Instructions for hossainkhan.com

## Project Overview
This is a **static portfolio website** for Hossain Khan, hosted on GitHub Pages at [hossainkhan.com](https://hossainkhan.com/). It is a Bootstrap-based theme showcasing engineering portfolio, projects, and testimonials. No server-side build is required - the site is served directly as static HTML/CSS/JS.

### Tech Stack
- **Languages**: HTML5, CSS3, JavaScript
- **Framework**: Bootstrap 5 for styling
- **Icons**: FontAwesome (local)
- **Fonts**: Google Fonts (Lato, Montserrat)
- **Hosting**: GitHub Pages with custom domain
- **Node.js**: v22.x (for CI validation tools only)

---

## Side Design Language and Guideline

See [DESIGN.md](DESIGN.md) for the site’s visual direction and guidelines for its shared components.

## Build & Validation Commands

### Prerequisites
Always run these commands from the repository root directory.

### Install Dependencies
```bash
npm install
```
This installs Lighthouse CI and related devDependencies. Only needed for performance monitoring tools.

### HTML Validation (CI-enforced)
```bash
npm install -g html-validate@8.21.0
html-validate index.html testimonials.html
```
- CI validates `index.html` and `testimonials.html`
- Exit code 0 means success (no output on success)
- Configuration: `.htmlvalidate.json`

### CSS Validation (CI-enforced)
```bash
npm install -g csstree-validator@3.0.0
csstree-validator assets/css/
```
- Validates all CSS files in `assets/css/`
- Exit code 0 means success (no output on success)

### Local Development Server
```bash
python3 -m http.server 8080
```
Then visit: http://localhost:8080/

Alternative:
```bash
npm install --global http-server
http-server ./ -a 127.0.0.1 --port 8080
```

### Performance Audit (optional)
```bash
npm run lighthouse:ci
```
Requires local server running on port 8080.

---

## Project Structure

```
/
├── index.html              # Main portfolio page (primary file)
├── testimonials.html       # Testimonials page
├── assets/
│   ├── css/styles.css      # Main stylesheet (CI validated)
│   ├── js/main.js          # Main JavaScript
│   ├── fontawesome/        # FontAwesome icons (local)
│   ├── images/             # Site images
│   └── plugins/            # Bootstrap, dark-mode-switch, etc.
├── archive/                # Historical content (excluded from CI)
├── scripts/check-budget.js # Performance budget checker
├── .github/workflows/
│   ├── validator.yml       # HTML/CSS validation CI
│   ├── lighthouse-ci.yml   # Performance monitoring CI
│   └── jekyll.yml          # Jekyll build + HTML5 validator
├── .htmlvalidate.json      # HTML validator config
├── lighthouserc.json       # Lighthouse CI config
├── performance-budget.json # Performance thresholds
├── resume.json             # JSON Resume data
├── llms.txt                # LLM discovery summary of site & key projects
├── AGENTS.md               # Coding agent instructions
├── CNAME                   # GitHub Pages custom domain
└── package.json            # npm scripts and devDependencies
```

---

## CI/CD Workflows

### 1. Validate Workflow (`validator.yml`)
Runs on: `push` and `pull_request` to `main`
- Installs `html-validate@8.21.0` and `csstree-validator@3.0.0`
- Validates HTML: `index.html` and `testimonials.html`
- Validates CSS: `assets/css/`

### 2. Lighthouse CI Workflow (`lighthouse-ci.yml`)
Runs on: `push` to `main`/`develop`, `pull_request` to `main`
- Starts local server on port 8080
- Runs Lighthouse performance audit
- Uses baseline thresholds (not strict - see `CI-BASELINE.md`)

### 3. Jekyll Workflow (`jekyll.yml`)
Runs on: `push` (any branch)
- Builds with Jekyll in Docker
- Runs HTML5 validation (blacklists `archive` and `assets` directories)

---

## Key Development Rules

1. **Always validate HTML/CSS before committing:**
   ```bash
   html-validate index.html testimonials.html && csstree-validator assets/css/
   ```

2. **Main editable files:**
   - `index.html` - Primary portfolio content
   - `testimonials.html` - Testimonials section
   - `assets/css/styles.css` - Custom styles
   - `assets/js/main.js` - Custom JavaScript
   - `resume.json` - JSON Resume career & project data
   - `llms.txt` - LLM discovery index of pages & key projects

3. **Do not modify existing files in `archive/`** - Contains historical snapshots and third-party plugin sources (adding new dated site preview screenshots under `archive/hk.com-snapshot/` is allowed when refreshing `README.md`)

4. **Images go in `assets/images/`** - Use WebP format when possible for performance

5. **Bootstrap components are in `assets/plugins/bootstrap/`** - Use existing Bootstrap utilities rather than custom CSS when possible

---

## Adding an Agentic Engineering Project

When adding a new project to the **Agentic Engineering Projects** section, update up to three files:

### 1. `index.html` (Required)
Add a new non-featured `.artifact-card` inside `<section class="agentic-engineering-projects section" id="vibe-artifacts">` → `.artifacts-container`, **immediately before** the `<!-- Placeholder for future projects (always keep as last item) -->` card.

- Keep the existing `#vibe-artifacts` anchor so published links continue to work. Use **Agentic Builds** for the navigation label.
- Increment the comment number (`<!-- Project Card N: Project Name -->`).
- Set `data-categories` to one or more space-separated filters. Use `mobile`, `web`, `cloud`, `tools`, or `eink` (e-ink and integrations). Each project appears once in the HTML.
- The first four projects are featured on desktop and the first two on mobile. Keep them at the start of the grid and include a concrete engineering detail in `.artifact-detail`. Filter counts are calculated automatically.
- Use a FontAwesome icon (`<i class="fas fa-..."></i>`) or a `30x30` icon `<img>` in `.artifact-thumbnail`.
- Keep `.artifact-description` concise (1–2 sentences).
- Include 2–4 `<span class="tech-tag">` badges in `.artifact-tech`.
- Add one or more `<a ... target="_blank" rel="noopener noreferrer" class="artifact-link">` links (e.g., live site, GitHub, API docs, or Google Play using `fa-brands fa-google-play`).

```html
<!-- Project Card N: Project Name -->
<article class="artifact-card" data-categories="web">
    <div class="d-flex align-items-center gap-3">
        <div class="artifact-thumbnail" aria-hidden="true">
            <i class="fas fa-laptop-code"></i>
        </div>
        <div>
            <span class="artifact-type">Web app</span>
            <h3 class="artifact-title">Project Name</h3>
        </div>
    </div>
    <p class="artifact-description">Concise 1–2 sentence description of the project.</p>
    <div class="artifact-tech">
        <span class="tech-tag">Tech 1</span>
        <span class="tech-tag">Tech 2</span>
    </div>
    <div class="artifact-links">
        <a href="https://example.com" target="_blank" rel="noopener noreferrer" class="artifact-link" aria-label="Live app for Project Name">
            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live app
        </a>
    </div>
</article>
```

### 2. `resume.json` (Recommended for major/published projects)
Add an entry to the `projects` array following the JSON Resume schema:
- Include `name`, `description` (ending with `"Built with AI-assisted development."`), `url`, `startDate`, `keywords`, `highlights` (including `"Built with AI-assisted development"`), and `type` (e.g., `"application"`).
- Verify valid JSON syntax before committing (`python3 -m json.tool resume.json > /dev/null`).

### 3. `llms.txt` (Recommended for flagship/published apps)
Add a single markdown bullet under `## Key Projects`, `## Agentic Engineering Projects`, or `## Open Source`:
```markdown
- [Project Name](https://example.com): Short one-line summary
```

### 4. Validate Before Committing
```bash
html-validate index.html && csstree-validator assets/css/
```

---

## Capturing Full-Page Site Preview Screenshots (`README.md`)

When refreshing the light and dark mode previews in `README.md`:

1. Save new dated PNGs under `archive/hk.com-snapshot/` without modifying older snapshots:
   - `archive/hk.com-snapshot/hossainkhan.com_light_YYYY_MM_DD.png`
   - `archive/hk.com-snapshot/hossainkhan.com_dark_YYYY_MM_DD.png`
2. Serve the repo locally (`python3 -m http.server 8080 --bind 127.0.0.1`) and capture at **`1440px` width** (`deviceScaleFactor: 1`) using headless Chrome DevTools Protocol (`Page.captureScreenshot` with `captureBeyondViewport: true` and `clip` set to `{ x: 0, y: 0, width: 1440, height: document.documentElement.scrollHeight, scale: 1 }`) or Playwright (`page.screenshot({ fullPage: true })`).
3. Before taking each screenshot:
   - Set the theme via `localStorage.setItem('darkSwitch', 'light' | 'dark')`, toggle `data-theme="dark"` on `document.body`, and sync `#darkSwitch.checked`.
   - Force `loading="eager"` on all `<img>` elements and wait for all images (`img.complete`) plus `document.fonts.ready` so lazy-loaded banners and Google Fonts render cleanly.
   - Reset scroll to `y = 0` so the sticky navbar sits at the top and `#back-to-top` stays hidden.
4. Update the image paths in the **Site Preview - Screenshot** table in `README.md`.

---

## Common Issues & Solutions

### HTML Validation Fails
- Check for unclosed tags, invalid attributes
- Ensure proper `alt` attributes on images
- Use semantic HTML elements
- `.htmlvalidate.json` disables `prefer-native-element` (`"prefer-native-element": "off"`)

### CSS Validation Fails
- Check for vendor prefixes or modern properties not recognized by `csstree-validator`

### Performance Budget Exceeded
- Large images are the main cause (see `PERFORMANCE.md`)
- Use lazy loading: `loading="lazy"` on images
- Current baseline is lenient - see `lighthouserc.json` for thresholds

---

## Documentation References
- `README.md` - Setup and development tips
- `PERFORMANCE.md` - Performance optimization roadmap
- `CI-BASELINE.md` - Explains CI threshold strategy
- `LIGHTHOUSE-GITHUB-SETUP.md` - GitHub integration for Lighthouse

---

**Trust these instructions first.** Only search the codebase if information here is incomplete or incorrect.
