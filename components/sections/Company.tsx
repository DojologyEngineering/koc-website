import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { richTags } from "@/lib/rich";
import photo from "@/public/images/photos/farmer-greenhouse-smiling.jpg";

export async function Company() {
  const t = await getTranslations("company");
  const values = t.raw("values") as string[];

  return (
    <section id="company" className="bg-cream py-[72px] md:py-24 lg:pt-[150px] lg:pb-[130px]">
      <Container>
        <SectionLabel data-reveal="" className="mb-6 text-green-600 lg:mb-9">
          {t("label")}
        </SectionLabel>
        <h2
          data-reveal=""
          className="max-w-[1120px] text-statement leading-[1.18] font-light tracking-statement"
        >
          {t.rich("statement", richTags)}
        </h2>

        <div className="mt-14 flex flex-col gap-8 md:gap-10 lg:mt-28 lg:flex-row lg:items-center lg:gap-[72px]">
          <div
            data-reveal=""
            className="zoom-card relative aspect-[4/3] min-w-0 overflow-hidden rounded lg:flex-[1_1_0]"
          >
            <Image
              src={photo}
              alt={t("photoAlt")}
              fill
              // WebP at quality 90, sized for the screen (visually the same as the file, see README).
              quality={90}
              sizes="(min-width: 1400px) 640px, (min-width: 1024px) 45vw, (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)"
              className="object-cover"
            />
          </div>
          <div data-reveal="" className="min-w-0 lg:flex-[1_1_0]">
            <h3 className="mb-[22px] text-eyebrow text-green-600 uppercase">
              {t("philosophyLabel")}
            </h3>
            <p className="text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.25] font-light tracking-[-0.02em]">
              {t.rich("philosophy", richTags)}
            </p>
            <p className="mt-6 max-w-[500px] text-base text-muted">{t("philosophyNote")}</p>
          </div>
        </div>

        <SectionLabel data-reveal="" className="mt-16 text-ink lg:mt-[104px]">
          {t("valuesIntro")}
        </SectionLabel>
        <div className="mt-7 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          <div data-reveal="" className="border-t border-ink pt-5">
            <h3 className="text-eyebrow text-green-600 uppercase">{t("visionLabel")}</h3>
            <p className="mt-3.5 text-[22px] leading-[1.35] font-light tracking-[-0.015em]">
              {t("vision")}
            </p>
          </div>
          <div data-reveal="" className="border-t border-ink pt-5">
            <h3 className="text-eyebrow text-green-600 uppercase">{t("missionLabel")}</h3>
            <p className="mt-3.5 text-[15px] text-muted">{t("mission")}</p>
          </div>
          <div data-reveal="" className="border-t border-ink pt-5">
            <h3 className="text-eyebrow text-green-600 uppercase">{t("valuesLabel")}</h3>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {values.map((value) => (
                <li key={value} className="rounded-full border border-line px-3.5 py-[7px] text-sm">
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
