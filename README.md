# Khmer Organic Cooperative website

The public website for Khmer Organic Cooperative, in English (`/en`) and Khmer (`/km`).

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and next-intl. The project brief is `BUILD_BRIEF.md`. The approved design is `design/homepage-design.dc.html`; it is for reference only and is not shipped.

## Run it

You need Node.js 20.9 or newer and pnpm 11. Use pnpm only: no npm or yarn. The version is pinned in `package.json` (`packageManager`), so `corepack enable` sets it up.

```bash
pnpm install
cp .env.example .env.local   # then fill in the values, see below
pnpm dev                     # http://localhost:3000 (redirects to /en)
```

| Command | What it does |
|---|---|
| `pnpm dev` | Development server with Turbopack |
| `pnpm build` | Production build (every page is pre-rendered) |
| `pnpm start` | Serve the production build (`pnpm start -p 3001` for another port) |
| `pnpm lint` | ESLint (Next 16 has no `next lint`) |
| `pnpm typecheck` | TypeScript, no output files |
| `pnpm format` / `pnpm format:check` | Prettier, with Tailwind class sorting |
| `pnpm check` | Typecheck, lint and format check together. Run it before every deploy. |

Only `sharp` may run install scripts (`pnpm-workspace.yaml`, `allowBuilds`). pnpm also refuses package versions published less than a day ago, which is why Next.js is pinned at 16.5.1. Move to the newest 16.5 patch once it is a day old.

## Environment variables

The enquiry form sends each enquiry to Telegram through a bot. Set these in `.env.local` for local work and in the hosting provider's settings for production. Never commit real values.

| Variable | Required | Example |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | Yes | `123456789:AA...` from @BotFather |
| `TELEGRAM_CHAT_ID` | Yes | `-1001234567890` (a group) or `123456789` (a person); separate several chats with commas |

**Setting up the bot:**

1. Copy `.env.example` to `.env.local` and paste the bot token into `TELEGRAM_BOT_TOKEN`.
2. Decide who receives enquiries:
   - **a team group (recommended):** add the bot to the group, then send any message in the group;
   - **one person:** that person opens the bot in Telegram and presses **Start**.
3. Run `pnpm telegram:chat-id`. It lists the chats that messaged the bot; put the right ID in `TELEGRAM_CHAT_ID`.
4. Restart `pnpm dev` (or redeploy) and send a test enquiry from the site.

- **Message:** one message with English labels: who it is from and the products first (so the notification is useful), then Contact, Request and the visitor's message, and which language page it came from. Empty fields are left out. A very long message from the visitor follows in extra messages (Telegram allows 4,096 characters per message). The layout is in `lib/enquiry-telegram.ts`.
- **Replying:** the buyer's work email is in the message; tap it to write back.
- **Missing values:** if either variable is missing, the form shows an error message and logs the reason on the server. Nothing is sent.
- **Several chats:** each chat gets the whole enquiry. The visitor sees success if at least one chat received it; failures are logged.

**Spam and abuse protection:**

- **Honeypot:** a hidden field called `website`. Bots that fill it in get a fake success message.
- **Rate limit:** 5 enquiries per 10 minutes per IP address (`lib/rate-limit.ts`). The limit is kept in memory, so it resets on every deploy and does not work across several server instances. On a serverless or multi-instance host, replace it with a shared store such as Upstash Redis (`@upstash/ratelimit`).

## Where things live

```
app/[locale]/         pages: home, news list, news story, 404, OG image
app/actions/          enquiry server action
components/layout/    Nav, MobileMenu, LanguageSwitch, Footer, Logo
components/sections/  one file per home page section, in page order
components/ui/        Container, SectionLabel, SplitHeading, RevealObserver
content/              products, partners, badges, news (MDX)
messages/             en.json and km.json (all UI text)
lib/                  site constants, news loader, form schema, JSON-LD
i18n/ + proxy.ts      locales and routing (proxy.ts is the Next 16 name for middleware)
app/globals.css       design tokens (@theme): colours, type scale, motion
app/fonts/            Khmer font files and the slot for a licensed English font
public/images/        all client images, unchanged
```

