import type { StaticImageData } from "next/image";
import { z } from "zod";
import { BADGES, type BadgeKey } from "./badges";
// Product photos chosen and ordered by the client (assets/photos/products/<product>/, numbered).
// Web copies: lifestyle photos as JPEG; packshots cropped to 5:4 with the product above the
// panel's text card (see README "Product photos").
import pepper1 from "@/public/images/photos/products/pepper/pepper1.jpg";
import pepper2 from "@/public/images/photos/products/pepper/blackpepper2.jpg";
import pepper3 from "@/public/images/photos/products/pepper/redpepper3.jpg";
import pepper4 from "@/public/images/photos/products/pepper/whitepepper4.jpg";
import cashew1 from "@/public/images/photos/products/cashews/cashew1.jpg";
import cashew2 from "@/public/images/photos/products/cashews/cashew2.jpg";
import cashew3 from "@/public/images/photos/products/cashews/cashew3.jpg";
import cashew4 from "@/public/images/photos/products/cashews/casheww3.jpg";
import palm1 from "@/public/images/photos/products/palm-sugar/palm1.jpg";
import palm2 from "@/public/images/photos/products/palm-sugar/palm2.jpg";
import palm3 from "@/public/images/photos/products/palm-sugar/palm3.jpg";
import chili1 from "@/public/images/photos/products/chili/chilli.jpg";
import honey1 from "@/public/images/photos/products/honey/honey1.jpg";
import honey2 from "@/public/images/photos/products/honey/honey2.jpg";
import honey3 from "@/public/images/photos/products/honey/honey3.jpg";

/**
 * The five export products. All text is verbatim from the approved design
 * (design/homepage-design.dc.html, renderVals() const P), including the
 * client's own capitalisation. Badges per product must match BUILD_BRIEF.md
 * section 7 exactly: ask before changing which badges appear where.
 */
export type Product = {
  slug: "pepper" | "cashews" | "palm-sugar" | "chili" | "honey";
  name: string;
  nameKm: string;
  tagline: string;
  lead: string;
  facts: { label: string; value: string }[];
  badges: BadgeKey[];
  image?: StaticImageData;
  imageAlt?: string;
  imagePosition?: string;
  /** Extra photos after the main one; with any, the panel shows a slider with arrows. */
  gallery?: { image: StaticImageData; alt: string }[];
  cta: string;
};

const productSchema = z.object({
  slug: z.enum(["pepper", "cashews", "palm-sugar", "chili", "honey"]),
  name: z.string().min(1),
  nameKm: z.string().min(1),
  tagline: z.string().min(1),
  lead: z.string().min(1),
  facts: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })),
  badges: z.array(z.enum(Object.keys(BADGES) as [BadgeKey, ...BadgeKey[]])),
  image: z.custom<StaticImageData>().optional(),
  imageAlt: z.string().min(1).optional(),
  imagePosition: z.string().optional(),
  gallery: z
    .array(z.object({ image: z.custom<StaticImageData>(), alt: z.string().min(1) }))
    .optional(),
  cta: z.string().min(1),
});

