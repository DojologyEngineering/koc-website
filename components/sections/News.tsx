import clsx from "clsx";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllNews, splitTitle, type NewsPost } from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700";

export function NewsTitle({ post }: { post: NewsPost }) {
  const [before, bold, after] = splitTitle(post);
  return (
    <>
      {before}
      {bold && <span className="font-semibold">{bold}</span>}
      {after}
    </>
  );
}

/** News card, shared by the home page and the news list page. */
export function NewsCard({
  post,
  tag,
  readStory,
  headingLevel = "h3",
}: {
  post: NewsPost;
  tag: string;
  readStory: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/news/${post.slug}`} className={clsx("block rounded", focusRing)}>
      <div className="zoom-card relative aspect-[4/3] overflow-hidden rounded">
        {/* TODO(client): send original high-resolution news photos (about 512px). The web copies are
            enlarged 2x and lightly sharpened, and served at quality 90. */}
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          // WebP at quality 90, sized for the screen (visually the same as the file, see README).
          quality={90}
          sizes="(min-width: 1400px) 420px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, calc(100vw - 40px)"
          style={{ objectPosition: post.imagePosition }}
          className="object-cover"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[13px] lg:text-xs">
        <span className="text-[10px] font-semibold tracking-[0.2em] text-green-700 uppercase">
          {tag}
        </span>
        <span className="text-label">
          {post.event} · {post.location}
        </span>
      </div>
      <Heading className="mt-3 text-2xl leading-[1.15] font-light tracking-[-0.02em]">
        <NewsTitle post={post} />
      </Heading>
      {/* TODO(client): news text. Placeholder kept visible, as in the design. */}
      <p className="mt-2.5 text-[15px] text-label">{post.excerpt}</p>
      <span className="link-grow mt-4 inline-block text-sm font-semibold text-green-700">
        {readStory} <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export async function News() {
  const [t, locale] = await Promise.all([getTranslations("news"), getLocale()]);
  const posts = getAllNews(locale).slice(0, 3);

  return (
    <section id="news" className="bg-cream py-[72px] md:py-24 lg:py-[140px]">
      <Container>
        {/* "All news" link removed for now at the client's request. */}
        <div className="mb-10 lg:mb-16">
          <SectionLabel data-reveal="" className="mb-[22px] text-green-600">
            {t("label")}
          </SectionLabel>
          <SplitHeading data-reveal="">{t.rich("title", richTags)}</SplitHeading>
        </div>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug} data-reveal="">
              <NewsCard post={post} tag={t("tag")} readStory={t("readStory")} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
