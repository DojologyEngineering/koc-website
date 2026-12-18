import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/lib/locale";
import { getAllNews, getNews, NEWS_INDEXABLE } from "@/lib/news";
import { SITE_URL } from "@/lib/site";
import { jsonLdScript } from "@/lib/jsonld";
import { Container } from "@/components/ui/Container";
import { NewsTitle } from "@/components/sections/News";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllNews().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getNews(slug, locale);
  if (!post) return {};
  const siteName = locale === "km" ? "សហករណ៍ខ្មែរអ័រហ្គានិក" : "Khmer Organic Cooperative";
  return {
    title: `${post.title} | ${siteName}`,
    description: `${post.event} · ${post.location}`,
    alternates: {
      canonical: `/${locale}/news/${slug}`,
      languages: {
        en: `/en/news/${slug}`,
        km: `/km/news/${slug}`,
        "x-default": `/en/news/${slug}`,
      },
    },
    openGraph: { title: post.title, images: [post.image] },
    robots: { index: NEWS_INDEXABLE, follow: true },
  };
}

export default async function NewsStoryPage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const post = getNews(slug, locale);
  if (!post) notFound();
  const t = await getTranslations("news");

  // Only fields that exist: no invented dates or authors.
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    image: [`${SITE_URL}${post.image}`],
    inLanguage: locale,
    mainEntityOfPage: `${SITE_URL}/${locale}/news/${post.slug}`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <article className="bg-cream pt-12 pb-[72px] md:pt-16 md:pb-24 lg:pt-20 lg:pb-[120px]">
      <Container>
        <div className="max-w-[780px]">
          {/* Back to the News section of the home page ("All news" is hidden for now). */}
          <Link
            href={{ pathname: "/", hash: "news" }}
            className="link-grow relative text-sm font-semibold text-green-700 before:absolute before:inset-x-0 before:-inset-y-[13px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700"
          >
            <span aria-hidden="true">←</span> {t("backToHome")}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[13px]">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-green-700 uppercase">
              {t("tag")}
            </span>
            <span className="text-label">
              {post.event} · {post.location}
            </span>
          </div>
          <h1 className="mt-4 text-h2 leading-[1.08] font-light tracking-h2 lg:leading-[1.02]">
            <NewsTitle post={post} />
          </h1>

          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded">
            {/* TODO(client): send original high-resolution photo (about 512px; the web copy is
                enlarged 2x, lightly sharpened and served at quality 90). */}
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              preload
              // WebP at quality 90, sized for the screen (visually the same as the file, see README).
              quality={90}
              sizes="(min-width: 920px) 780px, calc(100vw - 40px)"
              style={{ objectPosition: post.imagePosition }}
              className="object-cover"
            />
          </div>

          {/* TODO(client): story text. The body shows the bracketed placeholder until then. */}
          <div className="mt-10 max-w-[640px] text-[17px] text-label [&_p]:mt-4">
            <MDXRemote source={post.body} />
          </div>
        </div>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(articleJsonLd) }}
      />
    </article>
  );
}
