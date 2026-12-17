"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * EN / ខ្មែរ pill. Links to the same page in the other locale.
 * The active language is the yellow pill. Each link's hit area is extended
 * to 44px tall without changing the pill's look.
 */
export function LanguageSwitch({ label, size = "nav" }: { label: string; size?: "nav" | "menu" }) {
  const locale = useLocale();
  const pathname = usePathname();
  const big = size === "menu";

  const item = (active: boolean) =>
    clsx(
      "relative inline-flex items-center rounded-full transition-colors duration-300",
      "before:absolute before:inset-x-0 before:-inset-y-2",
      active ? "bg-yellow text-green-700" : "text-white hover:bg-white/10",
    );

  return (
    <nav aria-label={label} className="flex rounded-full border border-white/30 p-[3px]">
      <Link
        href={pathname}
        locale="en"
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={clsx(
          item(locale === "en"),
          "font-sans font-semibold tracking-[0.08em]",
          big ? "px-5 py-3 text-sm" : "px-3 py-[7px] text-xs",
        )}
      >
        EN
      </Link>
      <Link
        href={pathname}
        locale="km"
        hrefLang="km"
        lang="km"
        aria-current={locale === "km" ? "true" : undefined}
        className={clsx(
          item(locale === "km"),
          "font-khmer font-normal",
          big ? "px-5 py-2.5 text-base" : "px-3 py-1.5 text-[13px]",
        )}
      >
        ខ្មែរ
      </Link>
    </nav>
  );
}
