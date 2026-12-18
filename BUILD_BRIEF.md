# Khmer Organic Cooperative export website: build brief

You are building the production website for **Khmer Organic Cooperative (KOC)**, a Cambodian organic and GI-certified agricultural exporter. The design is final and approved. Your job is to turn it into a fast, accessible, fully mobile-responsive, bilingual (English and Khmer), SEO-ready website with **Next.js and Tailwind CSS** that matches the design closely.

Read this whole brief before writing code. Then read `design/homepage-design.dc.html`, which is the visual and content source of truth for desktop. Section 6 of this brief defines how every section must behave on tablet and mobile.

---

## 1. What is in this folder

| Path | What it is |
|---|---|
| `design/homepage-design.dc.html` | The approved homepage design (desktop, 1440px). It is a "Design Component" file from a design tool, not production code. It uses `<x-dc>`, `<helmet>`, `<sc-for>`, `<sc-if>` and `{{ holes }}` filled from the `renderVals()` script at the bottom. **Read it for layout, styles, copy and data. Do not ship it or copy its runtime.** Repeated content (products, tasting notes, value chain steps, FAQs, timeline, awards, form chips, Khmer UI strings) lives in the `renderVals()` arrays at the bottom of the file. |
| `assets/` | Every image the design uses, already extracted from the client's files and named clearly. See section 8. |
| `source/client-mockup-reference.jpg` | The client's original rough mockup. For context only; the design supersedes it. |
| `source/*.pdf` | **Added by the person setting up the project:** the client's four PDFs (Company Brief EXPORT, Company Brief LOCAL MARKET, Brand Identity, 2026 Product List). Use them only to double-check wording. |

---

## 2. Tech stack

- **Next.js 15, App Router, TypeScript**, React Server Components by default. Use client components (`"use client"`) only where interaction needs them (product tabs, form, mobile menu, language switch, scroll reveals). Pages should be statically generated (`generateStaticParams` for locales and news slugs).
- **Tailwind CSS v4.** Define all design tokens (section 4) in `app/globals.css` with `@theme`, so classes like `bg-green-700`, `text-ink`, `bg-sand`, `font-khmer` exist. Use Tailwind utilities for layout and responsive behaviour. Keep complex keyframes and the few non-utility styles (marquee, scroll-driven reveals, floating labels, `details` marker) in `globals.css`. Use `clsx` (or `tailwind-merge`) for conditional classes.
- **Internationalisation: `next-intl`** with locale-prefixed routes: `/en` and `/km`, with `/` redirecting to `/en` (middleware). Use the language code **`km`** for Khmer (ISO 639-1). Do not use `kh`, which is a country code, not a language code.
- **Images: `next/image`** for every photo and logo, with explicit `width`/`height` or `fill` + `sizes`, AVIF and WebP enabled in `next.config`. Put images under `public/images/` (copy from `/assets`, same folder structure) or import them statically.
- **Fonts: `next/font/local`** for Kantumruy Pro (Khmer). Download the font files from Google Fonts or `@fontsource/kantumruy-pro` into `app/fonts/` so nothing loads from Google at runtime. English uses a system Helvetica stack (section 4).
- **Content:** products and news as typed data/MDX in the repo, so the client can add news posts later without touching components. Use MDX via `@next/mdx` or `next-mdx-remote` with `gray-matter` front matter for news, and a typed `content/products.ts` for products. Validate with `zod`.
- **Enquiry form:** a Next.js **Server Action** (or `app/api/enquiry/route.ts`) that validates with `zod` and sends an email through **Resend** (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` env vars, documented in `.env.example`). Add a honeypot field and basic rate limiting. Do not invent or commit any API key.
  - **Changed on 2026-12-18 at the project owner's request:** enquiries go to a Telegram bot instead of Resend email (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`; see README "Environment variables").
- **Animations:** CSS first (Tailwind + keyframes in `globals.css`), plus a tiny `IntersectionObserver` hook for scroll reveals. Do not add Framer Motion or another animation library unless something genuinely cannot be done in CSS.
- **SEO tooling:** Next.js Metadata API (`generateMetadata`), `app/sitemap.ts`, `app/robots.ts`, `opengraph-image.tsx` (or a static OG image), JSON-LD via a `<script type="application/ld+json">` in the layout.
- **Quality:** ESLint (`next/core-web-vitals`), Prettier with `prettier-plugin-tailwindcss`, `tsc --noEmit` clean.
- **Hosting target:** Vercel.

Suggested structure:

