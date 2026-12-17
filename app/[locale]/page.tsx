import { resolveLocale } from "@/lib/locale";
import { Hero } from "@/components/sections/Hero";
import { ProductExplorer } from "@/components/sections/ProductExplorer";
import { PepperTasting } from "@/components/sections/PepperTasting";
import { ValueChain } from "@/components/sections/ValueChain";
import { Guarantee } from "@/components/sections/Guarantee";
import { Statement } from "@/components/sections/Statement";
import { Company } from "@/components/sections/Company";
import { Story } from "@/components/sections/Story";
import { Partners } from "@/components/sections/Partners";
import { News } from "@/components/sections/News";
import { Enquiry } from "@/components/sections/Enquiry";

/** Homepage: sections in the exact order of BUILD_BRIEF.md section 5. */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  await resolveLocale(params);

  return (
    <>
      <Hero />
      <ProductExplorer />
      <PepperTasting />
      <ValueChain />
      <Guarantee />
      <Statement />
      <Company />
      <Story />
      <Partners />
      <News />
      <Enquiry />
    </>
  );
}
