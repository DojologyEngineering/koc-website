/**
 * Minimal Telegram Bot API client for the enquiry form (server only).
 * https://core.telegram.org/bots/api#sendmessage
 */

/** Telegram's limit for one message, in characters. */
export const TELEGRAM_MAX_LENGTH = 4096;

/** Escapes text for parse_mode HTML (Telegram needs only these three). */
export function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Splits plain text into pieces Telegram accepts, preferring line breaks, then spaces. */
export function splitForTelegram(text: string, max = TELEGRAM_MAX_LENGTH): string[] {
  const parts: string[] = [];
  let rest = text;
  while (rest.length > max) {
    let cut = rest.lastIndexOf("\n", max);
    if (cut < max / 2) cut = rest.lastIndexOf(" ", max);
    if (cut < max / 2) cut = max;
    parts.push(rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^\s+/, "");
  }
  if (rest) parts.push(rest);
  return parts;
}

/** Sends one message. Throws with Telegram's own description on failure (never the token). */
export async function sendTelegramMessage({
  token,
  chatId,
  text,
  html = false,
}: {
  token: string;
  chatId: string;
  text: string;
  html?: boolean;
}) {
  let response: Response;
  try {
    response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        ...(html && { parse_mode: "HTML" }),
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    throw new Error(`Telegram request failed: ${reason.replaceAll(token, "***")}`);
  }
  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
    description?: string;
  } | null;
  if (!response.ok || !result?.ok) {
    throw new Error(
      `Telegram sendMessage failed (${response.status}): ${result?.description ?? "no description"}`,
    );
  }
}
