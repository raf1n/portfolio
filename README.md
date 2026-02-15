# Portfolio Website — Rahim Uddin Rafin

A modern, responsive portfolio website built with **Next.js**, **React**, and **Tailwind CSS**. Features smooth animations, dark/light theme support, and a clean single-page layout.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI + shadcn/ui
- **Animations:** Framer Motion
- **Fonts:** Inter, Space Grotesk, JetBrains Mono

## Sections

- Hero
- About
- Experience
- Skills
- Projects
- Education
- Contact

## Getting Started

### Prerequisites

- Node.js 18+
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

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
app/             # Next.js App Router pages & layout
components/
  sections/      # Page sections (hero, about, experience, etc.)
  ui/            # Reusable UI components (shadcn/ui)
hooks/           # Custom React hooks
lib/             # Utility functions
public/          # Static assets
```

## License

MIT
