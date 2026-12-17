import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllNews, NEWS_INDEXABLE } from "@/lib/news";
import { SITE_URL } from "@/lib/site";

function entry(path: string, priority: number): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}/en${path}`,
    changeFrequency: "monthly",
    priority,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
      ),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [entry("", 1)];
  // News is left out while it only holds placeholders (see NEWS_INDEXABLE).
  if (NEWS_INDEXABLE) {
    pages.push(entry("/news", 0.6));
    for (const post of getAllNews()) pages.push(entry(`/news/${post.slug}`, 0.5));
  }
  // One entry per locale, each listing its alternates.
  return pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      ...page,
      url: page.url.replace(`${SITE_URL}/en`, `${SITE_URL}/${locale}`),
    })),
  );
}