const products: Product[] = [
  {
    slug: "pepper",
    name: "Pepper",
    nameKm: "ម្រេច",
    tagline: "Pride of Kampot. Pepper of Cambodia.",
    lead: "Kampot pepper is a beloved spice with a rich heritage and a unique flavor. This special pepper is grown in Kampot province, Cambodia and has been certified as Protected Geographical Indication since 2010. We also offer high-quality Cambodian pepper sourced from Pursat, Mondulkiri and Tbong Khmum provinces.",
    facts: [
      { label: "Harvesting season", value: "January-May, supply all year round." },
      { label: "Growing Region", value: "Kampot · Pursat, Mondulkiri and Tbong Khmum provinces" },
    ],
    badges: [
      "euOrganic",
      "usdaOrganic",
      "jas",
      "cambodiaPgi",
      "kampotPepperGi",
      "qualityProduct100",
      "haccp",
      "gmp",
    ],
    image: pepper1,
    imageAlt: "Clusters of green pepper berries on the vine",
    imagePosition: "center",
    // TODO(client): the bag photos are small (black 455px, red 900px, white 855px); send originals.
    gallery: [
      { image: pepper2, alt: "A 100 g kraft bag of Khmer Organic black Kampot pepper" },
      { image: pepper3, alt: "A 100 g kraft bag of Khmer Organic red Kampot pepper" },
      { image: pepper4, alt: "A 100 g kraft bag of Khmer Organic white Kampot pepper" },
    ],
    cta: "Request Pepper Information",
  },
  {
    slug: "cashews",
    name: "Cashews",
    nameKm: "គ្រាប់ស្វាយចន្ទី",
    tagline: "Ethical snacking. Exceptional taste.",
    lead: "We take pride in offering Cambodian cashew nuts that are renowned globally for their exceptional size, rich nutrients, unique white color, and delightful creamy flavor. Our cashew kernels, notably the M23 variety, meet the recognized standards set by the Association of Food Industries (USA).",
    facts: [
      { label: "Harvesting season", value: "January-May, supply all year round." },
      { label: "Growing Region", value: "Kampong Thom" },
    ],
    badges: ["euOrganic", "usdaOrganic", "jas", "qualityProduct100", "haccp", "gmp"],
    image: cashew1,
    imageAlt: "Cashew nuts spilling from a woven basket",
    imagePosition: "center",
    // TODO(client): the jar photos are 800px; send originals.
    gallery: [
      { image: cashew2, alt: "A 220 g jar of Khmer Organic Cashews, Moringa flavour" },
      { image: cashew3, alt: "A 220 g jar of Khmer Organic Cashews, Turmeric flavour" },
      { image: cashew4, alt: "A 220 g jar of Khmer Organic Cashews, Salted" },
    ],
    cta: "Request Cashew Information",
  },
  {
    slug: "palm-sugar",
    name: "Palm Sugar",
    nameKm: "ស្ករត្នោត",
    tagline: "Honoring Cambodia’s sweet heritage.",
    lead: "Kampong Speu province is a premium location for palm sugar production, and its palm sugar has been registered as a Protected Geographical Indication (PGI) product since 2010. Cambodian palm sugar is unprocessed, full of essential vitamins and minerals, and has a low Glycemic Index, making it a healthy natural sweetener.",
    facts: [
      { label: "Harvesting season", value: "December-May, supply all year round" },
      { label: "Growing Region", value: "Kampong Speu province, Cambodia" },
    ],
    badges: [
      "euOrganic",
      "usdaOrganic",
      "haccp",
      "gmp",
      "qualityProduct100",
      "kampongSpeuGi",
      "cambodiaPgi",
    ],
    image: palm1,
    imageAlt: "A jar of Pka Tnoat palm sugar with bowls of palm sugar on a woven cloth",
    // Portrait photo in a landscape frame: keep the jar's lid in view.
    imagePosition: "center 62%",
    gallery: [
      { image: palm2, alt: "A jar of Pka Tnoat Kampong Speu palm sugar" },
      { image: palm3, alt: "A tub of Pka Tnoat palm sugar powder" },
    ],
    cta: "Request Palm Sugar Information",
  },
  {
    slug: "chili",
    name: "Chili",
    nameKm: "ម្ទេស",
    tagline: "Trusted by chefs and home cooks alike.",
    lead: "Cambodian chili packs a robust, smoky heat, laced with fruity undertones and a subtle earthiness. We supply organic fresh chili, dried chili and chili powder. We source these from Cambodian farmers who meticulously cultivate and hand-harvest each chili to ensure quality.",
    facts: [
      { label: "Harvesting Season", value: "Nov-Mar and Jul-Sep, supply year-round" },
      { label: "Harvesting Region", value: "Kampong Chhnang Province, Cambodia" },
    ],
    badges: ["euOrganic", "usdaOrganic", "jas", "qualityProduct100", "haccp", "gmp"],
    image: chili1,
    imageAlt: "Ground red chili in a wooden bowl with a wooden spoon",
    imagePosition: "center",
    cta: "Request Chili Information",
  },
  {
    slug: "honey",
    name: "Honey",
    nameKm: "ទឹកឃ្មុំ",
    tagline: "Mondulkiri Wild Forest Honey",
    lead: "Wild forest honey harvested by Indigenous Phnong communities in Mondulkiri. Produced by Apis dorsata bees and minimally processed to preserve its natural qualities.",
    // TODO(client): honey harvesting season and growing region.
    facts: [],
    badges: [],
    image: honey1,
    imageAlt: "A honey collector high up in a forest tree",
    imagePosition: "center",
    gallery: [
      { image: honey2, alt: "A small jar of wild honey from Mondulkiri" },
      { image: honey3, alt: "A jar of Khmer Organic wild forest honey" },
    ],
    cta: "Request Honey Information",
  },
];

export const PRODUCTS: Product[] = z.array(productSchema).parse(products) as Product[];
