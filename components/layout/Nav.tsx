import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/site";
import { Logo } from "./Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow";

export async function Nav() {
  const t = await getTranslations("nav");
  const a = await getTranslations("a11y");

  const homeLink = (
    <Link
      href="/"
      aria-label={a("homeLink")}
      className={`inline-flex min-h-11 items-center rounded ${focusRing}`}
    >
      <Logo alt={a("logoAlt")} className="h-8 lg:h-10" />
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-nav pt-[env(safe-area-inset-top)] backdrop-blur-[14px]">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-6 pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))] md:px-10 lg:h-[76px] xl:px-16">
        {homeLink}

        {/* Desktop (lg and up): full nav as designed */}
        <div className="hidden items-center gap-[26px] text-sm lg:flex">
          <nav aria-label={a("mainNav")}>
            <ul className="flex items-center gap-[26px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={{ pathname: "/", hash: item.hash }}
                    className={`inline-flex min-h-11 items-center text-white ${focusRing}`}
                  >
                    <span className="link-grow">{t(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitch label={a("language")} />
          <Link
            href={{ pathname: "/", hash: "contact" }}
            className={`lift inline-flex min-h-11 items-center rounded-full bg-yellow px-5 font-semibold text-green-700 ${focusRing}`}
          >
            {t("enquiry")}
          </Link>
        </div>

        {/* Below lg: compact Enquire pill and menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={{ pathname: "/", hash: "contact" }}
            className={`inline-flex min-h-11 items-center rounded-full bg-yellow px-4 text-sm font-semibold text-green-700 ${focusRing}`}
          >
            {t("enquireShort")}
          </Link>
          <MobileMenu
            label={a("menu")}
            openLabel={a("openMenu")}
            closeLabel={a("closeMenu")}
            header={homeLink}
          >
            <div className="flex flex-1 flex-col justify-between gap-10 px-5 pt-8 pb-10 md:px-10">
              <nav aria-label={a("mainNav")}>
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.key} className="border-b border-white/15">
                      <Link
                        href={{ pathname: "/", hash: item.hash }}
                        className={`flex min-h-11 items-center py-3 text-[28px] leading-tight font-light tracking-[-0.02em] text-white ${focusRing}`}
                      >
                        {t(item.key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="flex flex-col items-start gap-6">
                <LanguageSwitch label={a("language")} size="menu" />
                <Link
                  href={{ pathname: "/", hash: "contact" }}
                  className={`inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-yellow px-7 text-[15px] font-semibold text-green-700 ${focusRing}`}
                >
                  {t("enquiry")}
                </Link>
              </div>
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
