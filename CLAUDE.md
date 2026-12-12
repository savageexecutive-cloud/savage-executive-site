# Savage Executive Site

Next.js 15 marketing site for savageexecutive.com. Rebuilt from Kajabi.

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4
- Deployed on Vercel

## Brand
- Dark theme: `#0a0a0a` bg, `#c9a227` gold accents
- Fonts: Cormorant Garamond (display), Source Sans 3 (body)
- Facts (Steve, 2026-12-01): 12 consecutive years under budget; led $15M+ in property purchases and renovations; also leads a separate $15M primary church campus that predates him ($30M+ in all). Never say he acquired the whole $30M.
- Home page objective: Briefing signups. One primary action.
- **Never publish the turnaround story** (retired by Steve). No prior-condition claims about Rosedale: no crisis, no low reserves, no "$1M in 12 months", no bank balances. Credit the team.
- Voice: Confident, direct, faith-grounded, practitioner not theorist

## Key Pages
- `/` — Home (hero, story, services, stats, CTA)
- `/about` — Bio, convictions, credentials
- `/speaking` — Speaking topics, venues, differentiators
- `/podcast` — YouTube embed + platform links
- `/bootcamp` — The Executive Pastor Bootcamp (the one public offer; private work only by request)
- `/services` — redirects to /bootcamp
- `/workspace` — proxied to a separate private Vercel project (paid curriculum). This repo is PUBLIC: never commit curriculum, workbooks, or access codes here
- `/briefing` — newsletter landing page
- `/executive-partnership` — redirects to /bootcamp
- `/ceo-cashflow` — Course landing + waitlist
- `/ministry` — Consulting inquiry form

## Integrations
- Calendly: Book a free call (all CTAs link externally)
- Stripe: Infrastructure ready, not live yet
- Forms: `/api/contact` and `/api/waitlist` (TODO: wire to email service)
