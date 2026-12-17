import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/lib/locale";
import { kantumruy } from "@/app/fonts";
import { SITE_URL } from "@/lib/site";
import { jsonLdScript, organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { SameHashScroll } from "@/components/ui/SameHashScroll";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#035C29",
  viewportFit: "cover",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", km: "/km", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: "Khmer Organic Cooperative",
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      locale: locale === "km" ? "km_KH" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("a11y");

  return (
    <html lang={locale} className={kantumruy.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="fixed top-2 left-2 z-[100] -translate-y-[200%] rounded-full bg-yellow px-5 py-3 font-semibold text-green-700 focus:translate-y-0"
        >
          {t("skipLink")}
        </a>
        {/* Client components only need the locale, so no message catalogue is sent. */}
        <NextIntlClientProvider messages={null}>
          <Nav />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <RevealObserver />
          <SameHashScroll />
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdScript([organizationJsonLd(), websiteJsonLd(locale)]),
          }}
        />
      </body>
    </html>
  );
}
