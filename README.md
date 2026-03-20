# AI Product Manager Portfolio

A futuristic, high-motion personal portfolio for an AI Product Manager & Builder. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Design & Architecture

### Design language
- **Theme:** Dark, futuristic, AI-first. Black/deep blue base with neon cyan and magenta accents.
- **Typography:** Space Grotesk for headings and body; JetBrains Mono for labels and terminal-style elements.
- **Motion:** Framer Motion for scroll-triggered reveals, staggered cards, hover micro-interactions, and a typing-style hero headline. Easing is tuned for a premium feel (no flashy excess).
- **Visual elements:** Subtle glassmorphism, gradient meshes, floating orbs, and a light grid overlay for depth.

### Tech stack
- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS** (custom theme: `void`, `neon-cyan`, `neon-magenta`, `glass`, etc.)
- **Framer Motion** for animations

### Folder structure
```
src/
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx        # Home: Hero + About (more sections to come)
│   └── globals.css     # Tailwind + CSS variables
└── components/
    └── sections/
        ├── HeroSection.tsx   # Full-screen hero, typing headline, CTAs
        └── AboutSection.tsx  # Story-driven “About” with animated cards
```

### Implemented sections

1. **Hero**
   - Full-viewport hero with gradient mesh and floating blurred orbs.
   - Headline with word-by-word “typing” reveal: *“Building AI Products that turn data into decisions”* (“AI” in gradient).
   - Subtext: *“AI Product Manager | Data Science | Cloud | Applied AI”*.
   - CTAs: View My Work, Product Thinking, Contact (anchor links for future sections).
   - Scroll hint and small floating node animation.

2. **About**
   - Story-driven narrative (no resume-style list).
   - Three animated cards (scroll-triggered, staggered): Problem-solving first, Bridging business/data/AI, Systems that scale.
   - Hover states with border glow and accent line.

### Performance
- Fonts loaded via `next/font` (Space Grotesk, JetBrains Mono) with `display: swap`.
- Sections are client components only where motion is needed; layout and page remain server-rendered where possible.
- Animations use CSS transforms and opacity to stay GPU-friendly.

### Deployment (Vercel)
- Connect the repo to Vercel; build command: `pnpm build` (or `npm run build`).
- No env vars required for the current static content.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Next steps (planned sections)
- Product & AI Projects (cards with problem / approach / outcome)
- Product Skills & Tooling (animated clusters or radar)
- Experience (timeline)
- Achievements & Leadership
- AI Product Philosophy
- Contact / CTA