**Text:**

- **Where it lives:** all page text is in `messages/en.json`. Product, partner and badge data is in `content/`.
- **Client copy:** the client's copy is used word for word. Do not edit it without the client's approval.

**Khmer text:**

- **Fallback:** any value in `messages/km.json` that starts with `TODO(client)` falls back to English automatically (`i18n/request.ts`). Missing keys fall back the same way.
- **What is translated so far:** only the Khmer strings that appear in the approved design are filled in: the navigation, the language pill and the hero. Everything else is waiting for a native translation.
- **No machine translation:** never machine-translate.

## Add a news post

1. Put the photo in `public/images/news/`.
2. Create `content/news/<slug>.mdx`. The file name becomes the URL: `/en/news/<slug>` and `/km/news/<slug>`.

   ```mdx
   ---
   title: "Meeting buyers at"        # text before the green part of the headline
   titleEmphasis: "SIAL Paris."      # optional, shown in green
   event: "SIAL Paris"
   location: "Paris, France"
   image: "/images/news/sial-paris.jpg"
   imageAlt: "Describe the photo"
   imagePosition: "center 40%"       # optional, CSS object-position
   excerpt: "One or two sentences for the cards."
   featured: false                   # true = the large card on the home page (use on one post only)
   draft: false                      # true = hidden everywhere
   order: 4                          # lower numbers come first after the featured post
   ---

   The story text, in Markdown.
   ```

3. Run `pnpm build`. The front matter is checked when the site builds (`lib/news.ts`), so a missing or misspelled field stops the build with a clear message.

**Search engines:**

- **Current state:** news pages are `noindex` and left out of the sitemap, because they only hold placeholder text.
- **When real stories are in:** set `NEWS_INDEXABLE = true` in `lib/news.ts`. This makes the news pages indexable and adds them to `sitemap.xml`.

## Product photos

Each product panel shows a photo slider (arrows, a counter, swipe on phones). A product with one photo shows it without arrows.

1. **Originals:** `assets/photos/products/<product>/` (`pepper`, `cashews`, `palm-sugar`, `chili`, `honey`). The number in each file name is the order chosen by the client.
2. **Web copies:** `public/images/photos/products/<product>/`.
   - **Lifestyle photos** (the first photo of each product) are only converted from PNG to JPEG at full size (quality 92, 4:4:4).
   - **Studio packshots** (pepper bags and grinders, cashew bag and jars, palm sugar, honey; originals 4898x6531) are only trimmed of empty backdrop (the top 14% and bottom 6%) and resized to 1500px tall, JPEG quality 92. Nothing is added to the photo.
   - They are portrait and the slider frame is landscape, so each packshot is shown whole (`object-fit: contain`) above the panel's text card. The slide around it continues the photo's own backdrop: the colours of its left and right edges, top to bottom, are in `content/product-backdrops.ts` (the `backdrop` of each `gallery` entry).
   - New or replaced packshot: make the web copy the same way, then sample its edge colours into `content/product-backdrops.ts` (12 stops a side, plus the average of its bottom rows as `floor`).
3. **Code:** in `content/products.ts`, `image` is the first photo and `gallery` lists the rest in order, each with alt text.

## Image quality

Images keep their quality while each visitor downloads only what their screen needs:

- **Photos** go through the Next.js optimiser as **WebP at quality 90**, sized for the screen (`sizes`). AVIF is off: at the same quality it smoothed fine texture in these photos. Measured against the originals at display size, WebP 90 scores 41 to 44 dB PSNR (visually the same), at about half the bytes, and phones get smaller files.
- **Served as is** (`unoptimized`):
  - the hero photo, which is the client's original file (the largest contentful paint, 354 KB);
  - the pepper tasting circles, which are already the size they are shown at;
  - graphics (logo, product badges, certification logos, partner logos, award laurel). These are lossless PNGs resized from `assets/` to about 2x their desktop and 3x their phone display height (badges 100px, certifications 120px, partners and logo 144px tall), so they stay crisp without lossy compression.
