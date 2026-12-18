import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Cache Components are off on purpose: every page is statically generated
  // with generateStaticParams, which is simpler with next-intl.
  images: {
    // WebP only: at the same quality AVIF smoothed fine texture in these photos (README "Image quality").
    formats: ["image/webp"],
    // 90 for photos. 75 is the default for anything that does not set quality.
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
