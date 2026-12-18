import en from "@/messages/en.json";
import { escapeHtml, splitForTelegram, TELEGRAM_MAX_LENGTH } from "./telegram";

type EnquiryData = Record<string, string>;

/**
 * Fields per block, in this order. Labels are the English form labels (messages/en.json), so
 * the message matches the form; they stay English for every enquiry.
 */
const { fields, productsLegend } = en.enquiry;
const CONTACT_FIELDS: [key: string, label: string][] = [
  ["name", "Name"],
  ["company", fields.company],
  ["country", fields.country],
  ["email", fields.email],
];
const REQUEST_FIELDS: [key: string, label: string][] = [
  ["products", productsLegend],
  ["format", fields.format],
  ["quantity", fields.quantity],
  ["deliveryDate", fields.deliveryDate],
  ["packaging", fields.packaging],
];

/** The calendar sends 2026-03-15; the message shows 15 March 2026. */
function readable(key: string, value: string) {
  if (key !== "deliveryDate" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * The enquiry as Telegram messages (parse_mode HTML).
 * The first line says who it is from, so it reads well in the notification. Then contact,
 * request and message blocks, each line with its label; empty fields are left out.
 * A message too long for one Telegram message follows as plain text in extra messages.
 */
export function enquiryMessages(data: EnquiryData) {
  const name = [data.firstName, data.lastName].filter(Boolean).join(" ");
  const from = data.company || name || data.email;

  const head = [`📩 <b>New enquiry from ${escapeHtml(from)}</b>`];

  const lines = (fields: [string, string][], values: EnquiryData) =>
    fields
      .filter(([key]) => values[key])
      .map(([key, label]) => `${escapeHtml(label)}: ${escapeHtml(readable(key, values[key]))}`);
  const contact = ["👤 <b>Contact</b>", ...lines(CONTACT_FIELDS, { ...data, name })];
  const requestLines = lines(REQUEST_FIELDS, data);
  const request = requestLines.length > 0 ? ["📦 <b>Request</b>", ...requestLines] : [];

  const blocks = (message: string[]) =>
    [head, contact, request, message]
      .filter((block) => block.length > 0)
      .map((block) => block.join("\n"))
      .join("\n\n");

  if (!data.message) return [{ text: blocks([]), html: true }];

  const inline = blocks(["💬 <b>Message</b>", escapeHtml(data.message)]);
  if (inline.length <= TELEGRAM_MAX_LENGTH) return [{ text: inline, html: true }];

  return [
    { text: blocks(["💬 <b>Message</b>: in the next messages"]), html: true },
    ...splitForTelegram(data.message).map((text) => ({ text })),
  ];
}
