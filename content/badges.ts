import type { StaticImageData } from "next/image";
import euOrganic from "@/public/images/badges/on-light/eu-organic.png";
import usdaOrganic from "@/public/images/badges/on-light/usda-organic.png";
import jas from "@/public/images/badges/on-light/jas.png";
import cambodiaPgi from "@/public/images/badges/on-light/cambodia-pgi-seal.png";
import kampotPepperGi from "@/public/images/badges/on-light/kampot-pepper-gi.png";
import qualityProduct100 from "@/public/images/badges/on-light/quality-product-of-cambodia-100.png";
import haccp from "@/public/images/badges/on-light/haccp.png";
import gmp from "@/public/images/badges/on-light/gmp.png";
import kampongSpeuGi from "@/public/images/badges/on-light/kampong-speu-palm-sugar-gi.png";

export type Badge = {
  src: StaticImageData;
  alt: string;
  /** Rendered height in px at desktop size (from the design). Phones scale to about 32px. */
  height: number;
};

/** Product badges for light panels (public/images/badges/on-light). Alt text from the design. */
export const BADGES = {
  euOrganic: { src: euOrganic, alt: "EU organic, KH-BIO-149 Cambodia", height: 38 },
  usdaOrganic: { src: usdaOrganic, alt: "USDA Organic", height: 42 },
  jas: { src: jas, alt: "JAS organic", height: 30 },
  cambodiaPgi: { src: cambodiaPgi, alt: "Protected Geographical Indication, Cambodia", height: 42 },
  kampotPepperGi: { src: kampotPepperGi, alt: "Kampot Pepper", height: 42 },
  qualityProduct100: {
    src: qualityProduct100,
    alt: "Quality Product of Cambodia 100%",
    height: 42,
  },
  haccp: { src: haccp, alt: "HACCP", height: 42 },
  gmp: { src: gmp, alt: "GMP", height: 42 },
  kampongSpeuGi: { src: kampongSpeuGi, alt: "Kampong Speu Palm Sugar", height: 42 },
} satisfies Record<string, Badge>;

export type BadgeKey = keyof typeof BADGES;
