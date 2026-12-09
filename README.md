# Mannem Venkata Naga Harsha Vardhan Chowdary — Personal Portfolio

A minimal, responsive personal portfolio built with vanilla ES modules, semantic HTML5, modular CSS3, and a subtle Three.js geometric wireframe sphere background (`#bg-canvas`) over a warm cream editorial palette (`#f5f5f0`) with navy (`#1a1a2e`) and burnt-orange (`#ae480d`) accents.

**Positioning:** Full-Stack Developer | UI/UX Designer | QA & Automation Testing | AI Enthusiast  
**Location:** Palnadu, Andhra Pradesh, India

---

## Key Features & Sections

- **Hero & Academic Snapshot (`#home`)** — Introduction, live availability badge (`Open to Work`), quick actions (`View Projects`, `Download Resume`, `View Resume`, `Contact Me`), and verified academic metrics (`8.745 / 10` CGPA, `94.6%` Class 12, B.Tech CSE at GMRIT Deemed to Be University, expected graduation `2029`).
- **About (`#about`)** — Concise overview connecting product design (`UI/UX`) and software development, including UI/UX design work on the GMRIT Mathematics Club website and QA internship experience.
- **Interactive Skills (`#skills`)** — Category filters (`All`, `Programming Languages`, `UI/UX Design`, `Frontend & Full-Stack`, `Software Testing, QA & SQL`, `AI, Tools & Multimedia`) with status tags (`Working With`, `Familiar With`, `Currently Learning`) and an interactive skill detail panel linking to relevant projects, experience, and certificates.
  - Includes `UI/UX Design`: `UI Design`, `UX Design`, `Wireframing`, `Prototyping`, `Responsive Design`, `Figma`, and `Google Stitch`.
- **Projects Showcase (`#projects`)** — Cards with UI/UX highlights and an accessible detail modal (`#projectCaseModal`) for:
  1. **GMRIT Mathematics Club Website** (*Featured · Student Org · In Progress*) — UI/UX design, wireframing, frontend development, responsive layouts, navigation UX, and event/registration interfaces.
  2. **Personal Portfolio Website** (*Completed*) — Editorial UI/UX design, modular vanilla JS frontend, accessible modals, and Three.js background.
  3. **To-Do Application** (*Completed*) — Focused task-management UI/UX and responsive client-side state updates.
- **Experience (`#experience`)** — Completed internship record at **Variant Systems Inc.** (*Multimedia & Software Testing Intern*, `March 15 – July 15, 2026`, Credential ID `VS-2026-MX5RQN`) with direct modal link to the internship certificate.
- **Certificates Gallery (`#certificates`)** — Real certificate assets stored under `public/certificates/` with an enlarged modal viewer (`+`, `-`, `Fit`, `Prev` / `Next`, `Escape` close, and direct download):
  - **Variant Systems Inc.** — *Multimedia & Software Testing Intern* (`July 14, 2026`)
  - **LetsUpgrade** — *SQL Bootcamp Certificate* (`December 3, 2026`, PDF download + PNG preview)
  - **Google Student Ambassador Program 2026** — *Certificate of Participation — Semester 1* (`November 4, 2026`)
- **Contact & Printable Resume (`#contact`, `/resume`)** — Direct email/phone, one-click `Copy Email`, GitHub/LinkedIn/Resume links, validated contact form (`mailto:` draft handoff), and printable A4 resume page (`resume.html` served at `/resume`).
- **Accessibility & Performance** — Skip link, landmark roles, focus-managed dialogs, local self-hosted fonts (`Inter`, `Playfair Display`, `JetBrains Mono`), responsive mobile navigation drawer, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (Grid, Flexbox, custom properties), Vanilla JavaScript (ES Modules)
- **3D Background:** [Three.js](vendor/three.min.js) (`vendor/three.min.js` local bundle)
- **Server & Tooling:** Node.js (`>= 20`), Express (`^4.21.2`), `dotenv` (`^16.4.7`)

---

## Project Structure

```text
realportfolio/
├── index.html                        # Main portfolio entry page
├── resume.html                       # Printable/viewable resume page (/resume)
├── Harsha_Vardhan_Resume.pdf         # Static downloadable PDF resume
├── server.js                         # Express static server & /resume route (blocks private files)
├── netlify.toml                      # Static build & /resume rewrite config
├── package.json                      # Scripts & Node dependencies
├── .env.example                      # Optional PORT configuration template
├── assets/
│   ├── css/styles.css                # Design tokens, layout, modals & responsive styles
│   ├── fonts/                        # Self-hosted Inter, Playfair Display & JetBrains Mono fonts
│   └── js/main.js                    # Application entry & scroll-reveal bootstrap
├── components/
│   ├── about/about.js
│   ├── animations/motion.js
│   ├── certificates/credentialsGallery.js
│   ├── contact/contact.js
│   ├── experience/experienceTimeline.js
│   ├── hero/hero.js
│   ├── layout/footer.js
│   ├── navigation/navbar.js
│   ├── projects/projectShowcase.js
│   ├── skills/skillsEcosystem.js
│   └── visualizations/backgroundSphere.js
├── data/                             # Centralized verified portfolio content
│   ├── certificates.js
│   ├── experience.js
│   ├── profile.js
│   ├── projects.js
│   └── skills.js
├── public/
│   └── certificates/                 # Real certificate images & SQL Bootcamp PDF
├── scripts/
│   ├── build.js                      # Static production build into dist/
│   └── test.js                       # Syntax, asset, data, HTML/CSS & import checks
└── vendor/
    └── three.min.js                  # Local Three.js library
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.0.0`
- **npm**

### Installation & Local Server

1. Install dependencies:
   ```bash
   npm install
   ```
2. *(Optional)* Configure the port in `.env` (defaults to `3050`):
   ```env
   PORT=3050
   ```
3. Start the server:
   ```bash
   npm start
   ```
   Or run with file watching during development:
   ```bash
   npm run dev
   ```
4. Open in your browser:
   - Portfolio: `http://localhost:3050`
   - Resume page: `http://localhost:3050/resume`

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Starts the Express static server (`node server.js`) |
| `npm run dev` | Starts the server in watch mode (`node --watch server.js`) |
| `npm test` | Runs syntax checks, data/certificate integrity assertions, HTML/CSS checks, and ES module import verification |
| `npm run build` | Builds static deployment files into `dist/` (excluding server/env/script files) |

---

## Deployment

Configured for static deployment (such as Netlify via `netlify.toml`):

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Redirects:** `/resume` rewrites with HTTP `200` to `/resume.html`

Alternatively, deploy directly as a Node.js service with `npm start` (`node server.js`), which also sets security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) and blocks HTTP access to `.env`, `server.js`, `scripts/`, and package metadata files.
