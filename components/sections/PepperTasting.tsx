import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
// Web copies: square centre crops of assets/photos/pepper-*-peppercorns.jpg, 640px, lightly
// sharpened and served at quality 90 (the originals from the client's PDFs are soft).
import white from "@/public/images/photos/pepper-white-peppercorns.jpg";
import black from "@/public/images/photos/pepper-black-peppercorns.jpg";
import red from "@/public/images/photos/pepper-red-peppercorns.jpg";

const PHOTOS = [white, black, red];

type Note = { name: string; note: string; alt: string };

export async function PepperTasting() {
  const t = await getTranslations("tasting");
  const notes = t.raw("items") as Note[];

  return (
    <section className="overflow-hidden bg-ink py-[72px] text-white md:py-24 lg:py-[130px]">
      <Container>
        <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <SectionLabel data-reveal="" className="mb-[22px] text-yellow">
              {t("label")}
            </SectionLabel>
            <SplitHeading data-reveal="">{t.rich("title", richTags)}</SplitHeading>
          </div>
          <p data-reveal="" className="max-w-[400px] flex-none text-base text-white/72">
            {t("intro")}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-12 text-center md:grid-cols-3 lg:gap-12">
          {notes.map((note, i) => (
            <li key={note.name} data-reveal="">
              <div className="relative mx-auto aspect-square w-[220px] overflow-hidden rounded-full outline outline-offset-[10px] outline-white/25 transition-transform duration-[800ms] ease-soft hover:scale-[1.06] hover:-rotate-[4deg] md:w-[min(200px,100%)] lg:w-[min(300px,100%)]">
                <Image
                  src={PHOTOS[i]}
                  alt={note.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 200px, 220px"
                  // The web copy as is: it is already the size it is shown at, so resizing saves nothing.
                  unoptimized
                  className="object-cover"
                />
              </div>
              <h3 className="mt-10 mb-2 text-[26px] leading-tight font-light tracking-[-0.02em]">
                {note.name}
              </h3>
              <p className="mx-auto max-w-[240px] text-[15px] text-white/70">{note.note}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