- **Web copies** are the original file where no crop is needed, otherwise a crop of the original at JPEG quality 95. Product photos are described under "Product photos".
- Many originals are small or already compressed (social media copies). For sharper photos, ask the client for camera originals (see "Open items").

## Fonts

| Use | Font | Where |
|---|---|---|
| English | `Helvetica Neue`, Helvetica, Arial (system fonts, nothing downloaded) | `--font-sans` in `app/globals.css` |
| Khmer | Kantumruy Pro (SIL Open Font License, served from this site), standing in for the brand font Kbeung Ek, which has no web version | `app/fonts/index.ts` |
| Award laurels | Georgia (system serif), as in the design | `--font-serif` in `app/globals.css` |

**Licensed English web font:**

- **How to add one:** if the client licenses a web font (for example Helvetica Now), follow the comment block in `app/fonts/index.ts`: add the files, export the font, add its variable to `<html>`, and put it first in `--font-sans`.
- **Licence:** never add an unlicensed copy.

**Myanmar MN:** the brand guide also lists Myanmar MN for English body text. The client has not confirmed whether that still applies after the switch to Helvetica, so Helvetica is used everywhere for now.

**Khmer font on English pages:** Kantumruy Pro is preloaded on English pages as well, because the Khmer language pill (ខ្មែរ) is in the navigation on every page.

## Deploying

- **Static pages:** every page is pre-rendered at build time. The server runtime is only used for the enquiry action, the `/` → `/en` redirect and the 404 page.
- **Live address:** `SITE_URL` in `lib/site.ts` (`https://www.khmer-organic.com`) is used for canonical URLs, hreflang, the sitemap, robots.txt, JSON-LD and the share image. Change it if the site goes live on another address.

**Quality checks at hand-over (production build):**

| Check | Result |
|---|---|
| Lighthouse mobile | Performance 91 to 96, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse desktop | Performance 100, Accessibility 97, Best Practices 100, SEO 100 |
| axe | Clean at 375px |
| Layout | No horizontal scroll from 320px up |

The 97 on desktop and the axe findings at 1440px are both the open contrast question on the product tabs below.

## Open items for the client

These need an answer or files from Khmer Organic Cooperative. Each one is also marked `TODO(client)` in the code. Search for that text to find them.

1. **Vision, mission and values:** the Brand Identity PDF has a different version from the briefs. The site uses the export brief's version, as in the design. Which one is current?
2. **English body font:** Helvetica is confirmed for headings. Does Myanmar MN still apply to body text?
3. **Mistakes carried over from the client's files on purpose** (kept word for word until the client approves a change):
   - `FSCC22000` (the standard is FSSC 22000)
   - BIOFACH in `Berlin` (it is held in Nuremberg)
   - `Chamkamon` (usually spelled Chamkarmon)
   - `SIAL 2024/ upcoming 2026` (the 2026 fair has already taken place)
4. **Enquiry recipients:** which Telegram group or people receive enquiries (`TELEGRAM_CHAT_ID`).
5. **Social links:** check the Facebook address. It is spelled `khmerorgnaiccooperative` ("orgnaic"), exactly as given (`lib/site.ts`).
6. **Honey:** the harvesting season and the growing region (`content/products.ts`).
7. **News:** story text and any extra photos for SIAL Paris, ANUGA 2025 and BIOFACH 2024 (`content/news/`). Then set `NEWS_INDEXABLE = true`.
8. **Partner logos:**
   - permission to show them publicly;
   - the name of the round pagoda seal partner (`partner-seal-unidentified.png`, `content/partners.ts`).
9. **Khmer copy:**
   - a native speaker's review of the Khmer UI strings;
   - official Khmer text for everything else (`messages/km.json`);
   - a Khmer version of the share image, which is English on both languages for now.
10. **High-resolution original photos** (these look soft on large screens): the three news photos (about 512px wide; the web copies are enlarged 2x and lightly sharpened as a stopgap).
11. **Fonts:** licensed web fonts for Helvetica and Kbeung Ek, if the client wants the exact brand fonts.
