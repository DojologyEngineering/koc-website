import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import en from "../messages/en.json";

/**
 * Khmer keys that still need a translation hold a value starting with
 * "TODO(client)". Those (and any missing key) fall back to the English text,
 * so /km shows the Khmer UI strings with English body copy until the client
 * supplies official Khmer. Never machine-translate client content.
 */
const TODO_PREFIX = "TODO(client)";

type Message = string | Message[] | { [key: string]: Message };

function withFallback(base: Message, override: unknown): Message {
  if (typeof base === "string") {
    return typeof override === "string" && !override.startsWith(TODO_PREFIX) ? override : base;
  }
  const source = (override && typeof override === "object" ? override : {}) as Record<
    string,
    unknown
  >;
  if (Array.isArray(base)) {
    return base.map((item, i) => withFallback(item, source[i]));
  }
  return Object.fromEntries(
    Object.entries(base).map(([key, value]) => [key, withFallback(value, source[key])]),
  );
}

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const param = await rootParams.locale();
    if (hasLocale(routing.locales, param)) {
      locale = param;
    } else {
      notFound();
    }
  }

  if (locale === "en") {
    return { locale, messages: en };
  }

  const km = (await import(`../messages/${locale}.json`)).default;
  return { locale, messages: withFallback(en, km) as typeof en };
});
