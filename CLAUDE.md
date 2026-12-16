# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page bilingual (German/English) portfolio site for codecs8, built with Vite + React 18 + TypeScript + Tailwind, deployed on Vercel. The only backend is one Vercel serverless function that sends contact-form emails via Resend.

## Commands

```
npm run dev          # Vite dev server (frontend only — /api is NOT served)
npm run build        # production build
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit -p tsconfig.app.json
npm test             # Vitest, single run (jsdom)
npm run test:ui      # Vitest watch mode
npx vitest run src/lib/utils.test.ts      # single test file
npx vitest run -t "validates correct"     # tests matching a name
```

Tests only match `src/**/*.{test,spec}.{ts,tsx}`. To exercise `/api/contact` locally you need `vercel dev` and `RESEND_API_KEY` set (see `.env.example`); `npm run dev` alone will 404 the contact form.

## Architecture

**Content lives in data files, not components.** All page text and project/service entries are in `src/constants/data.ts` (English) and `src/constants/data.de.ts` (German). The two files must export the same set of names with the same shapes (types in `src/types/index.ts`). Language-independent values (contact email, author, social links, technology list) live in `src/constants/shared.ts` and are re-exported from both data files.

**Localization flow:** `LanguageContext` holds `'de' | 'en'` (defaults to German unless the user explicitly picked a language — tracked via the `languageSetByUser` localStorage flag) → `useLocalizedData()` picks the matching data module and returns everything components need. Components should read content through `useLocalizedData()` rather than importing a data file directly.

**Adding/editing a project:** add the entry to `PROJECTS` in *both* data files using the same stable `id`. Screenshots under `public/` are keyed by that `id` in `src/constants/projectImages.ts` (`PROJECT_IMAGES`), which `useLocalizedData` merges in as `images`; the single `image` field on the project itself is the card's primary image.

**Page structure:** `main.tsx` wraps `App` in `ErrorBoundary` → `LanguageProvider`. `App.tsx` renders the sections in order (Hero, Projects, Contact) under `components/sections/`. Navigation is anchor-based: `NAV_ITEMS` ids must match the `<section id>` of each section, used by `utils/navigation.ts` (`scrollToSection`). `useScrollTracking` (active-section highlighting) has its own hardcoded list `['home', 'projects', 'contact']`. Adding or renaming a section means updating the section, both data files' `NAV_ITEMS`, and that hook.

**Build-time pre-rendering (SEO):** `npm run build` runs a normal client build, then an SSR build of `src/entry-server.tsx` into `dist-ssr/`, then `scripts/prerender.mjs`, which writes the rendered HTML into `dist/index.html`'s `<div id="root">` and deletes `dist-ssr/`. `main.tsx` hydrates when the root already has content (production) and renders from scratch otherwise (`npm run dev`). Both entries render the shared `src/Root.tsx`. Consequences: components must not touch `window`/`document`/`localStorage` during render (only in effects), and the first client render must match the server one. That is why `LanguageContext` always starts as `'de'` and applies the saved language in an effect.

**SEO metadata** is static in `index.html` (description, Open Graph, canonical, JSON-LD structured data) plus `public/robots.txt` and `public/sitemap.xml`. The legal pages `public/impressum/index.html` and `public/datenschutz/index.html` are plain static HTML (styled by `public/legal.css`), outside React, linked from `Footer.tsx`.

**Contact form:** `ContactForm.tsx` POSTs `{ name, email, message }` to `/api/contact` → `api/contact.ts` (Vercel function) validates, HTML-escapes input, and sends via Resend. It imports `isValidEmail` from `src/lib/validation.ts` (with a `.js` extension, required for the serverless ESM build) — that validator is shared between client and server.

**Styling:** Tailwind with shadcn-style setup (`components.json`, `cn()` in `src/lib/utils.ts`, `@/` alias → `src/`). Dark theme only; global background gradients are in `App.tsx`.
