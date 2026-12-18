import clsx from "clsx";
import Image from "next/image";
import logo from "@/public/images/logos/koc-logo-white.png";

/** White logo. Brand rule: use only on dark backgrounds (nav, mobile menu, footer). */
export function Logo({ alt, className }: { alt: string; className?: string }) {
  return (
    <Image
      src={logo}
      alt={alt}
      loading="eager"
      // Graphic: lossless PNG already sized for the screen (README "Image quality").
      unoptimized
      // At most 48px tall (footer), so srcset is just 1x and 2x.
      height={48}
      className={clsx("block w-auto", className)}
    />
  );
}
