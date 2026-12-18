import clsx from "clsx";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
import sourcing from "@/public/images/photos/pepper-harvest-vine.jpg";
import processing from "@/public/images/photos/pepper-drying-hands.jpg";
import packaging from "@/public/images/photos/gift-boxes.jpg";
import distribution from "@/public/images/photos/shop-cashew-display.jpg";

// Photos changed on 2026-12-17 at the client's request. The web copies of the shop photos
// drop their bottom rows, which hold a "khmer Organic SHOP" watermark (JPEG quality 95; the
// drying-hands PNG as JPEG quality 92).
const PHOTOS = [
  { src: sourcing, position: "right center" }, // keep the farmer in the tall crop
  { src: processing, position: "center 55%" },
  { src: packaging, position: "center" },
  { src: distribution, position: "center" },
];

type Step = { title: string; text: string; alt: string };

export async function ValueChain() {
  const t = await getTranslations("valueChain");
  const steps = t.raw("steps") as Step[];

  return (
    <section id="quality" className="bg-cream py-[72px] md:py-24 lg:pt-[140px] lg:pb-[150px]">
      <Container>
        <div className="mb-12 lg:mb-[72px]">
          <SectionLabel data-reveal="" className="mb-[22px] text-green-600">
            {t("label")}
          </SectionLabel>
          <SplitHeading data-reveal="">{t.rich("title", richTags)}</SplitHeading>
        </div>

        <ol className="grid grid-cols-1 items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal=""
              // Stagger: second column drops 72px (2 columns from sm, 4 from lg), as designed.
              className={clsx(i % 2 === 1 && "sm:mt-[72px]")}
            >
              <div className="zoom-card relative aspect-[4/3] overflow-hidden rounded sm:aspect-[3/4]">
                <Image
                  src={PHOTOS[i].src}
                  alt={step.alt}
                  fill
                  // WebP at quality 90, sized for the screen (visually the same as the file, see README).
                  quality={90}
                  sizes="(min-width: 1400px) 310px, (min-width: 1024px) 22vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
                  style={{ objectPosition: PHOTOS[i].position }}
                  className="object-cover"
                />
              </div>
              <div className="mt-[22px] flex items-baseline gap-3.5">
                <span className="text-[13px] font-semibold text-green-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[21px] leading-snug font-medium tracking-[-0.01em]">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 ml-[30px] text-[15px] text-muted lg:text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
