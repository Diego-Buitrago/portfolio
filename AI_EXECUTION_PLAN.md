# AI Execution Plan — Personal Portfolio (Next.js + Vercel)

## Project Overview

Build a personal portfolio web application for **Diego Buitrago**, Full Stack Developer.
The site must serve two purposes:

1. Job search (recruiters, companies)
2. Freelance services (clients, leads)

Tech stack:

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Deployed on Vercel

The project must be production-ready, SEO-friendly, and easy to extend.

---

## High-Level Goals

- Showcase professional experience and projects
- Clearly present freelance services
- Provide multiple contact channels (WhatsApp, Email, LinkedIn)
- Include downloadable and embeddable CV
- Demonstrate clean architecture and modern frontend practices

---

## Constraints & Principles

- Use **Next.js App Router**
- Prefer static rendering where possible
- Keep UI clean, minimal, and professional
- No unnecessary dependencies
- Code must be readable and maintainable
- Spanish language for content (UI text)
- Dark theme by default

---

## Phase 1 — Project Initialization

### Tasks

1. Create a new Next.js app with:
   - TypeScript
   - Tailwind CSS
   - ESLint
   - App Router
2. Configure import alias `@/*`
3. Verify the project runs locally (`npm run dev`)

### Acceptance Criteria

- App runs without errors
- Tailwind styles are applied correctly
- File structure matches Next.js best practices

---

## Phase 2 — Core Structure & Layout

### Tasks

1. Implement global layout:
   - `<Navbar />`
   - `<Footer />`
   - `<main />` content area
2. Configure global metadata (SEO):
   - Title
   - Description
   - OpenGraph
   - Twitter cards
3. Set language to Spanish (`lang="es"`)

### Acceptance Criteria

- Navbar and Footer visible on all pages
- Metadata visible in page source
- No layout shift or hydration issues

---

## Phase 3 — Design System & Components

### Components to Implement

- Container
- SectionTitle
- ProjectCard
- ServiceCard
- CTA (Call To Action)

### Rules

- Components must be reusable
- No inline styles
- Use Tailwind utility classes
- Follow consistent spacing and typography

### Acceptance Criteria

- Components render correctly
- No duplicated logic
- Easy to extend with new data

---

## Phase 4 — Content Data Layer

### Tasks

1. Create a data layer using static TypeScript objects:
   - `services`
   - `projects`
2. Separate content from presentation logic

### Acceptance Criteria

- UI renders based on data objects
- No hardcoded project/service content inside components

---

## Phase 5 — Pages Implementation

### Pages Required

1. `/` — Home
2. `/projects` — Portfolio
3. `/services` — Freelance services
4. `/cv` — Resume
5. `/contact` — Contact methods

### Page Responsibilities

- Home: Value proposition + CTAs
- Projects: Case summaries and tech stack
- Services: Clear offerings and benefits
- CV: PDF embed + download
- Contact: Fast conversion to WhatsApp / Email / LinkedIn

### Acceptance Criteria

- All routes work correctly
- Navigation is consistent
- No broken links

---

## Phase 6 — CV Integration

### Tasks

1. Place CV file at `/public/cv.pdf`
2. Embed CV using `<iframe>`
3. Add download and external view buttons

### Acceptance Criteria

- CV loads correctly
- Download works in all browsers
- No security or CORS issues

---

## Phase 7 — SEO & Performance

### Tasks

1. Ensure proper semantic HTML
2. Use heading hierarchy correctly
3. Optimize metadata per page if needed
4. Avoid unnecessary client-side rendering

### Acceptance Criteria

- Lighthouse score > 85 (Performance / SEO)
- Correct page titles per route

---

## Phase 8 — Deployment (Vercel)

### Tasks

1. Initialize Git repository
2. Push project to GitHub
3. Import repository into Vercel
4. Configure production deployment

### Acceptance Criteria

- Production URL is live
- Automatic deploys on push to main branch
- No build-time or runtime errors

---

## Phase 9 — Post-MVP Enhancements (Optional)

### Possible Extensions

- Contact form with email provider (Resend / EmailJS)
- Blog section (`/blog`)
- Project detail pages (`/projects/[slug]`)
- Analytics (Vercel Analytics / Plausible)
- i18n (EN / ES)

---

## Definition of Done

The project is considered complete when:

- It is live on Vercel
- All pages are accessible
- Content reflects professional profile
- The site can be shared with recruiters and clients
- Codebase is clean and documented

---

## Notes for AI Agent

- Prefer clarity over cleverness
- Do not invent experience or data
- Ask for clarification only if strictly necessary
- Follow the plan sequentially unless explicitly told otherwise
