import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Khmer uses the ISO 639-1 language code "km" (not the country code "kh").
  locales: ["en", "km"],
  defaultLocale: "en",
  localePrefix: "always",
  // The brief asks for "/" to always go to "/en", so no Accept-Language detection.
  localeDetection: false,
  // No hreflang Link header from the proxy: it uses the request host, which
  // breaks canonical checks. hreflang alternates come from generateMetadata.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
