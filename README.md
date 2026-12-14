# Mohammed Arqam Nadeem — Personal Portfolio

A light-first, editorial personal brand and engineering portfolio for **Mohammed Arqam Nadeem** — AI Engineer, Software Developer, Technology Entrepreneur, and Founder of **ASTROPIC AI**.

Designed with typographic clarity, structured hairline layouts, restrained motion, and responsive engineering across desktop, tablet, and mobile viewports.

---

## Overview & Highlights

- **Editorial Light-First Design System** — Built on a warm off-white canvas (`#F9F8F6`), crisp white surfaces (`#FFFFFF`), deep charcoal typography (`#141413`), refined electric blue (`#1D4ED8`) accents, and an optional warm-charcoal dark mode (`#111110`) persisted via `localStorage`.
- **Typography** — Uses **Manrope** for display headings, **Inter** for body copy, and **JetBrains Mono** strictly for technical metadata.
- **Featured Project Showcase** — Asymmetric editorial presentation with category filtering (`Ecosystem`, `Autonomous AI`, `AI Platform`, `AI Logistics`, `Automation`, `AI Architecture`) and interactive specification modals for:
  - **ASTROPIC** *(Parent Technology Ecosystem)*
  - **AURIX** *(Autonomous Software Engineering Agent)*
  - **ASTRA** *(University Intelligence SaaS Platform)*
  - **Nexora AI** *(Smart India Hackathon 2026 Logistics & GIS Platform)*
  - **CareerPilot AI** *(Career Automation & Job Discovery)*
  - **Andromeda** *(Advanced AI Architecture)*
- **Native PDF Resume Viewer & Direct Download** — Embeds the original PDF resume directly via a full-screen browser-native `<iframe>` viewer (`public/assets/Mohammed Arqam Nadeem Main Resume.pdf`) alongside one-click PDF download.
- **Live GitHub Repositories Feed** — Fetches public repositories dynamically from the GitHub REST API (`@arqamnextgen-ai`) with graceful fallback handling.
- **Accessibility & Motion** — Semantic HTML landmarks, keyboard `Escape` modal dismissal, skip-to-content navigation, and `<MotionConfig reducedMotion="user">` respecting OS reduced-motion preferences.

---

## Sections Included

1. **Navigation (`Navbar.jsx`)** — Minimal sticky header with active underline tracking, Resume modal trigger, theme switcher, and full-screen mobile drawer.
2. **Hero (`Hero.jsx`)** — Asymmetric introduction with role positioning, portrait showcase, **Explore My Work** & **About Me** CTAs, social links, and direct resume download/preview.
3. **About (`About.jsx`)** — Sticky editorial pull-statement, organization & university metadata, narrative biography, and four engineering focus pillars.
4. **Engineering Journey (`Journey.jsx`)** — Chronological timeline (`2024`, `2025`, `2026`) tracking academic foundations, AI/ML growth, and product entrepreneurship.
5. **Selected Projects (`Projects.jsx`)** — Varied editorial layouts, visual architecture schematics, verified technology tags, GitHub links, and **View Details** modals.
6. **Experience (`Internship.jsx`)** — Ruled editorial ledger covering **Sipher Web Pvt. Ltd.** (*Agentic AI using Generative AI*) and **IBM SkillsBuild** (*Generative AI Virtual Internship*).
7. **Achievements & Leadership (`Achievements.jsx`)** — Highlights **Google Student Ambassador 2026**, **HCL GUVI Campus Ambassador**, **Lead Organizer — PromptWars2026 Hackathon**, **Build with AI Workshop Organizer**, **VAC Student Coordinator**, **500+ LeetCode Problems Solved**, and **600+ HackerRank DSA Problems Solved using Java**.
8. **Technical Capabilities (`Skills.jsx`)** — Ruled two-column capability table spanning Programming Languages, Frontend Engineering, Backend Engineering, AI/ML, Generative AI & Agentic Systems, Databases, and Developer Tools.
9. **Education & Certifications (`Education.jsx`)** — B.Tech CSE at **Integral University Lucknow** (`2024 – 2028`, `CGPA: 8.3 / 10`), coursework, and interactive certification detail modals.
10. **Open Source & Contact (`GitHubActivity.jsx`, `Contact.jsx`, `Footer.jsx`)** — Public GitHub repository grid, copy-to-clipboard email, validated contact form with `mailto:` dispatch, and minimal footer.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + Vite 8 |
| **Styling** | Tailwind CSS v4 + CSS Custom Properties |
| **Animations** | Framer Motion 12 |
| **Icons** | Lucide React + Custom Brand SVGs |
| **Utilities** | `clsx`, `tailwind-merge` |
| **Linting** | ESLint 9 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── assets/
│   │   └── Mohammed Arqam Nadeem Main Resume.pdf
│   ├── brand-mark.svg
│   ├── favicon.svg
│   ├── icons.svg
│   └── profile.jpg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── GitHubActivity.jsx
│   │   ├── Hero.jsx
│   │   ├── Internship.jsx
│   │   ├── Journey.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── Section.jsx
│   │   ├── Skills.jsx
│   │   └── icons.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── lib/
│   │   └── utils.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
git clone https://github.com/arqamnextgen-ai/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Bundle the production application into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

---

## Customization

- **Portfolio Content**: Update personal info, projects, experience, achievements, skills, education, and certifications in [`src/data/portfolioData.js`](src/data/portfolioData.js).
- **Resume PDF**: Replace `public/assets/Mohammed Arqam Nadeem Main Resume.pdf` and update `resumeFilePath` / `resumeDownloadName` in `src/data/portfolioData.js` if you rename the file.
- **Profile Photo**: Replace `public/profile.jpg`.
- **Theme Tokens**: Adjust light and dark palette variables inside [`src/index.css`](src/index.css) and [`tailwind.config.js`](tailwind.config.js).

---

## Contact

- **Name:** Mohammed Arqam Nadeem
- **Email:** iamarqamcse2024@gmail.com
- **GitHub:** [github.com/arqamnextgen-ai](https://github.com/arqamnextgen-ai)
- **LinkedIn:** [linkedin.com/in/mohammed-arqam-nadeem-16a500324](https://www.linkedin.com/in/mohammed-arqam-nadeem-16a500324/)
- **Live At:** https://portfolio-lyart-three-75.vercel.app/
