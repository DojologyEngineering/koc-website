import { SITE_URL, SOCIAL } from "./site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Khmer Organic Cooperative Co., Ltd",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logos/koc-logo-white.png`,
    email: "export@khmer-organic.com",
    telephone: "+855 12 599 754",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 206, Str. 63, Sangkat BKK1",
      addressLocality: "Phnom Penh",
      postalCode: "12110",
      addressCountry: "KH",
    },
    sameAs: [SOCIAL.facebook, SOCIAL.linkedin, SOCIAL.instagram],
  };
}

export function websiteJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Khmer Organic Cooperative",
    url: `${SITE_URL}/${locale}`,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