```
app/
  [locale]/
    layout.tsx            html lang, fonts, Nav, Footer, JSON-LD, skip link
    page.tsx              homepage (all sections in order)
    news/page.tsx         news listing
    news/[slug]/page.tsx  news story
    not-found.tsx
  actions/enquiry.ts      server action (Resend)
  sitemap.ts  robots.ts  opengraph-image.tsx  globals.css
  fonts/                  Kantumruy Pro files
components/
  layout/   Nav, MobileMenu, LanguageSwitch, Footer
  sections/ Hero, RegionMarquee, ProductExplorer, PepperTasting, ValueChain,
            Guarantee, Statement, Company, Story, Partners, News, Enquiry
  ui/       SectionLabel, SplitHeading, Badge, Button, Reveal
content/
  products.ts             5 products, verbatim copy + badges
  news/*.mdx              sial-paris, anuga-2025, biofach-2024
messages/   en.json, km.json   (UI strings for next-intl)
public/images/  photos/ logos/ certifications/ badges/ awards/ partners/
middleware.ts   next.config.ts   .env.example   README.md
```

---

## 3. Non-negotiable content rules

The client was explicit about these. Follow them exactly.

1. **All client content is verbatim.** Copy every sentence, label, award name, product description, address, email and number from the design file exactly as written, including the client's own spelling and grammar. Do not rewrite, shorten, "improve" or merge sentences. The text in the design was checked word for word against the client's PDFs.
2. **Known errors in the client's files are kept on purpose** until the client confirms changes (see section 13). Do not silently fix: `FSCC22000`, `BIOFACH 2024 · Berlin, Germany`, `Chamkamon`, `SIAL 2024/ upcoming 2026`.
3. **Do not invent content.** No made-up stats, testimonials, news stories, product specs, prices, MOQ, shelf life or certifications. Where the design shows a placeholder in square brackets (the news stories), keep the placeholder visible and mark it with a `TODO(client)` comment.
4. **Certification badges are per product and must match the design exactly** (section 7). Never show a badge on a product the design does not show it on.
5. **Logo only on dark backgrounds.** The brand guide says: "The logo should be used on a dark-coloured background... Avoid using the logo on a light colored background." The white logo appears only on the dark green nav, mobile menu and footer.
6. **No em dashes in any UI copy you write yourself** (aria labels, alt text, meta descriptions). Use commas, colons or full stops.
7. **On mobile, nothing is removed.** Every piece of content shown on desktop must also be available on mobile (layout changes only), unless section 6 says otherwise.

---

## 4. Design tokens (put these in Tailwind `@theme`)

### Colours

Brand palette (from the Brand Identity PDF):

| Token | Hex | Use |
|---|---|---|
| `green-700` | `#035C29` | Primary dark green: hero, story section, footer, buttons, links, certification card |
| `green-600` | `#037735` | Labels, accents, footer wordmark |
| `green-400` | `#60A62C` | Small leaf icons, marquee separators |
| `yellow` | `#FBEB2A` | Primary CTA, active language pill, labels on dark green |
| `brown` | `#997C60` | Khmer product names, honey placeholder panel |
| `ink` | `#2E2623` | Body text, pepper tasting section background |

Supporting neutrals (chosen to sit with the brand palette; not in the brand guide):

| Token | Hex | Use |
|---|---|---|
| `cream` | `#F4F0E8` | Main light background (`.pp` class in the design) |
| `sand` | `#EAE3D6` | Alternate light background (products, guarantee, partners, contact) |
| `card` | `#FBF8F2` | Product card, form card, partner logo tiles |
| `line` | `#C9BEAD` | Dividers, tab borders, value pills |
| `line-input` | `#BDB2A3` | Form underlines |
| `muted` | `#5A4E45` | Secondary body text |
| `label` | `#6B5F55` | Small labels on light backgrounds |
| `inactive` | `#8A7E71` | Inactive product tabs |
| `gold` | `#E2BD5A` | Award years inside the laurels |
| Nav background | `rgba(3,72,33,.86)` + `backdrop-blur-[14px]` | Sticky nav (add `-webkit-backdrop-filter` for iOS Safari) |

Check every text colour pair against WCAG 2.2 AA (4.5:1 for normal text, 3:1 for 24px+). The small `label` and `inactive` greys on `sand` are near the limit: test them and darken slightly if they fail. Do not change the brand colours.

### Typography

- **English: Helvetica.** The client moved from Futura to Helvetica. Stack: `'Helvetica Neue', Helvetica, Arial, sans-serif` (Tailwind `font-sans`). Helvetica is a licensed font: on Windows and Android this falls back to Arial. Leave a clearly marked spot to plug in a licensed web font (for example Helvetica Now or Neue Haas Grotesk) via `next/font/local` if the client buys one. Do not load an unlicensed copy.
- **Khmer: Kantumruy Pro** (`next/font/local`, weights 300/400/600, Tailwind `font-khmer`) as a stand-in for the client's Khmer brand font **Kbeung Ek**, which has no web version. Khmer text needs `line-height` of at least 1.4; never apply negative letter-spacing to Khmer.
- The brand guide also lists **Myanmar MN** for English body text. The client has not confirmed whether that changed with the Helvetica switch. Use Helvetica everywhere for now and note it in the README.

Type scale (desktop value → mobile value at 360 to 390px):

