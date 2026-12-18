import type { StaticImageData } from "next/image";
import { z } from "zod";
import { BADGES, type BadgeKey } from "./badges";
import { BACKDROPS, type Backdrop } from "./product-backdrops";
// Product photos chosen and ordered by the client (assets/photos/products/<product>/, numbered).
// Web copies: lifestyle photos as JPEG at 1600px; studio packshots resized only, with empty
// backdrop trimmed top and bottom. Packshots are shown whole (`backdrop`, see README "Product photos").
import pepper1 from "@/public/images/photos/products/pepper/pepper1.jpg";
import pepper2 from "@/public/images/photos/products/pepper/blackpepper2.jpg";
import pepper3 from "@/public/images/photos/products/pepper/redpepper3.jpg";
import pepper4 from "@/public/images/photos/products/pepper/whitepepper4.jpg";
import pepperGrinderBlack from "@/public/images/photos/products/pepper/black-pepper-jar.jpg";
import pepperGrinderRed from "@/public/images/photos/products/pepper/red-pepper-jar.jpg";
import pepperGrinderWhite from "@/public/images/photos/products/pepper/white-pepper-jar.jpg";
import cashew1 from "@/public/images/photos/products/cashews/cashew1.jpg";
import cashew2 from "@/public/images/photos/products/cashews/cashew2.jpg";
import cashew3 from "@/public/images/photos/products/cashews/cashew3.jpg";
import cashew4 from "@/public/images/photos/products/cashews/cashew4.jpg";
import cashew5 from "@/public/images/photos/products/cashews/cashew5.jpg";
import cashew6 from "@/public/images/photos/products/cashews/cashew6.jpg";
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
export type ProductTranslation = {
  tagline: string;
  lead: string;
  facts: { label: string; value: string }[];
  imageAlt?: string;
  galleryAlts?: string[];
  cta: string;
};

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
  /** Studio packshots set `backdrop`: shown whole, with the photo's own backdrop continued around it. */
  gallery?: { image: StaticImageData; alt: string; backdrop?: Backdrop }[];
  cta: string;
  km: ProductTranslation;
};

const factSchema = z.object({ label: z.string().min(1), value: z.string().min(1) });

