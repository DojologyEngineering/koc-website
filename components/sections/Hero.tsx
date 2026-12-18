import clsx from "clsx";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { richTags } from "@/lib/rich";
// Changed on 2026-12-17 at the client's request (the brief names cashew-jars-final-product.jpg).
import heroPhoto from "@/public/images/photos/pepper-gift-basket.jpg";

type Stat = { value: string; label: string };

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow";

/** Staggered load-in (BUILD_BRIEF.md section 7): CSS only, off with reduced motion. */
function delay(seconds: number) {
  return { animationDelay: `${seconds}s` };
}

export async function Hero() {
  const t = await getTranslations("hero");
  const km = (await getLocale()) === "km";
  const stats = t.raw("stats") as Stat[];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-green-700 text-white"
    >
      <Container className="flex flex-col pt-12 pb-14 lg:flex-row lg:items-stretch lg:gap-16 lg:pt-20 lg:pb-[72px]">
        {/* Text column */}
        <div className="flex min-w-0 flex-col lg:flex-[1_1_0]">
          <div>
            <p
              className={clsx(
                "mb-7 animate-fade-up text-yellow lg:mb-9",
                km ? "font-khmer text-sm" : "text-eyebrow uppercase",
              )}
              style={delay(0.1)}
            >
              {t("label")}
            </p>
            <h1
              id="hero-title"
              className={clsx(
                "m-0 animate-fade-up font-light text-balance",
                km
                  ? "font-khmer text-h1-km leading-[1.4]"
                  : "text-h1 leading-[1.02] tracking-h1 lg:leading-[0.98]",
              )}
              style={delay(0.25)}
            >
              {t.rich("title", richTags)}
            </h1>
            <p
              className={clsx(
                "mt-6 max-w-[480px] animate-fade-up text-base text-pretty text-white/82 sm:text-lg lg:mt-[30px] lg:max-w-[560px]",
                km && "font-khmer leading-[1.7]",
              )}
              style={delay(0.5)}
            >
              {t("intro")}
            </p>
            <div
              className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5 lg:mt-10"
              style={delay(0.65)}
            >
              <Link
                href={{ pathname: "/", hash: "contact" }}
                className={clsx(
                  "lift inline-flex min-h-[52px] items-center justify-center rounded-full bg-yellow px-7 text-[15px] font-semibold text-green-700 sm:min-h-0 sm:py-[17px]",
                  km && "font-khmer",
                  focusRing,
                )}
              >
                {t("ctaPrimary")}
              </Link>
              <Link
                href={{ pathname: "/", hash: "collection" }}
                className={clsx(
                  "lift inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/50 px-7 text-[15px] text-white sm:min-h-0 sm:py-4",
                  km && "font-khmer",
                  focusRing,
                )}
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </div>
        </div>

        {/* Hero image (BUILD_BRIEF.md "Hero image"): one still square photo, up to 540px, on the
            right edge of the grid, with an outline square offset 16px left and down behind it and
            the seal on its left edge. From lg the column is only as wide as the photo, so the text
            gets the rest (changed on 2026-12-17 at the client's request). Below lg it sits under the
            text at full content width. */}
        <div className="relative mt-12 flex min-w-0 lg:mt-0 lg:min-h-[440px] lg:w-[min(540px,48%)] lg:flex-none lg:items-center lg:justify-end">
          <div
            className="relative aspect-square w-full max-w-[540px] animate-fade-up lg:ml-auto"
            style={delay(0.2)}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-4 translate-y-4 rounded border border-white/38"
            />
            <div className="absolute inset-0 overflow-hidden rounded bg-green-600">
              <Image
                src={heroPhoto}
                alt={t("photoAlt")}
                fill
                preload
                // The client's original file exactly (2048x1365, 360 KB), no re-compression.
                unoptimized
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, (min-width: 580px) 540px, calc(100vw - 40px)"
                // Landscape photo in a square: keep both grinder tags and the red bag in view.
                className="object-cover object-[45%_50%]"
              />
            </div>
            {/* Seal: half over the photo on purpose; hidden below 900px. */}
            <div className="absolute top-[12%] left-[calc(-1*min(60px,4vw))] hidden size-28 min-[900px]:block">
              {/* lang="en": the seal stays English, so the Khmer letter-spacing reset must not apply. */}
              <svg
                lang="en"
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="block size-full animate-spin-slow"
              >
                <defs>
                  <path
                    id="seal-circle"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <circle cx="100" cy="100" r="98" fill="#FBEB2A" />
                <text
                  fill="#035C29"
                  fontSize="15.5"
                  fontWeight="600"
                  letterSpacing="4.6"
                  fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
                >
                  <textPath href="#seal-circle">{t("seal")}</textPath>
                </text>
                <path
                  d="M100 70 C82 86 82 110 100 130 C118 110 118 86 100 70 Z M100 76 L100 128"
                  fill="none"
                  stroke="#035C29"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </Container>

      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-white/18 pt-8 pb-11 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <li key={stat.value}>
              <p className="text-[34px] leading-[1.3] font-light tracking-[-0.03em]">
                {stat.value}
              </p>
              <p className="text-[13px] text-white/70">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