| Role | Desktop | Mobile | Weight | Line height | Letter spacing |
|---|---|---|---|---|---|
| H1 (hero) | 96px (`clamp(44px, 6.4vw, 96px)`) | 44px | 300, one word at 600 | 0.98 (mobile 1.02) | -0.045em |
| H2 (section) | 60px (`clamp(32px, 4.2vw, 60px)`) | 32px | 300, key phrase at 600 | 1.02 (mobile 1.08) | -0.04em |
| Large statement | 56px (`clamp(26px, 3.9vw, 56px)`) | 26px | 300 | 1.18 | -0.03em |
| Product card title | 32px | 24px | 300 | 1.12 | -0.03em |
| Section label ("eyebrow") | 11px uppercase | 11px | 600 | n/a | 0.2em |
| Body | 15 to 18px | 15 to 16px (never below 15px for paragraphs) | 400 | 1.55 | normal |
| Small print | 13 to 14px | 13px minimum | 400 | 1.5 | normal |

Headings use the "light + bold" pairing: most of the heading is weight 300 and one key phrase is weight 600, wrapped in a `<span>`. Keep that pattern exactly as the design marks it. Build a `SplitHeading` component for it.

### Layout

- Content container: `max-w-[1320px] mx-auto`, horizontal padding `px-5` (20px) on mobile, `md:px-10`, `xl:px-[72px]`.
- Section vertical padding: desktop 110 to 150px (see each section in the design), tablet about 96px, mobile about 72px.
- Radius: 4px for images and cards (`rounded`), full for pills and buttons (`rounded-full`), 50% for tasting-note circles.

---

## 5. Page structure (homepage)

Build the sections in this exact order. The nav links must scroll to these anchors. Give every anchored section `scroll-margin-top` equal to the sticky nav height (76px desktop, 64px mobile) so headings are not hidden under the nav.

| # | Section | Anchor | Background | Notes |
|---|---|---|---|---|
| 1 | Sticky nav | n/a | translucent dark green | Links: Home, Products, Quality + Traceability, Company, News, Contact. Then EN / ខ្មែរ switch, then yellow "Send an Enquiry" pill. |
| 2 | Hero | `#top` | `green-700` | Label, H1 "Traceable **Cambodian** ingredients for global buyers", intro, two CTAs, small "Specifications · Samples · Packaging · Supply" line, "Scroll to explore" cue. Right side: one square photo of the finished Khmer Organic Cashews jars, with an offset outline square behind it and the rotating yellow seal on its left edge (see 'Hero image') (see 'Hero image'). Bottom row of 4 stats. |
| 3 | Region marquee | n/a | `cream` | Kampot, Kampong Thom, Kampong Speu, Kampong Chhnang, Mondulkiri, Pursat, Tbong Khmum, looping, with leaf separators. |
| 4 | Products ("Our export products") | `#collection` | `sand` | Interactive explorer: 5 tabs (Pepper, Cashews, Palm Sugar, Chili, Honey, each with its Khmer name) and a product panel. See section 7. |
| 5 | Pepper tasting notes | n/a | `ink` | White / Black / Red peppercorns in circles with notes. |
| 6 | Value chain "From origin to buyer." | `#quality` | `cream` | 4 staggered image cards: Sourcing, Processing, Certification & Packaging, Distribution. |
| 7 | Guarantee + certifications + FAQ | `#guarantee` | `sand` | Left: "Quality you can taste, standards you can trust." + green card with the 7 certification marks + "In progress FSCC22000 and ISO22000". Right: 6 FAQ items (first one open). |
| 8 | Full-bleed statement | n/a | photo | "Proudly Cambodian." + "We work with **1000+ farmers and artisans** to bring you organic produce and fine foods." |
| 9 | Company: about, philosophy, vision, mission, values | `#company` | `cream` | |
| 10 | Company: story timeline + awards | `#story` | `green-700` | 4 timeline entries (2014, 2017, 2018, Today) on a line that draws in; 3 gold laurel awards. |
| 11 | Partners "We are their trusted partner" | n/a | `sand` | 12 partner logos in tiles. |
| 12 | News | `#news` | `cream` | One large story (SIAL Paris) + two small (ANUGA, BIOFACH). Placeholders for story text. |
| 13 | Enquiry | `#contact` | `sand` | Left: heading, intro, tall cashew photo. Right: form card. |
| 14 | Footer | n/a | `green-700` | 4 columns: logo + tagline, Explore, Contact details, Follow (with icons). Bottom bar. Giant "khmer organic" wordmark bleeding off the bottom. |

Exactly one `<h1>` on the page (the hero). Each section heading is an `<h2>`; card titles are `<h3>`.

---

### Hero image (one square photo)

Right column of the hero, flex 1.05, `position: relative`, min-height 440px, `display: flex; align-items: center; justify-content: flex-end`. Inside it one square frame: `width: min(100%, 540px)`, `aspect-ratio: 1 / 1`, pushed to the right edge of the grid. It fades up on load (delay .2s). It is a single still photo: no slider, no arrows, no tabs, no captions, no autoplay.

