# Coast Connect Workshop 2026

Official website for the National Workshop on the Coastal Shipping Act, 2025. Organized by Gujarat Maritime University (GMU) and the Directorate General of Shipping (DGS).

**17-18 July 2026 | GMU, Gandhinagar, Gujarat**

## Tech Stack

- Next.js 16 (App Router, static export)
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- Lucide React icons
- Framer Motion (scroll reveals)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```

Static files are output to the `out/` directory.

## Deploy

**Vercel:**
```bash
npx vercel --prod
```

**Netlify:**
```bash
npx netlify deploy --prod --dir=out
```

**GitHub Pages:** push the `out/` directory to a `gh-pages` branch, or use the `peaceiris/actions-gh-pages` GitHub Action.

## Editing Content

All workshop content lives in a single file:

```
src/content/workshop.ts
```

This includes session times, track descriptions, partner names, coordinator contacts, and all statistics. Change a moderator name or session time there -- no need to hunt through JSX.

TypeScript interfaces for all data structures are in `src/types/index.ts`.

## Project Structure

```
src/
  app/
    layout.tsx          Root layout (fonts, meta, header/footer)
    page.tsx            Landing page (all sections)
    globals.css         Design tokens and Tailwind config
    schedule/
      page.tsx          Day 1/Day 2 schedule with tabs
  content/
    workshop.ts         All content as typed constants
  types/
    index.ts            Track, Session, Partner, etc. interfaces
  components/
    layout/
      Header.tsx        Sticky nav with mobile menu
      Footer.tsx        Three-column footer
    sections/
      Hero.tsx          Hero with info card
      Challenges.tsx    6 real challenges grid
      Tracks.tsx        4 track cards with expandable focus areas
      ScheduleView.tsx  Timeline view (used in /schedule)
      Partners.tsx      Lead + partner organizations
      Stakeholders.tsx  8 stakeholder groups grid
      Outcomes.tsx      4 deliverables
      Venue.tsx         Map embed + travel info
      Contact.tsx       Coordinators + contact info
    ui/                 shadcn/ui primitives
    motion.tsx          FadeIn animation wrappers
  lib/
    utils.ts            cn() class merge helper
```
