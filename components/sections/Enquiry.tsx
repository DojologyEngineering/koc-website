import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
// Changed on 2026-12-17 at the client's request. The web copy is the original at full width
// without its bottom rows, which hold a "khmer cooperative organic" logo stamped on the photo
// (JPEG quality 95).
import photo from "@/public/images/photos/product-display-basket.jpg";
import { EnquiryForm, type EnquiryCopy } from "./EnquiryForm";

/**
 * Below lg: heading and intro, then the form, then the photo (16:10), so the
 * form comes first. From lg: heading and photo on the left, form right; the
 * photo fills the space beside the form so its bottom lines up with the form.
 */
export async function Enquiry() {
  const [t, locale] = await Promise.all([getTranslations("enquiry"), getLocale()]);
  const copy: EnquiryCopy = {
    productsLegend: t("productsLegend"),
    chips: t.raw("chips") as string[],
    fields: t.raw("fields") as EnquiryCopy["fields"],
    submit: t("submit"),
    sending: t("sending"),
    honeypot: t("honeypot"),
    errors: t.raw("errors") as EnquiryCopy["errors"],
    status: t.raw("status") as EnquiryCopy["status"],
    calendar: t.raw("calendar") as EnquiryCopy["calendar"],
    locale,
  };

  return (
    <section id="contact" className="bg-sand py-[72px] md:py-24 lg:py-[140px]">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-[88px] lg:gap-y-12">
        <div className="min-w-0">
          {/* green-700 on sand (approved contrast change) */}
          <SectionLabel className="mb-[22px] text-green-700">{t("label")}</SectionLabel>
          <SplitHeading className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08] tracking-h2 lg:leading-[1.04]">
            {t.rich("title", richTags)}
          </SplitHeading>
          <p className="mt-6 max-w-[420px] text-base text-muted sm:text-[17px]">{t("intro")}</p>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <EnquiryForm copy={copy} />
        </div>

        <div className="zoom-card relative aspect-[16/10] min-w-0 overflow-hidden rounded lg:col-start-1 lg:row-start-2 lg:aspect-auto lg:min-h-[280px] lg:self-stretch">
          <Image
            src={photo}
            alt={t("photoAlt")}
            fill
            // WebP at quality 90, sized for the screen (visually the same as the file, see README).
            quality={90}
            sizes="(min-width: 1400px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)"
            // Keep the woven basket in view in the wide phone crop.
            className="object-cover object-[center_70%]"
          />
        </div>
      </Container>
    </section>
  );
}
