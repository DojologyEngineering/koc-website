import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="flex min-h-[70svh] items-center bg-green-700 py-[72px] text-white">
      <Container>
        <SectionLabel className="mb-[22px] text-yellow">{t("label")}</SectionLabel>
        <h1 className="text-h2 leading-[1.08] font-light tracking-h2">{t("title")}</h1>
        <p className="mt-6 max-w-[480px] text-base text-white/82 sm:text-lg">{t("text")}</p>
        <Link
          href="/"
          className="lift mt-10 inline-flex min-h-[52px] items-center rounded-full bg-yellow px-7 text-[15px] font-semibold text-green-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow"
        >
          {t("home")}
        </Link>
      </Container>
    </section>
  );
}
