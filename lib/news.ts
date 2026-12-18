import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const NEWS_DIR = path.join(process.cwd(), "content", "news");

/**
 * News pages only show bracketed placeholders until the client sends story
 * text, so they are noindex and left out of the sitemap.
 * TODO(client): set to true once real news content is in place.
 */
export const NEWS_INDEXABLE = false;

/** Front matter for content/news/*.mdx (BUILD_BRIEF.md section 12). */
const frontMatterSchema = z.object({
  title: z.string().min(1),
  /** Part of the title shown in bold (the design's "light + bold" pairing). */
  titleEmphasis: z.string().optional(),
  event: z.string().min(1),
  location: z.string().min(1),
  image: z.string().startsWith("/images/"),
  imageAlt: z.string().min(1),
  /** Object position for the card image, as in the design. */
  imagePosition: z.string().optional(),
  /** Short card text. Bracketed placeholder until the client supplies real text. */
  excerpt: z.string().min(1),
  featured: z.boolean(),
  draft: z.boolean(),
  /** Display order on the home page and the news list (lowest first). */
  order: z.number().int(),
  titleKm: z.string().min(1).optional(),
  titleEmphasisKm: z.string().optional(),
  eventKm: z.string().min(1).optional(),
  locationKm: z.string().min(1).optional(),
  imageAltKm: z.string().min(1).optional(),
  excerptKm: z.string().min(1).optional(),
  bodyKm: z.string().min(1).optional(),
});

export type NewsPost = z.infer<typeof frontMatterSchema> & {
  slug: string;
  body: string;
};

function readPost(file: string): NewsPost {
  const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const result = frontMatterSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid front matter in content/news/${file}: ${result.error.message}`);
  }
  return { ...result.data, slug: file.replace(/\.mdx$/, ""), body: content };
}

function localizePost(post: NewsPost, locale?: string): NewsPost {
  if (locale !== "km") return post;
  return {
    ...post,
    title: post.titleKm ?? post.title,
    titleEmphasis: post.titleKm ? post.titleEmphasisKm : post.titleEmphasis,
    event: post.eventKm ?? post.event,
    location: post.locationKm ?? post.location,
    imageAlt: post.imageAltKm ?? post.imageAlt,
    excerpt: post.excerptKm ?? post.excerpt,
    body: post.bodyKm ?? post.body,
  };
}

/** All published posts, featured first, then by `order`. */
export function getAllNews(locale?: string): NewsPost[] {
  return fs
    .readdirSync(NEWS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map(readPost)
    .filter((post) => !post.draft)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order)
    .map((post) => localizePost(post, locale));
}

export function getNews(slug: string, locale?: string): NewsPost | undefined {
  return getAllNews(locale).find((post) => post.slug === slug);
}

/** Splits a title into [before, emphasis, after] for the bold phrase. */
export function splitTitle(post: Pick<NewsPost, "title" | "titleEmphasis">) {
  const { title, titleEmphasis } = post;
  const at = titleEmphasis ? title.lastIndexOf(titleEmphasis) : -1;
  if (!titleEmphasis || at < 0) return [title, "", ""] as const;
  return [title.slice(0, at), titleEmphasis, title.slice(at + titleEmphasis.length)] as const;
}
