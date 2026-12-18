import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
import eu from "@/public/images/certifications/on-dark/eu-organic.png";
import usda from "@/public/images/certifications/on-dark/usda-organic.png";
import canada from "@/public/images/certifications/on-dark/canada-organic.png";
import gmp from "@/public/images/certifications/on-dark/gmp.png";
import controlUnion from "@/public/images/certifications/on-dark/control-union.png";
import haccp from "@/public/images/certifications/on-dark/haccp.png";
import jas from "@/public/images/certifications/on-dark/jas.png";

/** Certification marks in the design's order. Heights are the design's desktop values. */
const CERTIFICATIONS = [
  { src: eu, alt: "EU organic, KH-BIO-149 Cambodia", height: 52 },
  { src: usda, alt: "USDA Organic", height: 58 },
  { src: canada, alt: "Canada Organic", height: 58 },
  { src: gmp, alt: "GMP, Good Manufacturing Practice Certification", height: 58 },
  { src: controlUnion, alt: "Control Union Certified", height: 58 },
  { src: haccp, alt: "HACCP, Hazard Analysis Critical Control Point", height: 56 },
  { src: jas, alt: "JAS organic", height: 42 },
];

type Faq = { q: string; a: string };

export async function Guarantee() {
  const t = await getTranslations("guarantee");
  const faqs = t.raw("faqs") as Faq[];

  return (
    <section id="guarantee" className="bg-sand py-[72px] md:py-24 lg:py-[140px]">
      <Container className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-20">
        <div className="min-w-0 lg:flex-[1_1_0]">
          {/* green-700 on sand (approved contrast change) */}
          <SectionLabel data-reveal="" className="mb-[22px] text-green-700">
            {t("label")}
          </SectionLabel>
          <SplitHeading data-reveal="">{t.rich("title", richTags)}</SplitHeading>

          <div
            data-reveal=""
            className="mt-10 rounded bg-green-700 px-5 pt-7 pb-6 text-white sm:px-8 sm:pt-8 sm:pb-7 lg:mt-12"
          >
            <h3 className="mb-1.5 text-[22px] leading-snug font-semibold">{t("certTitle")}</h3>
            <p className="mb-[22px] text-[10px] font-semibold tracking-[0.2em] text-yellow uppercase">
              {t("certCurrent")}
            </p>
            {/* Equal-width cells, logos centred in each; a shorter last row is centred. */}
            <ul className="flex flex-wrap justify-center gap-y-4 md:gap-y-5">
              {CERTIFICATIONS.map((c) => (
                <li
                  key={c.alt}
                  className="flex h-14 basis-1/3 items-center justify-center px-1.5 min-[390px]:basis-1/4 md:h-[72px] md:px-2.5"
                >
                  <Image
                    src={c.src}
                    alt={c.alt}
                    height={c.height}
                    // Graphic: lossless PNG already sized for the screen (README "Image quality").
                    unoptimized
                    // About 40px tall on phones, design size from md.
                    style={{ "--h": `${c.height}px` } as React.CSSProperties}
                    className="h-[calc(var(--h)*0.69)] w-auto max-w-full object-contain md:h-(--h)"
                  />
                </li>
              ))}
            </ul>
            <p className="mt-[22px] text-[13px] text-white/80">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-yellow uppercase">
                {t("inProgressLabel")}
              </span>
              {"  "}
              {t("inProgress")}
            </p>
          </div>
        </div>

        <div className="min-w-0 lg:flex-[1_1_0]">
          <SectionLabel data-reveal="" className="mb-[22px] text-green-700">
            {t("faqLabel")}
          </SectionLabel>
          <div className="border-t border-ink">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                // Same name: the browser keeps only one answer open at a time.
                name="guarantee-faq"
                open={i === 0}
                className="faq border-b border-line"
              >
                <summary className="flex min-h-11 items-center justify-between gap-5 py-6 text-lg tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 lg:text-xl">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="faq-icon grid size-9 flex-none place-items-center rounded-full border border-line text-xl font-light text-green-700"
                  >
                    +
                  </span>
                </summary>
                <p className="-mt-1.5 mb-[26px] max-w-[520px] text-[15px] text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
