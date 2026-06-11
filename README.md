# APE — Accessible Parent Education Portal

A public-impact educational web portal providing structured support for parents and caregivers seeking autism-related guidance, tools, and resources.

---

## Purpose

APE exists to give parents and caregivers free, immediate access to educational content about autism — without barriers, clinical claims, or fake data. The portal demonstrates accessible, responsible, low-barrier web design aligned with digital inclusion principles.

---

## Features

### Content
- **Resource Library** — 8 educational articles across 6 categories: New Parents, Communication, Daily Routines, Sensory Support, School Support, Professional Support
- **Guided Learning Journey** — 5 structured steps with progress tracking (saved locally)
- **Parent Tools** — preparation checklists, daily routine planner table, communication support prompts
- **Development Observation Checklist** — clearly labelled educational reference (not a diagnostic tool)
- **FAQ** — common questions about autism and the portal

### Interaction
- Resource search (live text filter across titles, summaries, and tags)
- Category filter pills
- Resource detail modal with full article content
- Persistent checklist state (localStorage)
- Journey step completion tracking (localStorage)

### Navigation
- Sticky responsive navbar
- Vanilla JS hamburger menu for mobile
- Active page highlighting
- "Important Notice" quick-access button in navbar

---

## Accessibility Features

| Feature | Implementation |
|---------|---------------|
| Font size control | A+ / A− toolbar buttons; `font-lg` / `font-xl` body classes |
| High contrast mode | HC toolbar button; CSS custom property overrides on `body.high-contrast` |
| Reduced motion | RM toolbar button; overrides all animations and transitions |
| Settings persistence | All preferences saved to `localStorage` across sessions |
| Semantic HTML | `<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>` throughout |
| ARIA labels | All interactive elements have descriptive `aria-label` attributes |
| Keyboard navigation | Cards respond to Enter / Space; modal closes on Escape |
| Screen reader support | `role`, `aria-live`, `aria-expanded`, `aria-modal` used appropriately |
| Mobile-first layout | Responsive breakpoints at 1024 px, 768 px, and 480 px |

---

## Public-Impact Themes

- **Digital inclusion** — no account, no ads, no tracking, works on low-end devices
- **Accessibility** — WCAG-aligned toolbar, semantic structure, keyboard support
- **Education technology** — structured learning paths, searchable library, progress tracking
- **Responsible content design** — no diagnostic claims, no fake testimonials, clear disclaimers throughout
- **Low-barrier access** — fully static, deployable anywhere, no backend required

---

## Responsible Use

> This website is for **general educational support only**. It does not provide diagnosis, treatment, or medical advice. Families should contact qualified professionals for individual concerns.

- No diagnostic tools or clinical assessments
- No fake therapist profiles or booking systems
- No fabricated testimonials, statistics, or partnerships
- No personal phone numbers published
- All user data stays in the browser (localStorage only)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 (semantic) |
| Styles | Vanilla CSS (custom properties, CSS Grid, Flexbox) |
| Scripts | Vanilla JavaScript (ES6+, no frameworks) |
| Persistence | Browser localStorage |
| Dependencies | None — zero external libraries or frameworks |

---

## File Structure

```
/
├── index.html          # Homepage
├── resources.html      # Resource library page
├── tools.html          # Parent tools page
├── about.html          # About the project
├── contact.html        # Contact form
├── styles.css          # Design system (CSS variables, all components)
├── script.js           # All JavaScript (nav, a11y, resources, journey, checklist)
├── README.md
└── img/
    ├── hj.png          # Hero illustration
    ├── lamp.png        # Resources icon
    ├── hand.png        # Tools / communication icon
    ├── user.png        # People / about icon
    ├── cloud.png       # Routine / soft icon
    └── ...             # Other existing assets
```

---

## How to Run Locally

No build step required:

```bash
# Option 1 — open directly in browser
open index.html

# Option 2 — serve with Python (recommended to avoid any path issues)
python -m http.server 8000
# then visit http://localhost:8000
```

---

## Deployment

Deploys as pure static files to any host:

- **GitHub Pages** — push to `main` branch and enable Pages in repository settings
- **Netlify / Vercel** — drag-and-drop the folder or connect the repository
- **Any static file host** — no server configuration needed

Live URL: *(add deployment URL here)*

---

## Screenshots

*(Add screenshots after deployment)*

---

## Current Limitations & Suggested Improvements

### Limitations
- Contact form does not send messages (no backend)
- No multi-language or RTL support yet
- Resource content is hardcoded in `script.js` (not fetched from an API)
- No print stylesheet

### Suggested next improvements
1. Integrate Formspree or EmailJS for a functional contact form
2. Add Arabic / RTL language support
3. Add a print-friendly CSS stylesheet for tools and checklists
4. Extract resource data to a `resources.json` file loaded via `fetch()`
5. Honour `prefers-contrast` and `prefers-reduced-motion` media queries as defaults
6. Add a skip-to-main-content link for keyboard / screen-reader users
7. Expand the resource library with verified external links

---

*Built as an academic public-impact project. Not affiliated with any clinical, medical, or therapeutic service.*
