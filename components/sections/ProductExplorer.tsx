import clsx from "clsx";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BADGES } from "@/content/badges";
import { PRODUCTS, localizeProduct } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { richTags } from "@/lib/rich";
import { ProductGallery } from "./ProductGallery";
import { ProductTabs } from "./ProductTabs";

const photoSizes =
  "(min-width: 1400px) 795px, (min-width: 1024px) 55vw, (min-width: 768px) calc(100vw - 80px), calc(100vw - 40px)";

type GalleryText = { label: string; prev: string; next: string };

type LocalizedProduct = ReturnType<typeof localizeProduct>;

function ProductPanel({
  product,
  photoToCome,
  gallery,
}: {
  product: LocalizedProduct;
  photoToCome: string;
  gallery: GalleryText;
}) {
  const mainPhoto = product.image && (
    <Image
      src={product.image}
      alt={product.imageAlt ?? ""}
      fill
      quality={90}
      sizes={photoSizes}
      style={{ objectPosition: product.imagePosition }}
      className="scale-[1.06] object-cover transition-transform duration-[1800ms] ease-soft group-data-[active=true]:scale-100"
    />
  );
  const extraPhotos = (product.gallery ?? []).map((photo) => {
    const image = (
      <Image
        key={photo.image.src}
        src={photo.image}
        alt={photo.alt}
        fill
        // Packshots: a blurred preview while loading, which also covers the middle of the backdrop.
        placeholder={photo.backdrop ? "blur" : "empty"}
        quality={90}
        sizes={photoSizes}
        // objectFit in style (not a class) so the blurred preview is sized like the photo.
        style={{ objectFit: photo.backdrop ? "contain" : "cover" }}
      />
    );
    if (!photo.backdrop) return image;
    // Studio packshot (portrait) shown whole, above the text card. The slide continues the
    // photo's own backdrop to the sides (its edge colours, top to bottom) and under the card.
    const { left, right, floor } = photo.backdrop;
    return (
      <div key={photo.image.src} className="absolute inset-0" style={{ backgroundColor: floor }}>
        <div
          className="absolute inset-x-0 top-0 bottom-12 lg:bottom-[110px]"
          style={{
            background: `linear-gradient(${left}) left / 50% 100% no-repeat, linear-gradient(${right}) right / 50% 100% no-repeat`,
          }}
        >
          {image}
        </div>
      </div>
    );
  });
  const slides = mainPhoto ? [mainPhoto, ...extraPhotos] : extraPhotos;

  return (
    <article>
      {slides.length > 1 ? (
        <ProductGallery
          slides={slides}
          label={gallery.label}
          prevLabel={gallery.prev}
          nextLabel={gallery.next}
        />
      ) : slides.length === 1 ? (
        <div className="relative aspect-[4/3] overflow-hidden rounded lg:aspect-[5/4]">
          {slides[0]}
        </div>
      ) : (
        // TODO(client): honey photo. Placeholder panel exactly as in the design.
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2.5 rounded bg-brown text-card lg:aspect-[5/4]">
          <span
            lang="km"
            aria-hidden="true"
            className="font-khmer text-[64px] leading-[1.5] font-light sm:text-[80px] lg:text-8xl"
          >
            {product.nameKm}
          </span>
          <span className="text-xs font-semibold tracking-[0.2em] text-white uppercase">
            {photoToCome}
          </span>
        </div>
      )}

      <div className="relative mx-4 -mt-12 rounded bg-cream p-6 sm:mx-6 sm:p-8 lg:mx-8 lg:-mt-[110px] lg:px-10 lg:pt-10 lg:pb-9">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-eyebrow text-green-600 uppercase">{product.displayName}</span>
          <span
            lang={product.secondaryLang}
            className={clsx(
              "text-base font-light text-brown-text",
              product.secondaryLang === "km" && "font-khmer",
            )}
          >
            {product.secondaryName}
          </span>
        </div>
        <h3 className="mt-3.5 text-2xl leading-[1.12] font-light tracking-[-0.03em] lg:text-[32px]">
          {product.tagline}
        </h3>
        <p className="mt-3.5 text-[15px] text-muted">{product.lead}</p>

        {product.facts.length > 0 && (
          <dl className="mt-[22px] flex flex-col gap-2.5 border-t border-line pt-4 lg:flex-row lg:flex-wrap lg:gap-x-8">
            {product.facts.map((fact) => (
              <div key={fact.label} className="text-[13px]">
                <dt className="mr-2.5 inline text-[10px] font-semibold tracking-[0.2em] text-label uppercase">
                  {fact.label}
                </dt>
                <dd className="inline">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {product.badges.length > 0 && (
          <ul className="mt-[22px] flex flex-wrap items-center gap-x-3.5 gap-y-3">
            {product.badges.map((key) => {
              const badge = BADGES[key];
              return (
                <li key={key}>
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    height={badge.height}
                    // Graphic: lossless PNG already sized for the screen (README "Image quality").
                    unoptimized
                    // Desktop height from the design; phones scale to about 32px.
                    style={{ "--h": `${badge.height}px` } as React.CSSProperties}
                    className="h-[calc(var(--h)*0.762)] w-auto lg:h-(--h)"
                  />
                </li>
              );
            })}
          </ul>
        )}

        <Link
          href={{ pathname: "/", hash: "contact" }}
          className={clsx(
            "link-grow relative mt-6 inline-block text-sm font-semibold text-green-700",
            "before:absolute before:inset-x-0 before:-inset-y-[11px]",
            "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700",
          )}
        >
          {product.cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export async function ProductExplorer() {
  const [t, locale] = await Promise.all([getTranslations("products"), getLocale()]);
  const localizedProducts = PRODUCTS.map((p) => localizeProduct(p, locale));

  const intro = (
    <>
      {/* green-700 on sand (approved contrast change; green-600 is 4.46:1 here) */}
      <SectionLabel className="mb-[22px] text-green-700">{t("label")}</SectionLabel>
      <SplitHeading>{t.rich("title", richTags)}</SplitHeading>
      <p className="mt-[22px] max-w-[400px] text-base text-muted">{t("intro")}</p>
    </>
  );

  return (
    <section id="collection" className="bg-sand py-[72px] md:py-24 lg:py-[130px]">
      <Container>
        <ProductTabs
          label={t("tablist")}
          intro={intro}
          tabs={localizedProducts.map((p) => ({
            id: p.slug,
            name: p.displayName,
            secondaryName: p.secondaryName,
            secondaryLang: p.secondaryLang,
          }))}
          panels={localizedProducts.map((p) => (
            <ProductPanel
              key={p.slug}
              product={p}
              photoToCome={t("photoToCome")}
              gallery={{
                label: t("galleryLabel", { name: p.displayName }),
                prev: t("galleryPrev"),
                next: t("galleryNext"),
              }}
            />
          ))}
        />
      </Container>
    </section>
  );
}
