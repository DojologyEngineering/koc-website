import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { PARTNERS } from "@/content/partners";
import { Container } from "@/components/ui/Container";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";

export async function Partners() {
  const t = await getTranslations("partners");

  return (
    <section aria-labelledby="partners-title" className="bg-sand py-[72px] md:py-24 lg:py-[110px]">
      <Container>
        <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SplitHeading
            id="partners-title"
            data-reveal=""
            className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.035em]"
          >
            {t.rich("title", richTags)}
          </SplitHeading>
          <p data-reveal="" className="max-w-[380px] text-base text-muted">
            {t("intro")}
          </p>
        </div>
        <ul
          data-reveal=""
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          {PARTNERS.map((partner) => (
            <li
              key={partner.name}
              className="lift flex h-[88px] items-center justify-center rounded bg-card p-3.5 lg:h-[120px] lg:p-[18px]"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                height={72}
                // Graphic: lossless PNG already sized for the screen (README "Image quality").
                unoptimized
                className="h-auto max-h-12 w-auto max-w-full object-contain lg:max-h-[72px]"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
