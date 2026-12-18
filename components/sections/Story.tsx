import clsx from "clsx";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
import laurel from "@/public/images/awards/laurel.png";

type Entry = { year: string; text: string };
type Award = { year: string; title: string };

/**
 * Horizontal segment under each timeline entry. Each one reaches across the
 * grid gap to the next entry; the last in a row stops at its own edge, so each
 * row reads as one line (2 per row at md, 4 at lg).
 */
function segmentWidth(i: number, count: number) {
  const lastInMdRow = i % 2 === 1 || i === count - 1;
  const lastInLgRow = i === count - 1;
  return clsx(
    lastInMdRow ? "md:w-full" : "md:w-[calc(100%+2rem)]",
    lastInLgRow ? "lg:w-full" : "lg:w-[calc(100%+2rem)]",
  );
}

export async function Story() {
  const t = await getTranslations("story");
  const timeline = t.raw("timeline") as Entry[];
  const awards = t.raw("awards") as Award[];

  return (
    <section
      id="story"
      className="bg-green-700 py-[72px] text-white md:py-24 lg:pt-[140px] lg:pb-[130px]"
    >
      <Container>
        <div className="mb-12 lg:mb-[72px]">
          <SectionLabel data-reveal="" className="mb-[22px] text-yellow">
            {t("label")}
          </SectionLabel>
          <SplitHeading data-reveal="">{t.rich("title", richTags)}</SplitHeading>
        </div>

        <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((entry, i) => (
            <li key={entry.year} data-reveal="" className="relative pl-10 md:pt-10 md:pl-0">
              {/* Phones: vertical line on the left, drawing downward. */}
              {i < timeline.length - 1 && (
                <span
                  aria-hidden="true"
                  data-reveal="line-y"
                  className="absolute top-3 left-[7px] h-[calc(100%+2rem)] w-px bg-white/35 md:hidden"
                />
              )}
              {/* md and up: horizontal line, drawing left to right. */}
              <span
                aria-hidden="true"
                data-reveal="line-x"
                style={{ transitionDelay: `${i * 0.15}s` }}
                className={clsx(
                  "absolute top-[7px] left-0 hidden h-px bg-white/35 md:block",
                  segmentWidth(i, timeline.length),
                )}
              />
              <span
                aria-hidden="true"
                className="absolute top-3 left-0 size-[15px] rounded-full bg-yellow shadow-[0_0_0_6px_#035C29] md:top-0"
              />
              <p className="text-[30px] leading-tight font-light tracking-[-0.03em]">
                {entry.year}
              </p>
              <p className="mt-2.5 text-[15px] text-white/78 lg:text-sm">{entry.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 lg:mt-[110px]">
          <h3 data-reveal="" className="mb-9 text-[26px] font-semibold">
            {t("awardsTitle")}
          </h3>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {awards.map((award) => (
              <li
                key={award.title}
                data-reveal=""
                className="lift @container relative aspect-[600/568] w-[min(260px,100%)] justify-self-center md:w-[min(300px,100%)]"
              >
                <Image
                  src={laurel}
                  alt=""
                  width={300}
                  // Graphic: the PNG as is. Lossy re-compression softens edges and small text.
                  unoptimized
                  className="absolute inset-0 size-full object-contain"
                />
                {/* Text scales with the laurel (container query units) so it always stays inside. */}
                <div className="absolute inset-x-[22%] top-[24%] bottom-[16%] flex flex-col items-center text-center font-serif">
                  <p className="text-[12cqw] leading-none text-gold">{award.year}</p>
                  <p className="mt-[3.3cqw] text-[max(12px,4.33cqw)] leading-[1.35] text-white">
                    {award.title}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
