# Portfolio Website — Rahim Uddin Rafin

A modern, responsive portfolio website built with **Next.js**, **React**, and **Tailwind CSS**. Supports dark and light themes, and has a case study for each main project.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI + shadcn/ui
- **Validation:** Zod
- **Tests:** Vitest
- **Fonts:** IBM Plex Sans, IBM Plex Mono

## Sections

- Hero
- About
- Experience
- Skills
- Projects
- Education
- Contact

## Work

`/work` lists every project, and `/work/<slug>` shows its case study. Each project is one JSON file in `content/projects`. The build fails, naming the file, if a project file is not valid. Set `"draft": true` in a file to hide that project from the site.

## Getting Started

### Prerequisites

- Node.js 22.12+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/raf1n/portfolio-website.git
cd portfolio-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Tests

```bash
npm test
```

### Production Build

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to use a custom address in the sitemap and structured data. On Vercel, the production address is used by default.

## Project Structure

```
app/             # Next.js App Router pages & layout
components/
  sections/      # Page sections (hero, about, experience, etc.)
  work/          # Work list and case studies
  ui/            # Reusable UI components (shadcn/ui)
content/         # Project files (JSON)
hooks/           # Custom React hooks
lib/             # Utility functions
public/          # Static assets
```

## License

MIT