const productSchema = z.object({
  slug: z.enum(["pepper", "cashews", "palm-sugar", "chili", "honey"]),
  name: z.string().min(1),
  nameKm: z.string().min(1),
  tagline: z.string().min(1),
  lead: z.string().min(1),
  facts: z.array(factSchema),
  badges: z.array(z.enum(Object.keys(BADGES) as [BadgeKey, ...BadgeKey[]])),
  image: z.custom<StaticImageData>().optional(),
  imageAlt: z.string().min(1).optional(),
  imagePosition: z.string().optional(),
  gallery: z
    .array(
      z.object({
        image: z.custom<StaticImageData>(),
        alt: z.string().min(1),
        backdrop: z
          .object({ left: z.string().min(1), right: z.string().min(1), floor: z.string().min(1) })
          .optional(),
      }),
    )
    .optional(),
  cta: z.string().min(1),
  km: z.object({
    tagline: z.string().min(1),
    lead: z.string().min(1),
    facts: z.array(factSchema),
    imageAlt: z.string().min(1).optional(),
    galleryAlts: z.array(z.string().min(1)).optional(),
    cta: z.string().min(1),
  }),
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
    gallery: [
      {
        image: pepper2,
        alt: "A 100 g kraft bag of Khmer Organic black Kampot pepper",
        backdrop: BACKDROPS["pepper/blackpepper2"],
      },
      {
        image: pepper3,
        alt: "A 100 g kraft bag of Khmer Organic red Kampot pepper",
        backdrop: BACKDROPS["pepper/redpepper3"],
      },
      {
        image: pepper4,
        alt: "A 100 g kraft bag of Khmer Organic white Kampot pepper",
        backdrop: BACKDROPS["pepper/whitepepper4"],
      },
      {
        image: pepperGrinderBlack,
        alt: "A wooden grinder of Khmer Organic black Kampot pepper",
        backdrop: BACKDROPS["pepper/black-pepper-jar"],
      },
      {
        image: pepperGrinderRed,
        alt: "A wooden grinder of Khmer Organic red Kampot pepper",
        backdrop: BACKDROPS["pepper/red-pepper-jar"],
      },
      {
        image: pepperGrinderWhite,
        alt: "A wooden grinder of Khmer Organic white Kampot pepper",
        backdrop: BACKDROPS["pepper/white-pepper-jar"],
      },
    ],
    cta: "Request Pepper Information",
    km: {
      tagline: "មោទនភាពនៃកំពត ម្រេចនៃកម្ពុជា",
      lead: "ម្រេចកំពត គឺជាគ្រឿងទេសដ៏មានប្រជាប្រិយភាព ដែលមានប្រវត្តិសាស្ត្រដ៏សម្បូរបែប និងរសជាតិពិសេសប្លែក ម្រេចពិសេសនេះត្រូវបានដាំដុះនៅខេត្តកំពត ប្រទេសកម្ពុជា និងត្រូវបានទទួលស្គាល់ជាផលិតផលសម្គាល់ភូមិសាស្ត្រការពារ (PGI) តាំងពីឆ្នាំ 2010 យើងក៏ផ្គត់ផ្គង់ម្រេចកម្ពុជាគុណភាពខ្ពស់ពីខេត្តពោធិ៍សាត់ មណ្ឌលគិរី និងត្បូងឃ្មុំផងដែរ",
      facts: [
        { label: "រដូវប្រមូលផល", value: "ខែមករា-ឧសភា ផ្គត់ផ្គង់ពេញមួយឆ្នាំ" },
        { label: "តំបន់ដាំដុះ", value: "កំពត · ខេត្តពោធិ៍សាត់ មណ្ឌលគិរី និងត្បូងឃ្មុំ" },
      ],
      imageAlt: "ចង្កោមផ្លែម្រេចខ្ចីនៅលើដើម",
      galleryAlts: [
        "ថង់ក្រដាសពណ៌ត្នោត ទម្ងន់ 100g ម្រេចខ្មៅកំពតខ្មែរអ័រហ្គានិក",
        "ថង់ក្រដាសពណ៌ត្នោត ទម្ងន់ 100g ម្រេចក្រហមកំពតខ្មែរអ័រហ្គានិក",
        "ថង់ក្រដាសពណ៌ត្នោត ទម្ងន់ 100g ម្រេចសកំពតខ្មែរអ័រហ្គានិក",
        "ឧបករណ៍កិនម្រេចធ្វើពីឈើ ដាក់ម្រេចខ្មៅកំពតខ្មែរអ័រហ្គានិក",
        "ឧបករណ៍កិនម្រេចធ្វើពីឈើ ដាក់ម្រេចក្រហមកំពតខ្មែរអ័រហ្គានិក",
        "ឧបករណ៍កិនម្រេចធ្វើពីឈើ ដាក់ម្រេចសកំពតខ្មែរអ័រហ្គានិក",
      ],
      cta: "ស្នើសុំព័ត៌មានម្រេច",
    },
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
    gallery: [
      {
        image: cashew2,
        alt: "A 250 g bag of Khmer Organic raw cashews",
        backdrop: BACKDROPS["cashews/cashew2"],
      },
      {
        image: cashew3,
        alt: "A 200 g jar of Khmer Organic Cashews, Salted",
        backdrop: BACKDROPS["cashews/cashew3"],
      },
      {
        image: cashew4,
        alt: "A 200 g jar of Khmer Organic Cashews, Turmeric flavour",
        backdrop: BACKDROPS["cashews/cashew4"],
      },
      {
        image: cashew5,
        alt: "A 220 g jar of Khmer Organic Cashews, Moringa flavour",
        backdrop: BACKDROPS["cashews/cashew5"],
      },
      {
        image: cashew6,
        alt: "A 110 g jar of Khmer Organic Cashews, Turmeric flavour",
        backdrop: BACKDROPS["cashews/cashew6"],
      },
    ],
    cta: "Request Cashew Information",
    km: {
      tagline: "អាហារសម្រន់ប្រកបដោយក្រមសីលធម៌ រសជាតិដ៏វិសេសវិសាល",
      lead: "យើងមានមោទនភាពក្នុងការផ្គត់ផ្គង់គ្រាប់ស្វាយចន្ទីកម្ពុជា ដែលល្បីល្បាញទូទាំងពិភពលោកដោយសារទំហំធំពិសេស សម្បូរសារធាតុចិញ្ចឹម ពណ៌សប្លែក និងរសជាតិមន់ឆ្ងាញ់ពិសា សាច់គ្រាប់ស្វាយចន្ទីរបស់យើង ជាពិសេសពូជ M23 បំពេញតាមស្តង់ដារដែលទទួលស្គាល់ដោយ Association of Food Industries (USA)",
      facts: [
        { label: "រដូវប្រមូលផល", value: "ខែមករា-ឧសភា ផ្គត់ផ្គង់ពេញមួយឆ្នាំ" },
        { label: "តំបន់ដាំដុះ", value: "ខេត្តកំពង់ធំ" },
      ],
      imageAlt: "គ្រាប់ស្វាយចន្ទីហៀរចេញពីកន្ត្រកត្បាញ",
      galleryAlts: [
        "ថង់គ្រាប់ស្វាយចន្ទីឆៅខ្មែរអ័រហ្គានិក ទម្ងន់ 250g",
        "ដបគ្រាប់ស្វាយចន្ទីខ្មែរអ័រហ្គានិក ទម្ងន់ 200g រសជាតិប្រៃ",
        "ដបគ្រាប់ស្វាយចន្ទីខ្មែរអ័រហ្គានិក ទម្ងន់ 200g រសជាតិរមៀត",
        "ដបគ្រាប់ស្វាយចន្ទីខ្មែរអ័រហ្គានិក ទម្ងន់ 220g រសជាតិម្រុំ",
        "ដបគ្រាប់ស្វាយចន្ទីខ្មែរអ័រហ្គានិក ទម្ងន់ 110g រសជាតិរមៀត",
      ],
      cta: "ស្នើសុំព័ត៌មានគ្រាប់ស្វាយចន្ទី",
    },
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
      {
        image: palm2,
        alt: "A jar of Pka Tnoat Kampong Speu palm sugar",
        backdrop: BACKDROPS["palm-sugar/palm2"],
      },
      {
        image: palm3,
        alt: "A tub of Pka Tnoat palm sugar powder",
        backdrop: BACKDROPS["palm-sugar/palm3"],
      },
    ],
    cta: "Request Palm Sugar Information",
    km: {
      tagline: "លើកតម្កើងមរតករសជាតិផ្អែមរបស់កម្ពុជា",
      lead: "ខេត្តកំពង់ស្ពឺ គឺជាតំបន់ដ៏ល្អប្រណីតសម្រាប់ផលិតកម្មស្ករត្នោត ហើយស្ករត្នោតរបស់ខេត្តនេះត្រូវបានចុះបញ្ជីជាផលិតផលសម្គាល់ភូមិសាស្ត្រការពារ (PGI) តាំងពីឆ្នាំ 2010 ស្ករត្នោតកម្ពុជាមិនឆ្លងកាត់ការចម្រាញ់ស សម្បូរទៅដោយវីតាមីន និងសារធាតុរ៉ែសំខាន់ៗ និងមានសន្ទស្សន៍គ្លីសេមិក (Glycemic Index) ទាប ដែលធ្វើឱ្យវាក្លាយជាជាតិផ្អែមធម្មជាតិដ៏ល្អសម្រាប់សុខភាព",
      facts: [
        { label: "រដូវប្រមូលផល", value: "ខែធ្នូ-ឧសភា ផ្គត់ផ្គង់ពេញមួយឆ្នាំ" },
        { label: "តំបន់ដាំដុះ", value: "ខេត្តកំពង់ស្ពឺ ប្រទេសកម្ពុជា" },
      ],
      imageAlt: "ដបស្ករត្នោតផ្កាត្នោត ជាមួយចានស្ករត្នោតលើក្រណាត់ត្បាញ",
      galleryAlts: ["ដបស្ករត្នោតកំពង់ស្ពឺម៉ាកផ្កាត្នោត", "ប្រអប់ម្សៅស្ករត្នោតម៉ាកផ្កាត្នោត"],
      cta: "ស្នើសុំព័ត៌មានស្ករត្នោត",
    },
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
    km: {
      tagline: "ទទួលបានទំនុកចិត្តពីចុងភៅ និងអ្នកចម្អិនម្ហូបតាមផ្ទះ",
      lead: "ម្ទេសកម្ពុជាផ្តល់រសជាតិហឹរខ្លាំង និងក្លិនផ្សែង លាយឡំជាមួយក្លិនផ្លែឈើ និងក្លិនដីធម្មជាតិបន្តិច យើងផ្គត់ផ្គង់ម្ទេសស្រស់សរីរាង្គ ម្ទេសក្រៀម និងម្ទេសម៉ដ្ឋ យើងប្រមូលទិញពីកសិករកម្ពុជាដែលដាំដុះយ៉ាងយកចិត្តទុកដាក់ និងបេះដោយដៃនូវម្ទេសនីមួយៗ ដើម្បីធានាគុណភាព",
      facts: [
        { label: "រដូវប្រមូលផល", value: "ខែវិច្ឆិកា-មីនា និងខែកក្កដា-កញ្ញា ផ្គត់ផ្គង់ពេញមួយឆ្នាំ" },
        { label: "តំបន់ប្រមូលផល", value: "ខេត្តកំពង់ឆ្នាំង ប្រទេសកម្ពុជា" },
      ],
      imageAlt: "ម្ទេសក្រហមម៉ដ្ឋនៅក្នុងចានឈើជាមួយស្លាបព្រាឈើ",
      cta: "ស្នើសុំព័ត៌មានម្ទេស",
    },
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
      {
        image: honey2,
        alt: "A small jar of wild honey from Mondulkiri",
        backdrop: BACKDROPS["honey/honey2"],
      },
      {
        image: honey3,
        alt: "A jar of Khmer Organic wild forest honey",
        backdrop: BACKDROPS["honey/honey3"],
      },
    ],
    cta: "Request Honey Information",
    km: {
      tagline: "ទឹកឃ្មុំព្រៃធម្មជាតិមណ្ឌលគិរី",
      lead: "ទឹកឃ្មុំព្រៃធម្មជាតិប្រមូលដោយសហគមន៍ជនជាតិដើមភាគតិចព្នងនៅខេត្តមណ្ឌលគិរី ផលិតដោយឃ្មុំព្រៃ Apis dorsata និងឆ្លងកាត់ការច្រោះសម្អាតកម្រិតតិចតួចបំផុត ដើម្បីរក្សាគុណភាពធម្មជាតិរបស់វា",
      facts: [],
      imageAlt: "អ្នកប្រមូលទឹកឃ្មុំនៅលើដើមឈើខ្ពស់ក្នុងព្រៃ",
      galleryAlts: ["ដបតូចទឹកឃ្មុំព្រៃពីខេត្តមណ្ឌលគិរី", "ដបទឹកឃ្មុំព្រៃធម្មជាតិខ្មែរអ័រហ្គានិក"],
      cta: "ស្នើសុំព័ត៌មានទឹកឃ្មុំ",
    },
  },
];

export const PRODUCTS: Product[] = z.array(productSchema).parse(products) as Product[];

/** Returns product display fields in the active locale while keeping English fallbacks. */
export function localizeProduct(product: Product, locale: string) {
  if (locale !== "km") {
    return {
      ...product,
      displayName: product.name,
      secondaryName: product.nameKm,
      secondaryLang: "km" as const,
    };
  }
  return {
    ...product,
    displayName: product.nameKm,
    secondaryName: product.name,
    secondaryLang: "en" as const,
    tagline: product.km.tagline,
    lead: product.km.lead,
    facts: product.km.facts,
    imageAlt: product.km.imageAlt ?? product.imageAlt,
    gallery: product.gallery?.map((photo, index) => ({
      ...photo,
      alt: product.km.galleryAlts?.[index] ?? photo.alt,
    })),
    cta: product.km.cta,
  };
}