- **Photo:** `cashew-jars-final-product.jpg`, `object-fit: cover`, `object-position: 55% 50%`, `border-radius: 4px`, `overflow: hidden`, background `#037735`. Alt text: "Jars of Khmer Organic Cashews, one open with cashews on a plate". Use `next/image` with `priority`. This is a server component, nothing client side.
- **Outline frame:** a decorative `aria-hidden` square behind the photo, `1px solid rgba(255,255,255,.38)`, `border-radius: 4px`, translated 16px left and 16px down, no fill.
- **Seal:** 112px, centred on the photo's left edge at 12% of its height, `left: calc(-1 * min(60px, 4vw))`. It half overlaps the photo on purpose. Rotates 360 degrees every 32s. Hidden below 900px.
- `cashew-picking-hand.jpg` is a spare photo. Do not use it in the hero.

## 6. Mobile responsive requirements

The design file shows desktop only. The site must be **mobile-first** and work beautifully on phones, because many buyers will first open it from a link on their phone. Use Tailwind's default breakpoints:

| Breakpoint | Width | Target |
|---|---|---|
| base | < 640px | Phones (design for 360 to 430px) |
| `sm` | ≥ 640px | Large phones, small tablets |
| `md` | ≥ 768px | Tablets portrait |
| `lg` | ≥ 1024px | Tablets landscape, small laptops |
| `xl` | ≥ 1280px | Desktop (matches the design from here up) |

General rules:
- **No horizontal scrolling** of the page at any width from 320px up (except deliberate swipe rows described below). Check with `overflow-x` debugging.
- **Touch targets ≥ 44 × 44px** for every link, tab, chip, button and icon.
- **Body text never below 15px** on mobile; inputs at **16px** so iOS Safari does not zoom on focus.
- Use `min-h-[100svh]`-style units (not `100vh`) for anything screen-height, so mobile browser bars do not cut content.
- Respect iPhone safe areas (`env(safe-area-inset-*)`) in the sticky nav, mobile menu and footer.
- Hover effects must not be the only way to see anything; on touch devices, use `@media (hover: hover)` for hover-only styles.
- Images use `sizes` that match the real rendered width at each breakpoint so phones never download desktop-size photos.
- Reduce heavy motion on small screens: keep fades, drop the parallax on the full-bleed photo below `md`.

Section by section:

1. **Nav**
   - Below `lg`: 64px tall, logo 32px high, show only the logo, a compact "Enquire" pill and a **menu button** (hamburger icon, `aria-label="Open menu"`, `aria-expanded`, `aria-controls`).
   - The menu opens a full-screen dark green panel (logo on dark is allowed) with the six links in large type (28px), the EN / ខ្មែរ switch and the yellow "Send an Enquiry" button. Close on link tap, close button, Escape and backdrop; trap focus while open; lock page scroll.
   - From `lg` up: the full desktop nav as in the design.
2. **Hero**
   - Below `lg`: single column. Order: label, H1, intro, CTAs (full width, stacked, 52px tall), the small "Specifications · Samples · Packaging · Supply" line, then the image collage, then the stats.
   - Hero image on mobile: the square photo goes full width of the content area below the text and stays square. The outline square offset (16px) stays inside the 20px page padding (no horizontal scroll at 375px). Hide the seal below 900px.
   - Hide the "Scroll to explore" cue below `lg`.
   - Stats: 2 × 2 grid on mobile, 4 columns from `md`.
3. **Region marquee:** text 28px on mobile (46px desktop), same loop speed in px/s.
4. **Product explorer**
   - Below `lg`: the vertical tab list becomes a **horizontal, swipeable row of pill tabs** above the panel (`overflow-x-auto`, `snap-x`, hidden scrollbar, fade edge on the right). Each pill shows the English name; the Khmer name moves into the panel header. The active pill is green with white text.
   - Panel: image full width (`aspect-[4/3]`), then the card overlapping the image by 48px with 16px side margins and 24px padding. Title 24px. Facts stack one per line. Badges wrap (height about 32px on mobile).
   - The heading, intro text and "Request … Information →" link stay.
   - Swiping the pill row must not change the active tab; tapping does. Keep full keyboard support.
