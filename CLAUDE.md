# Khmer Organic Cooperative website

Production website for Khmer Organic Cooperative, built with Next.js (App Router), TypeScript and Tailwind CSS from an approved design.

- Full requirements: `BUILD_BRIEF.md` (read it before any work).
- Design source of truth (desktop): `design/homepage-design.dc.html` (reference only, do not ship its runtime).
- Mobile and tablet behaviour: `BUILD_BRIEF.md` section 6.
- Images: `assets/` (all from the client; never add stock or generated images).

Stack (decided 2026-12-16, supersedes the brief's "Next.js 15"):

- Next.js 16.5.1 (App Router, Turbopack), React 19.3, next-intl 4.17, Tailwind CSS 4.3, TypeScript 5.9. Node 20.9 or newer.
  16.5.1 rather than 16.5.2 because pnpm's minimumReleaseAge policy rejects releases under a day old; move to the newest patch once it passes.
- pnpm only (pnpm 11, `packageManager` in package.json). Never npm or yarn. Build scripts: only `sharp` is allowed in `pnpm-workspace.yaml`.
- `proxy.ts` replaces `middleware.ts` (named export `function proxy`, Node.js runtime only).
- No `next lint`: run ESLint directly (`pnpm lint` = `eslint`, flat config in `eslint.config.mjs`). `next build` does not lint.
- `params` / `searchParams` are Promises everywhere (pages, layouts, generateMetadata, image routes). Use `resolveLocale(params)` from `lib/locale.ts`.
- next/image: `preload` replaces the deprecated `priority`; `images.qualities` is `[75]`.
- Cache Components are off: pages are static via `generateStaticParams` + `setRequestLocale`. next-intl reads the locale with `next/root-params` in `i18n/request.ts`.
- Khmer fallback: `messages/km.json` values starting with `TODO(client)` fall back to English (see `i18n/request.ts`).

Standing rules:

- Client content is verbatim. Never rewrite, shorten or "fix" client copy, including known typos listed in BUILD_BRIEF.md section 13, unless the person explicitly asks.
- Never invent content: no stats, specs, prices, testimonials, news text or certifications.
- Certification badges appear only where the design shows them.
- The logo appears only on dark backgrounds.
- Build mobile-first; every section must work from 320px up with no horizontal scroll and 44px touch targets.
- Khmer language code is `km`. Do not machine-translate client content into Khmer.
- No em dashes in UI copy you write.
- Ask before changing copy, colours, section order or badge placement.
- Respect `prefers-reduced-motion`; keep client components and JS to what interaction needs.
