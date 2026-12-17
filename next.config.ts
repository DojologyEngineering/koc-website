import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Cache Components are off on purpose: every page is statically generated
  // with generateStaticParams, which is simpler with next-intl.
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 only for photos whose originals are small or soft (tasting-note circles, news).
    qualities: [75, 90],
    // Fewer candidate widths than the defaults: shorter srcset attributes in the HTML.
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 96, 128, 256, 384],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
