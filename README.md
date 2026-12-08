# Soren Vale — Design Engineer Portfolio

A dark, typography-led portfolio built with Next.js App Router, TypeScript, Tailwind CSS 4, GSAP, and Keystatic. Every piece of copy and every project comes from the local CMS — no portfolio data is hard-coded.

## Run it

```bash
npm install
npm run dev
```

- Site: http://localhost:3000
- Content studio: http://localhost:3000/keystatic

## Edit content

Open `/keystatic` while the dev server is running.

- **Personal info** — name, role, headline, bio, location, email, availability, socials, skills, resume entries and PDF. Saved to `content/personal-info/index.json`.
- **Projects** — title, description, tech stack, thumbnail, live URL, GitHub URL, year, sort order. Saved to `content/projects/*.json`; uploaded images go to `public/images/projects/`.

Because content is read from the filesystem at build time, redeploy after editing content in production. To edit on a deployed site, connect the project to Keystatic Cloud — see [Live CMS in production](#live-cms-in-production).

## Structure

```
app/
  page.tsx                    # Server component: reads Keystatic, composes sections
  layout.tsx                  # Fonts + CMS-driven metadata
  keystatic/                  # Keystatic admin UI
  api/keystatic/[...params]/  # Keystatic API route
components/
  animations/Loader.tsx       # GSAP entrance loader, dispatches portfolio:ready
  animations/Magnetic.tsx     # Magnetic CTA wrapper using gsap.quickTo
  animations/Reveal.tsx       # ScrollTrigger fade-up / stagger wrapper
  Hero.tsx                    # Intro timeline + parallax ScrollTriggers
  ProjectCarousel.tsx         # Draggable + InertiaPlugin carousel
  Bento.tsx                   # About / skills bento grid
  Marquee.tsx                 # GSAP infinite skills marquee
keystatic.config.ts           # CMS schema (singleton + collection)
lib/content.ts                # Keystatic reader data layer
```

## Checks

```bash
npm run typecheck
npm run build
```

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to your production origin so canonical metadata resolves correctly.

Keystatic's API route requires a Node.js runtime. Vercel works out of the box in local mode, but the deployed filesystem is read-only.

### Live CMS in production

In production the studio switches from local storage to Keystatic Cloud when `NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT` is set, so `/keystatic` is editable on the live site. Without it, production falls back to local storage (read-only).

1. Create a project at [keystatic.cloud](https://keystatic.cloud) and connect it to this repository.
2. Add `NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT` with the `team/project` value shown in the project settings to your host's environment variables.
3. Redeploy, then open `/keystatic` on the production domain and sign in with GitHub.

Saving an entry commits the content and any uploaded images to the repository, which triggers a new deployment — the site shows the change once that build finishes. Local development still writes straight to `content/`.