5. **Pepper tasting notes:** circles stack vertically on phones (220px diameter, centred, 48px gap); 3 across from `md` (circles about 200px), full size from `lg`.
6. **Value chain:** 1 column on phones (image `aspect-[4/3]` to save height, no stagger offset), 2 columns from `sm` (stagger on the second column), 4 columns from `lg` as designed.
7. **Guarantee:** stacks: heading, certification card, then FAQ. Certification grid stays 4 columns down to 390px with marks scaled to about 40px tall; 3 columns below 390px. FAQ question text 18px.
8. **Full-bleed statement:** height about 520px on phones (760px desktop), text 28 to 32px, gradient stronger at the bottom for legibility, no parallax below `md`.
9. **Company:** statement 26 to 28px. Philosophy block stacks with the photo first (`aspect-[4/3]`). Vision, mission and values stack in one column; value pills wrap.
10. **Story timeline:** below `md` it becomes a **vertical timeline**: a line on the left with the yellow dots, entries stacked with 32px gaps; the line draws downward on scroll. 2 × 2 grid at `md`, 4 across from `lg`.
    **Awards:** one per row on phones (laurel max 260px wide, centred), 3 across from `md`. Text inside the laurel must stay inside it at every size; scale it with the laurel (container query units or percentage-based font sizes).
11. **Partners:** 2 columns on phones (tile height 88px, logo max height 48px), 3 at `sm`, 4 at `md`, 6 from `lg`.
12. **News:** featured story stacks (image `aspect-[4/3]`, title 26px). The two small stories keep image-left layout with the image at 40% width; below 390px the image goes on top.
13. **Enquiry:** stacks: heading and intro, then the form card, then the photo (`aspect-[16/10]`) so the form comes first. Form fields one column; chips wrap; submit button full width; card padding 24px.
14. **Footer:** 1 column on phones (logo and tagline, then Explore, Contact details, Follow, each with 32px gaps), 2 × 2 grid at `md`, 4 columns from `lg`. Bottom bar stacks and centres on phones. Giant wordmark scales with viewport (`text-[22vw]` on phones) and must never cause horizontal scroll.

## 7. Components and interactions

Keep motion calm and premium. Everything must respect `prefers-reduced-motion: reduce` (disable all animation and transitions; Tailwind `motion-reduce:`).

