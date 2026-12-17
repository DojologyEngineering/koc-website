import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CONTACT, NAV_ITEMS, SOCIAL } from "@/lib/site";
import { Logo } from "./Logo";

// The ::before extends each link's tap area to 44px tall without changing its look.
const linkClass =
  "link-grow relative text-white/85 before:absolute before:inset-x-0 before:-inset-y-[9px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow";

/** Wraps a link so its tap area is at least 44px tall while the text stays compact. */
function Row({ children }: { children: ReactNode }) {
  return <li className="flex min-h-11 items-center lg:min-h-0">{children}</li>;
}

function ColumnLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] font-semibold tracking-[0.2em] text-yellow uppercase">{children}</p>
  );
}

const icon = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#FBEB2A",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "flex-none",
};

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const a = await getTranslations("a11y");

  const social = [
    {
      href: SOCIAL.facebook,
      label: t("facebook"),
      svg: (
        <svg {...icon}>
          <circle cx="12" cy="12" r="9" />
          <path d="M13.5 21v-7h2.5l.4-3h-2.9V9.3c0-.9.3-1.5 1.5-1.5h1.5V5.2A20 20 0 0014.3 5c-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7" />
        </svg>
      ),
    },
    {
      href: SOCIAL.linkedin,
      label: t("linkedin"),
      svg: (
        <svg {...icon}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4M12 10v7" />
        </svg>
      ),
    },
    {
      href: SOCIAL.instagram,
      label: t("instagram"),
      svg: (
        <svg {...icon}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5v.01" />
        </svg>
      ),
    },
    // The website link was removed on 2026-12-17 at the client's request.
  ];

  return (
    <footer className="overflow-hidden bg-green-700 pt-[72px] text-white md:pt-24">
      <div className="mx-auto w-full max-w-[1400px] pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))] md:px-10 xl:px-16">
        <div className="grid grid-cols-1 gap-8 text-[15px] md:grid-cols-2 md:gap-12 lg:grid-cols-[1.25fr_0.8fr_1.25fr_1fr]">
          <div>
            <Logo alt={a("logoAlt")} className="h-12" />
            <p className="mt-7 max-w-[320px] text-[22px] leading-[1.3] font-light tracking-[-0.02em]">
              {t("tagline")}
            </p>
          </div>

          <nav aria-label={a("footerNav")} className="flex flex-col gap-3">
            <ColumnLabel>{t("explore")}</ColumnLabel>
            <ul className="flex flex-col lg:gap-3">
              {NAV_ITEMS.map((item) => (
                <Row key={item.key}>
                  <Link href={{ pathname: "/", hash: item.hash }} className={linkClass}>
                    {nav(item.key)}
                  </Link>
                </Row>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <ColumnLabel>{t("contact")}</ColumnLabel>
            <address className="not-italic">
              <ul className="flex flex-col lg:gap-3">
                {CONTACT.emails.map((email) => (
                  <Row key={email}>
                    <a href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                  </Row>
                ))}
                <Row>
                  <a href={CONTACT.phoneHref} className={linkClass}>
                    {t("phone")}
                  </a>
                </Row>
                <li className="pt-2 leading-normal text-white/85 lg:pt-0">
                  {t("addressLine1")}
                  <br />
                  {t("addressLine2")}
                </li>
              </ul>
            </address>
          </div>

          <div className="flex flex-col gap-3">
            <ColumnLabel>{t("follow")}</ColumnLabel>
            <ul className="flex flex-col lg:gap-3">
              {social.map((s) => (
                <Row key={s.href}>
                  <a href={s.href} className={`${linkClass} inline-flex items-center gap-2.5`}>
                    {s.svg}
                    <span>{s.label}</span>
                  </a>
                </Row>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-2 border-t border-white/14 pt-[22px] pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-[13px] text-white/70 md:flex-row md:flex-wrap md:justify-between md:gap-4 md:text-left lg:mt-20">
          <span>{t("copyright")}</span>
          <span>{t("city")}</span>
        </div>
      </div>
    </footer>
  );
}
