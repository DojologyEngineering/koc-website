import localFont from "next/font/local";

/**
 * Kantumruy Pro (Khmer subset, SIL OFL, see OFL-KantumruyPro.txt) as a stand-in
 * for the client's Khmer brand font Kbeung Ek, which has no web version.
 * Served from this folder: nothing loads from Google at runtime.
 */
export const kantumruy = localFont({
  src: [
    { path: "./KantumruyPro-Khmer-300.woff2", weight: "300", style: "normal" },
    { path: "./KantumruyPro-Khmer-400.woff2", weight: "400", style: "normal" },
    { path: "./KantumruyPro-Khmer-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-kantumruy",
  display: "swap",
  // The ខ្មែរ language pill is above the fold on every page, so the font is
  // needed on /en too; next/font preloads per route file, not per locale.
  preload: true,
  adjustFontFallback: false,
});

/*
 * LICENSED ENGLISH WEB FONT SLOT
 * English currently uses the system stack 'Helvetica Neue', Helvetica, Arial
 * (see --font-sans in app/globals.css). If the client licenses a web font such
 * as Helvetica Now or Neue Haas Grotesk, add the files here, export it like:
 *
 *   export const brandSans = localFont({
 *     src: [{ path: "./HelveticaNow-Light.woff2", weight: "300" }, ...],
 *     variable: "--font-brand-sans",
 *     display: "swap",
 *   });
 *
 * then add brandSans.variable to <html> in app/[locale]/layout.tsx and put
 * var(--font-brand-sans) first in --font-sans. Never add an unlicensed copy.
 */
