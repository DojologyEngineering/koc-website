import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { resolveLocale } from "@/lib/locale";
import { getAllNews, NEWS_INDEXABLE } from "@/lib/news";
import { richTags } from "@/lib/rich";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { NewsCard } from "@/components/sections/News";

export async function generateMetadata({ params }: PageProps<"/[locale]/news">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("newsTitle"),
    description: t("newsDescription"),
    alternates: {
      canonical: `/${locale}/news`,
      languages: { en: "/en/news", km: "/km/news", "x-default": "/en/news" },
    },
    robots: { index: NEWS_INDEXABLE, follow: true },
  };
}

export default async function NewsListPage({ params }: PageProps<"/[locale]/news">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("news");
  const posts = getAllNews(locale);

  return (
    <section className="bg-cream py-[72px] md:py-24 lg:py-[120px]">
      <Container>
        <SectionLabel className="mb-[22px] text-green-600">{t("label")}</SectionLabel>
        <SplitHeading as="h1">{t.rich("title", richTags)}</SplitHeading>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <NewsCard post={post} tag={t("tag")} readStory={t("readStory")} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
