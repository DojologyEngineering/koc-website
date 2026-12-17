export const SITE_URL = "https://www.khmer-organic.com";

/** Home page anchors used by the nav, mobile menu and footer (BUILD_BRIEF.md section 5). */
export const NAV_ITEMS = [
  { key: "home", hash: "top" },
  { key: "products", hash: "collection" },
  { key: "quality", hash: "quality" },
  { key: "company", hash: "company" },
  { key: "news", hash: "news" },
  { key: "contact", hash: "contact" },
] as const;

export const CONTACT = {
  emails: ["export@khmer-organic.com", "sales@khmer-organic.com", "info@khmer-organic.com"],
  phoneHref: "tel:+85512599754",
} as const;

// Page addresses given by the client on 2026-12-17 (the Facebook address is spelled as given).
export const SOCIAL = {
  facebook: "https://www.facebook.com/khmerorgnaiccooperative/",
  linkedin: "https://www.linkedin.com/company/khmer-organic-cooperative/",
  instagram: "https://www.instagram.com/khmer.organic/",
} as const;