- **Hero load sequence:** label, H1, intro, CTAs fade up in sequence (about 0.1 to 1.0s delays, 1.2s ease `cubic-bezier(.2,.7,.2,1)`). The photo frame fades up (delay .2s). Seal rotates 360° every 32s.
- **Scroll reveals** (`.rv` in the design): elements fade up 32px as they enter. Use a small `Reveal` client component with `IntersectionObserver` (or CSS `animation-timeline: view()` inside `@supports` with the observer as fallback). Content must be visible if JS fails (render visible on the server; only add the hidden start state after hydration).
- **Marquee:** pure CSS translate loop, 48s, duplicated list, `aria-hidden` on the duplicate. Pause on hover (desktop).
- **Timeline line** draws in on scroll (left to right on desktop, top to bottom on mobile).
- **Full-bleed photo:** gentle parallax (translateY ±7%) on scroll, desktop only, CSS only.
- **Product explorer** (most important interaction, client component):
  - Accessible **tabs** pattern: `role="tablist"`, `role="tab"` with `aria-selected` and `aria-controls`, `role="tabpanel"`. Arrow keys move between tabs, Home/End jump to first/last.
  - Desktop active tab: green text, weight 500; others: `inactive` colour, weight 300; hover nudges text 12px right.
  - Panels cross-fade (opacity 0.8s); the image eases from scale 1.06 to 1 over 1.8s.
  - Panel content per product (data in the design's `renderVals()` → `const P`): name label + Khmer name, tagline (`title`), **one paragraph** (`lead`), a single row of key facts (`facts`: Harvesting season, Growing region), the certification badges (`badges`), and the "Request … Information →" link to `#contact`.
  - Honey has no photo yet: render the brown panel with large Khmer "ទឹកឃ្មុំ" and "Product photo to come" exactly as in the design. Mark `TODO(client): honey photo`.
  - Server-render all five panels in the HTML (hidden except the active one) so the content is indexable.
- **Product badges per product** (match exactly; files in `public/images/badges/on-light/`):
  - Pepper: EU organic, USDA organic, JAS, Cambodia PGI seal, Kampot Pepper GI, Quality Product of Cambodia 100%, HACCP, GMP
  - Cashews: EU, USDA, JAS, 100%, HACCP, GMP
  - Palm Sugar: EU, USDA, HACCP, GMP, 100%, Kampong Speu Palm Sugar GI, Cambodia PGI seal
  - Chili: EU, USDA, JAS, 100%, HACCP, GMP
  - Honey: none
- **Certification card** (dark green): 7 marks in this order: EU, USDA, Canada, GMP, Control Union, HACCP, JAS. Files in `public/images/certifications/on-dark/`.
- **FAQ:** native `<details>/<summary>`; the "+" icon rotates 45° when open. First item open by default.
- **Awards:** `laurel.png` as background, year in gold serif (`Georgia, 'Times New Roman', serif`, about 36px desktop) and award name in white serif (about 13px desktop) inside the laurel, as in the design. Award names verbatim.
- **Partner logos:** tiles lift 3px on hover (desktop). Use the company name as alt text.
- **Hover details:** links get an underline that grows from the left; image cards zoom to 1.06 over 1.4s; pills/buttons lift 3px. Wrap these in `@media (hover: hover)`.
- **Enquiry form** (client component + server action):
  - Product-of-interest chips (Pepper, Cashews, Palm Sugar, Chili, Honey) are toggle buttons with `aria-pressed`; submit the selection as a hidden field.
  - Floating labels: label sits in the field, moves up and shrinks when focused or filled (`peer` + `placeholder-shown` in Tailwind).
  - Fields: First name, Last name, Company, Country, Work email (required, type email), Required format, Estimated quantity, Target delivery date, Packaging requirements, Message. Submit: "Request specifications, samples or pricing →".
  - Real `<label>`s, visible focus styles, inline validation (zod, shared client/server), `useFormStatus` pending state, success and error states announced with `aria-live`, honeypot field. Do not promise a response time in the UI.
- **Language switch** (EN / ខ្មែរ pill): links between the same page in `/en` and `/km` using `next-intl` navigation helpers. Active language: yellow pill. `<html lang>` set from the locale.
- **Skip link** to main content as the first focusable element.

---

## 8. Image assets

All files in `/assets` come from the client's own PDFs. Copy them to `public/images/` keeping the folder names. Do not add stock or AI-generated images.

| Folder | Contents |
|---|---|
| `photos/` | Product, farmer and trade-fair photos (JPG) |
| `logos/koc-logo-white.png` | Main logo (transparent PNG, 600 × 179, for dark backgrounds only) |
| `certifications/on-dark/` | Marks for the dark green certification card |
| `badges/on-light/` | Badges for the light product panels |
| `awards/laurel.png` | Gold laurel used for all three awards |
| `partners/` | 12 partner logos, transparent PNG |

Where each photo is used (match the design's `object-position` values):

| Photo | Used in |
|---|---|
| `hero-pepper-harvest-ladder.jpg` | Not used in the current design (spare photo, the brand's pepper-harvest hero image from the earlier version). Do not place it anywhere unless asked. |
| `pepper-hand-picking.jpg` | Pepper product panel |
| `cashew-kernels.jpg` | Cashews panel |
| `cashew-picking-hand.jpg` | Spare photo (a hand picking a cashew apple), not used in the current design |
| `cashew-jars-final-product.jpg` | Hero photo (object-position 55% 50%) |
| `palm-sugar-tapper.jpg` | Palm Sugar panel (object-position center 30%) |
| `chili-dried.jpg` | Chili panel |
| `pepper-white-peppercorns.jpg`, `pepper-black-peppercorns.jpg`, `pepper-red-peppercorns.jpg` | Tasting-note circles |
| `farmers-greenhouse.jpg` | Value chain 01 Sourcing |
| `product-jars-row.jpg` | Value chain 02 Processing |
| `palm-sugar-jars.jpg` | Value chain 03 Certification & Packaging |
| `chili-farmer-basket.jpg` | Value chain 04 Distribution |
| `farmer-cauliflower.jpg` | Full-bleed statement (object-position center 30%) |
| `farmer-greenhouse-smiling.jpg` | Company philosophy |
| `news-sial.jpg`, `news-anuga.jpg`, `news-biofach.jpg` | News cards |
| `cashew-apples-on-tree.jpg` | Enquiry section (4:5 desktop, 16:10 mobile) |

**Product panels (changed on 2026-12-17 at the client's request):** each panel is now a photo slider. Its photos come from `assets/photos/products/<product>/` in the client's numbered order, so the panel rows above (`pepper-hand-picking.jpg`, `cashew-kernels.jpg`, `palm-sugar-tapper.jpg`, `chili-dried.jpg`) no longer apply. See README "Product photos".

**Hero photo (changed on 2026-12-17 at the client's request):** `pepper-gift-basket.jpg` (pepper grinders and bags in a woven basket, object-position 45% 50%) replaces `cashew-jars-final-product.jpg`. Everything else in "Hero image" still applies.

**Enquiry photo (changed on 2026-12-17 at the client's request):** `product-display-basket.jpg` replaces `cashew-apples-on-tree.jpg`. Its web copy drops the bottom rows, which hold a logo stamped on the photo.

**Value chain (changed on 2026-12-17 at the client's request):** 01 `pepper-harvest-vine.jpg`, 02 `pepper-drying-hands.png`, 03 `gift-boxes.jpg`, 04 `shop-cashew-display.jpg` replace the four photos above. The web copies of 01, 03 and 04 drop the bottom rows that hold a "khmer Organic SHOP" watermark.

**Product packshots (changed on 2026-12-18 at the client's request):** the client replaced the packshots in `assets/photos/products/` with full-size studio photos and added three pepper grinders and two more cashew packshots. Sliders: pepper 1, bags 2 to 4, then the black, red and white grinders; cashews 1 to 6; palm sugar and honey unchanged. Packshots are shown whole on their own backdrop (see README "Product photos").

**Unused photos (removed on 2026-12-17):** the photos replaced above, plus `cashew-jars-final-product.jpg` and the three `pepper-grinder-*.jpg`, are no longer in the repo or in `public/`. The table above still lists them as the original plan.

Image handling:
- `next/image` everywhere, with accurate `sizes` per breakpoint. Hero image: `priority`. Everything else lazy-loads.
- Always set width/height or `fill` inside an aspect-ratio box to avoid layout shift.
- Some originals are small (news photos about 512px, `pepper-hand-picking.jpg` 692px wide, `farmers-greenhouse.jpg` 946px). They will look soft on large screens. Add `TODO(client): send original high-resolution photo` comments and list them in the README.
- Alt text: reuse the alt texts already written in the design. Decorative images (laurel background) get `alt=""`.

---

## 9. Bilingual content (English and Khmer)

- English is complete and is the default.
- Khmer: only the **UI strings** below exist so far. They were written for the design and **must be reviewed by a native Khmer speaker** before launch. Put them in `messages/km.json`.
  - Nav: Home ទំព័រដើម, Products ផលិតផល, Quality + Traceability គុណភាព និងការតាមដាន, Company ក្រុមហ៊ុន, News ព័ត៌មាន, Contact ទំនាក់ទំនង, Send an Enquiry ផ្ញើសំណួរ
  - Hero label: កម្ពុជា · គ្រឿងផ្សំកសិកម្ម · នាំចេញ B2B
  - Hero H1: គ្រឿងផ្សំ**កម្ពុជា** ដែលអាចតាមដានប្រភពបាន សម្រាប់អ្នកទិញទូទាំងពិភពលោក
  - Hero intro: សហករណ៍ខ្មែរអ័រហ្គានិក ផ្គត់ផ្គង់ម្រេច គ្រាប់ស្វាយចន្ទី ស្ករត្នោត ម្ទេស និងទឹកឃ្មុំកម្ពុជាប្រកបដោយគុណភាព ដែលប្រមូលពីសហគមន៍កសិករក្នុងស្រុក។
  - CTAs: ស្នើសុំព័ត៌មានផលិតផល, មើលផលិតផល
  - Product names: ម្រេច, គ្រាប់ស្វាយចន្ទី, ស្ករត្នោត, ម្ទេស, ទឹកឃ្មុំ
- All other Khmer body copy must come from the client. Until then, the `/km` page shows the Khmer UI strings with the English body copy as a fallback (configure `next-intl` fallback to `en`), and every untranslated key is listed in `km.json` with a `TODO(client): Khmer translation` note. **Do not machine-translate client content.**
- In Khmer mode the hero H1 uses Kantumruy Pro at a smaller size (`clamp(32px, 4.4vw, 64px)`), line-height 1.4, letter-spacing 0. Apply `font-khmer` to any element whose text is Khmer, in both locales (product Khmer names, the honey panel, the language pill).

---

## 10. SEO

- Use the Metadata API: `generateMetadata` per locale with unique `title` and `description` (under about 155 characters), `alternates.canonical`, and `alternates.languages` for `en`, `km` and `x-default`.
  - Suggested EN title: `Khmer Organic Cooperative | Traceable Cambodian ingredients for global buyers`
  - Suggested EN description (built only from the client's own words): `Khmer Organic Cooperative supplies quality Cambodian pepper, cashews, palm sugar, chili and honey sourced through local farmer communities.`
- Open Graph and Twitter card metadata with a 1200 × 630 image (`opengraph-image.tsx` using the hero final-product photo (`cashew-jars-final-product.jpg`), logo and H1, or a static image), `metadataBase` set to `https://www.khmer-organic.com`.
- JSON-LD in the locale layout:
  - `Organization`: name "Khmer Organic Cooperative Co., Ltd", url `https://www.khmer-organic.com`, logo, email `export@khmer-organic.com`, telephone `+855 12 599 754`, address (No. 206, Str. 63, Sangkat BKK1, Phnom Penh 12110, KH), `sameAs` social URLs once the client confirms them.
  - `WebSite` with `inLanguage` per locale.
  - `NewsArticle` on each news story page (only fields that exist; no invented dates or authors).
  - Do **not** add `Product` rich-result markup with invented prices, offers or reviews.
- `app/sitemap.ts` (all locales, home + news) and `app/robots.ts` pointing to it.
- Semantic HTML: landmarks (`header`, `nav`, `main`, `footer`), one H1, ordered headings, lists for lists, `<address>` for contact details.
- Favicon and app icons (`app/icon.png`, `app/apple-icon.png`) derived from the logo mark on dark green; `themeColor` `#035C29`.
- A friendly `not-found.tsx` in the same style.
- Stable section ids (section 5) so sections can be linked.

---

## 11. Performance and accessibility targets

- Lighthouse **mobile**: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100. Run on the production build (`next build && next start`), not dev.
- LCP < 2.5s on a mid-range phone (throttled 4G), CLS < 0.1, INP < 200ms. Keep client JS minimal: only the interactive components are client components.
- Fonts: load Kantumruy Pro with `display: 'swap'`; preload it on `/km`.
- WCAG 2.2 AA: everything keyboard reachable, visible focus rings (`yellow` on dark, `green-700` on light), touch targets ≥ 44px, no information by colour alone, reduced motion respected, form errors announced.

---

## 12. Content data

`content/products.ts` (all text verbatim from the design):
```ts
type Product = {
  slug: 'pepper' | 'cashews' | 'palm-sugar' | 'chili' | 'honey'
  name: string; nameKm: string; tagline: string; lead: string
  facts: { label: string; value: string }[]
  badges: BadgeKey[]                 // keys mapping to /images/badges/on-light/*
  image?: string; imageAlt?: string; imagePosition?: string
  cta: string                        // e.g. "Request Pepper Information"
}
```

`content/news/*.mdx` front matter:
```yaml
title: string
event: string        # e.g. "SIAL 2024/ upcoming 2026"
location: string     # e.g. "Paris, France"
image: string
imageAlt: string
featured: boolean
draft: boolean
```
Create the three news entries from the design (SIAL featured; ANUGA; BIOFACH). Each story body is `[News story from the Khmer Organic team]` plus `TODO(client)` until the client supplies it. "All news" links to `/[locale]/news`; each card links to `/[locale]/news/[slug]`.

---

## 13. Open items (do not resolve yourself; list them in the README)

1. **Vision, mission and values**: the Brand Identity PDF has a different version from the briefs. The design uses the export brief's version. Client to confirm which is current.
2. **English body font**: Helvetica confirmed for headings; Myanmar MN status unknown.
3. **Errors carried over from the client's files**: `FSCC22000` (the standard is FSSC 22000), BIOFACH in `Berlin` (it is held in Nuremberg), `Chamkamon` (usually Chamkarmon), `SIAL 2024/ upcoming 2026` (the 2026 fair has passed).
4. **Primary email** for the enquiry form: export@ or sales@.
5. **Social links**: exact Facebook and LinkedIn page URLs (the design links to the sites' home pages). Instagram is assumed to be `instagram.com/khmer.organic`.
6. **Honey**: photo, harvesting season and region.
7. **News**: story text and any extra photos for SIAL, ANUGA, BIOFACH.
8. **Partner logos**: permission to show them publicly, and the name of the round pagoda seal (`partner-seal-unidentified.png`).
9. **Khmer copy**: native review of the UI strings and official Khmer body copy.
10. **High-resolution originals** for the small photos listed in section 8.
11. **Fonts**: licensed web fonts for Helvetica and Kbeung Ek, if the client wants exact brand fonts.

---

## 14. How to work

1. Scaffold with `create-next-app` (TypeScript, App Router, Tailwind, ESLint), add `next-intl`, set up tokens in `@theme`, fonts, middleware and locales. Show the folder tree and `globals.css` tokens before going further.
2. Build the locale layout (metadata, JSON-LD, skip link), then Nav (with mobile menu) and Footer.
3. Build sections in page order, **mobile-first**: build each section at 375px first, then add `md`, `lg` and `xl` styles until it matches the design at 1440px. After each section, compare against the design file (spacing, sizes, colours, copy) and against section 6.
4. Wire interactions (product tabs, form + server action, reveals) with server-rendered content and progressive enhancement.
5. Add the news pages, sitemap, robots, OG image, icons and not-found page.
6. Run `tsc --noEmit`, `next lint`, `next build`, then Lighthouse (mobile and desktop) and an accessibility check (for example axe DevTools). Fix issues.
7. Write `README.md`: how to run, environment variables, how to add a news post, where to swap fonts, and every `TODO(client)` and open item from section 13.

Ask before making any change to copy, colours, section order or which badges appear where.

---

## 15. Acceptance checklist

- [ ] Matches the design at 1440px and follows section 6 at every breakpoint from 320px to 1440px, with no horizontal page scroll.
- [ ] Mobile menu works by touch and keyboard, traps focus, locks scroll, closes on Escape.
- [ ] Product tabs work as a swipeable pill row on mobile and a vertical list on desktop, with mouse, touch and keyboard; all panels are in the server HTML.
- [ ] Every client sentence matches the design word for word (spot-check against the PDFs).
- [ ] Badges per product match section 7 exactly; certification card shows all 7 in order.
- [ ] Nav links scroll to the right sections without the sticky nav covering headings.
- [ ] Form validates on client and server, sends via Resend (test key), shows pending, success and error states, has a honeypot, inputs are 16px on mobile.
- [ ] `/en` and `/km` both build, with correct `lang`, `hreflang`, language switch and Khmer font.
- [ ] Sitemap, robots, OG image, icons and JSON-LD present and valid.
- [ ] Lighthouse mobile targets met on the production build; no console errors; reduced motion respected.
- [ ] README lists every `TODO(client)` and open item.
