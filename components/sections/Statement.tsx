import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { richTags } from "@/lib/rich";
import photo from "@/public/images/photos/farmer-cauliflower.jpg";

/** Full-bleed photo statement. Parallax is CSS only, from md up (see .parallax). */
export async function Statement() {
  const t = await getTranslations("statement");

  return (
    <section className="relative h-[520px] overflow-hidden bg-green-700 text-white md:h-[640px] lg:h-[760px]">
      <Image
        src={photo}
        alt={t("photoAlt")}
        fill
        // WebP at quality 90, sized for the screen (visually the same as the file, see README).
        quality={90}
        sizes="100vw"
        className="parallax object-cover object-[center_30%] md:!top-[-8%] md:!h-[116%]"
      />
      {/* Stronger at the bottom on phones for legibility. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgb(2_40_20/0.92)_0%,rgb(2_40_20/0.5)_50%,rgb(2_40_20/0)_100%)] md:bg-[linear-gradient(0deg,rgb(2_40_20/0.86)_0%,rgb(2_40_20/0.25)_55%,rgb(2_40_20/0)_100%)]"
      />
      <Container className="relative flex h-full flex-col justify-end pb-12 md:pb-16 lg:pb-20">
        <SectionLabel data-reveal="" className="mb-[22px] text-yellow">
          {t("label")}
        </SectionLabel>
        <h2
          data-reveal=""
          className="max-w-[900px] text-[clamp(1.75rem,4.2vw,3.75rem)] leading-[1.08] font-light tracking-[-0.035em]"
        >
          {t.rich("text", richTags)}
        </h2>
      </Container>
    </section>
  );
}
